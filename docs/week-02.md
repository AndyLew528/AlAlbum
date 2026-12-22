# 第 2 周 · 渲染管线与第一个三角形

回到总计划：[webgl-threejs-3month-plan.md](webgl-threejs-3month-plan.md)

- 日期：2026-12-29（周二）– 2027-01-04（周一），亚洲/上海
- 预计：10–12 小时
- 依赖：第 1 周的向量语言。本周三角形的坐标直接写在裁剪空间，还不用矩阵。

## 学习目标

得到 WebGL2 上下文，清屏，画出一个三角形。能讲清：顶点进 vertex shader，组装成图元，光栅化后每个片元跑 fragment shader，颜色写入绘图缓冲。

## 要学的内容

按学习块推进。本周第一次创建 WebGL2 上下文。第 1 周的点、方向和矩阵顺序先放着，本周的三个顶点直接写成裁剪空间坐标。第 3 周再给这些顶点加上颜色和 uniform。

### 块 1 · 周二晚上，约 2 小时：上下文和状态机

#### 正文

WebGL 是状态机。buffer、shader、纹理都要先绑定为当前，后面的调用才作用在它上面。你调用 `bufferData` 时，数据写进「当前绑定的 `ARRAY_BUFFER`」，而不是写进某个你在 JavaScript 变量里起了名字的对象。画一个三角形需要的状态包括：程序、顶点数组、当前 buffer、viewport、清屏颜色。漏绑其中一项，常见结果是黑屏，或者画出来的东西用了上一次留下的状态。

页面必须用本地静态服务器打开。`file://` 下，模块脚本和后续要加载的图片、模型都会被浏览器拦住。`getContext('webgl2')` 失败时，在页面上写「此浏览器没有 WebGL2」，不要只在控制台打印。有的环境默认没有 WebGL2，学习者打开页面时首先要看见这句话。

canvas 有两套尺寸。CSS 的 `clientWidth` 决定它在页面上多大。`canvas.width` 和 `canvas.height` 决定绘图缓冲有多少像素。本周先把两者设成一样，第 4 周再乘 `devicePixelRatio`。只改 CSS、不改绘图缓冲时，浏览器会把原来那块像素拉伸到新尺寸，三角形会变形、边缘发糊。这个现象本周测验第 1 题会问到。

#### 操作手册

1. 新建文件夹 `week-02`。在里面新建 `index.html`。
2. 先只做清屏，确认上下文拿到了：

```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <title>第 2 周 · 清屏</title>
    <style>
      html, body { margin: 0; height: 100%; background: #111; }
      canvas { display: block; width: 100%; height: 100%; }
      #msg { color: #eee; font: 16px/1.5 sans-serif; padding: 16px; }
    </style>
  </head>
  <body>
    <p id="msg"></p>
    <canvas id="c"></canvas>
    <script type="module">
      const canvas = document.querySelector("#c");
      const msg = document.querySelector("#msg");
      const gl = canvas.getContext("webgl2");
      if (!gl) {
        msg.textContent = "此浏览器没有 WebGL2";
        canvas.remove();
      } else {
        canvas.width = canvas.clientWidth;
        canvas.height = canvas.clientHeight;
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0.08, 0.09, 0.12, 1);
        gl.clear(gl.COLOR_BUFFER_BIT);
        msg.textContent = "WebGL2 已就绪，画面应是深色。";
      }
    </script>
  </body>
</html>
```

3. 在 `week-02` 目录运行：

```bash
npx serve .
```

4. 打开终端给出的地址。页面上方应出现「WebGL2 已就绪」，canvas 是深色。若出现「此浏览器没有 WebGL2」，换一个支持 WebGL2 的浏览器，不要继续写三角形。
5. 打开开发者工具。本周的错误优先写到页面上的 `#msg`，控制台只作辅助。

#### 要学习的地方

- [Getting WebGL2](https://webgl2fundamentals.org/webgl/lessons/webgl-getting-webgl2.html)，读页面标题 **How to use WebGL2** 下的正文。带走：怎样确认浏览器给了 WebGL2 上下文，以及为什么本计划从第一张图就用 WebGL2。
- [WebGL Fundamentals](https://webgl2fundamentals.org/webgl/lessons/webgl-fundamentals.html) 的 **WebGL Hello World**。带走：最小页面如何拿到上下文并清屏。课文里若出现 WebGL1 的 shader 写法，本周先看清屏，shader 以块 3 为准。
- [MDN：WebGL API](https://developer.mozilla.org/zh-CN/docs/Web/API/WebGL_API) 和 [WebGL2RenderingContext](https://developer.mozilla.org/zh-CN/docs/Web/API/WebGL2RenderingContext)。本块只用来查 `getContext` 和 `clear`。MDN 教程正文有一部分仍是 WebGL1，shader 不要照抄。

### 块 2 · 周四晚上，约 2 小时：管线各阶段

#### 正文

GPU 不按 JavaScript 的 `fillRect` 方式画画。JavaScript 只负责把数据交给 GPU，并发出 `drawArrays`。之后的步骤在 GPU 上按固定顺序走。

vertex shader 对每个顶点跑一次，写出裁剪空间坐标 `gl_Position`。`gl_Position` 的 `x、y、z` 再除以 `w` 得到 NDC。可见范围在 -1 到 1。本周顶点直接放在这个范围里，例如 `(-0.5,-0.5)`、`(0.5,-0.5)`、`(0,0.5)`，`z = 0`，`w = 1`。先打通管线，第 4 周再接投影矩阵。

图元组装把三个顶点收成一个三角形。光栅化找出这个三角形覆盖了哪些像素。每个被覆盖的像素称为一个片元。fragment shader 对每个片元跑一次，写出颜色。所以 `gl_Position` 写在每个顶点的 vertex shader 里，`outColor` 写在每个片元的 fragment shader 里。本周完成标准要求你能指出这两次写入分别发生在哪。

`drawArrays(TRIANGLES, 0, 3)` 的第三个参数是 3，因为这次从第 0 个顶点起取 3 个顶点，组成一个三角形。第 5 周改用索引之后，绘制调用会换成 `drawElements`，但管线阶段不变。

#### 操作手册

1. 继续用块 1 的页面。先不要改 shader。在纸上或笔记里按顺序写出：顶点数据、vertex shader、图元组装、光栅化、fragment shader、颜色缓冲。
2. 对着第 1 周的三个点，口头说：本周这三个坐标已经在 NDC 里，所以还不用第 1 周的矩阵。
3. 打开 [How It Works](https://webgl2fundamentals.org/webgl/lessons/webgl-how-it-works.html)，对照 **What do these buffer and attribute commands do?**。本块只读，先不要把课文示例整页复制进你的文件。
4. 确认你能不看笔记回答：`drawArrays` 之后，JavaScript 还在不在逐个像素地算颜色。答案是不在。颜色由 fragment shader 在 GPU 上写。

#### 要学习的地方

- [How It Works](https://webgl2fundamentals.org/webgl/lessons/webgl-how-it-works.html) 的 **What do these buffer and attribute commands do?**。带走：buffer 命令和 attribute 命令各自改了哪一份状态。`normalizeFlag` 这一节本周可以略过，第 5 周看法线时再回来。
- [Points, Lines, and Triangles](https://webgl2fundamentals.org/webgl/lessons/webgl-points-lines-triangles.html)。带走：`TRIANGLES` 怎样把顶点收成图元。本周必做只画一个三角形。
- [MDN：教程起点](https://developer.mozilla.org/zh-CN/docs/Web/API/WebGL_API/Tutorial/Getting_started_with_WebGL)。管线步骤可以跟着看。shader 里若出现 `attribute`、`varying`、`gl_FragColor`，不要抄进本周代码。

### 块 3 · 周六，约 4 小时：WebGL2 的 shader 写法和 VAO

#### 正文

本周就用 WebGL2，不要混用 WebGL1 教程里的写法：

- 第一行 `#version 300 es`
- 顶点属性用 `in`，不再用 `attribute`
- 从顶点传到片元的值，顶点 shader 里用 `out`，片元 shader 里用同名 `in`
- 片元颜色写成你自己声明的 `out vec4`，不再写 `gl_FragColor`

本周的 fragment shader 还没有从顶点接收颜色，三个顶点画出来是同一种橙色。第 3 周才会加上 varying 和插值。

按 WebGL2 Fundamentals 的步骤，画之前创建并绑定自己的 VAO（`createVertexArray` / `bindVertexArray`），再设置 attribute。规范里存在默认顶点数组，`bindVertexArray(null)` 会绑回去。本计划从第一次画三角形起就用自己的 VAO：第 3 周以后顶点格式一多，它负责记住「哪个 buffer 的哪一段送给哪个 attribute」。漏绑时，常见现象是属性串到上一次的状态。

编译后检查 `COMPILE_STATUS`，失败就把 `getShaderInfoLog` 写到页面上。链接程序后检查 `LINK_STATUS`。页面上能看见日志，比只在控制台打印更可靠，因为后面的里程碑验收会看页面。

#### 操作手册

1. 把 `index.html` 换成下面这份完整页面。它包含上下文失败提示、shader 编译检查、VAO 和三角形。

```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <title>第 2 周 · 三角形</title>
    <style>
      html, body { margin: 0; height: 100%; background: #111; }
      canvas { display: block; width: 100%; height: 100%; }
      #msg { position: absolute; left: 12px; top: 12px; color: #eee;
             font: 14px/1.4 sans-serif; white-space: pre-wrap; max-width: 90%; }
    </style>
  </head>
  <body>
    <p id="msg"></p>
    <canvas id="c"></canvas>
    <script type="module">
      const canvas = document.querySelector("#c");
      const msg = document.querySelector("#msg");
      const gl = canvas.getContext("webgl2");
      if (!gl) {
        msg.textContent = "此浏览器没有 WebGL2";
        canvas.remove();
        throw new Error("no webgl2");
      }

      const vsSource = `#version 300 es
in vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

      const fsSource = `#version 300 es
precision highp float;
out vec4 outColor;
void main() {
  outColor = vec4(0.93, 0.45, 0.2, 1.0);
}`;

      function compile(type, source) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          const log = gl.getShaderInfoLog(shader);
          msg.textContent = log;
          throw new Error(log);
        }
        return shader;
      }

      const program = gl.createProgram();
      gl.attachShader(program, compile(gl.VERTEX_SHADER, vsSource));
      gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fsSource));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        const log = gl.getProgramInfoLog(program);
        msg.textContent = log;
        throw new Error(log);
      }

      const positions = new Float32Array([
        -0.5, -0.5,
         0.5, -0.5,
         0.0,  0.5,
      ]);
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);

      const vao = gl.createVertexArray();
      gl.bindVertexArray(vao);
      const loc = gl.getAttribLocation(program, "a_position");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

      function draw() {
        canvas.width = canvas.clientWidth;
        canvas.height = canvas.clientHeight;
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0.08, 0.09, 0.12, 1);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(program);
        gl.bindVertexArray(vao);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      draw();
      window.addEventListener("resize", draw);
    </script>
  </body>
</html>
```

2. 刷新本地服务器上的页面。深色背景中间应出现一个橙色三角形。
3. 若页面是黑的，先看 `#msg` 有没有编译日志。没有日志时，确认 `drawArrays` 的第三个参数是 3，并且 VAO 在绘制前绑定了。
4. 本周 `vertexAttribPointer` 的 size 是 2，stride 是 0。stride 为 0 表示数据紧密排列，WebGL 按每个顶点 2 个 float 来跳。第 3 周位置和颜色交错存放时，stride 就不能再写 0 了事。

#### 要学习的地方

- [Shaders and GLSL](https://webgl2fundamentals.org/webgl/lessons/webgl-shaders-and-glsl.html) 的 **Vertex Shader**、**Attributes**、**Fragment Shader**、**GLSL**、**Putting it all together**。带走：`in`、`out`、`gl_Position` 和片元颜色各自写在哪一段。**Varyings** 本周读一遍，第 3 周再动手。
- [Attributes](https://webgl2fundamentals.org/webgl/lessons/webgl-attributes.html) 的 **Vertex Array Objects (VAO)s**。带走：VAO 记住的是 attribute 状态，绘制前要绑定你自己创建的那一个。
- [WebGL2 What's New](https://webgl2fundamentals.org/webgl/lessons/webgl2-whats-new.html) 的 **Vertex Array Objects are always available**。带走：WebGL2 里 VAO 是标准能力。本计划仍然创建自己的 VAO。
- [Khronos WebGL](https://www.khronos.org/webgl/) 和 [WebGL 2.0 参考卡](https://www.khronos.org/files/webgl20-reference-guide.pdf)。本周只在查函数名时打开，不当作教程从头读。

### 块 4 · 周日，约 2–3 小时：收尾和测验

#### 正文

能画出三角形之后，还要确认失败路径。故意改坏一处 shader，页面上应出现编译日志，而不是一块沉默的黑屏。改回来之后，三角形应重新出现。这一步练的是你以后排查第 3 周、第 4 周 shader 的方法。

然后做三道测验。第 1 题把本周的两套尺寸说清楚。第 2 题确认 `drawArrays` 取了几个顶点。第 3 题把 attribute、varying 和片元输出分开。三题都能讲出来，再进入第 3 周。

#### 操作手册

1. 在 vertex shader 里把 `gl_Position` 临时改成 `gl_Position = vec4(a_position, 0.0);`，少写一个分量。
2. 刷新页面。`#msg` 应出现编译日志，三角形不应再正常显示。
3. 把 shader 改回原样，刷新。橙色三角形应回来。
4. 合上教程，做文末三道测验，再对照参考答案。
5. 若做加做：给 fragment shader 加 `uniform vec4 u_color`，用 `getUniformLocation` 和 `uniform4f` 切换颜色。两个按钮各改一次 uniform 并重画。再把三个点改成六个点，用 `drawArrays(TRIANGLES, 0, 6)` 画矩形。6–8 小时版本跳过这一步。

#### 要学习的地方

- 回到 [Shaders and GLSL](https://webgl2fundamentals.org/webgl/lessons/webgl-shaders-and-glsl.html) 的 **Putting it all together**，对照你页面里的编译、链接、绑定、绘制顺序。带走：哪一步失败时应该把日志写到页面上。
- 本周测验的参考答案。带走三句话：只改 CSS 会拉伸绘图缓冲；第三个参数是顶点数；顶点 shader 的 `in` 和 fragment shader 的 `out` 不是同一种数据。

## 动手练习

必做。一个 HTML 页面，步骤按这个顺序，缺一步就先不要加功能：

1. `<canvas>`，`getContext('webgl2')`。失败时在页面上写说明。
2. 编译下面两段 shader，并检查编译和链接状态。
3. 三个点的 `Float32Array`，`ARRAY_BUFFER`，`STATIC_DRAW`。
4. 绑定 VAO，`vertexAttribPointer` 指向 `a_position`（2 个 float，stride 为 0），`enableVertexAttribArray`。
5. `viewport(0, 0, canvas.width, canvas.height)`，清成深色，`drawArrays(TRIANGLES, 0, 3)`。

```glsl
#version 300 es
in vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
```

```glsl
#version 300 es
precision highp float;
out vec4 outColor;
void main() {
  outColor = vec4(0.93, 0.45, 0.2, 1.0);
}
```

加做。给 fragment shader 加一个 `uniform vec4 u_color`，用两个按钮切换颜色。再把三个点改成六个点，画出两个三角形组成的矩形，仍用 `drawArrays`，先不用索引。

## 完成标准

本周算做完，当且仅当：

- 本地服务器打开页面能看见三角形。
- 故意写错 shader 时，页面上出现编译日志。
- 你能指出 `gl_Position` 和 `outColor` 各在哪一次执行里被写入：前者在每个顶点的 vertex shader，后者在每个片元的 fragment shader。

## 测验

1. 只改 CSS 宽高、不改 `canvas.width`，三角形会怎样？
2. `drawArrays` 的第三个参数为什么是 3？
3. 顶点 shader 里的 `in` 和 fragment shader 里的 `out` 是不是同一种数据？

**参考答案**

1. 绘图缓冲的像素数没变，浏览器把这块缓冲拉伸到新的 CSS 尺寸。三角形会变形，边缘也会发糊。
2. 这次画的是一个三角形，从第 0 个顶点起取 3 个顶点。
3. 不是。顶点 shader 的 `in` 是 attribute，来自 buffer。fragment shader 的 `out` 是写进颜色缓冲的颜色。从顶点传到片元的，是顶点 shader 的 `out` 和片元 shader 里同名的 `in`。

## 学习材料

- [WebGL2 Fundamentals 中文目录](https://webgl2fundamentals.org/webgl/lessons/zh_cn/)（同名课文有中文就读中文）
- [Getting WebGL2](https://webgl2fundamentals.org/webgl/lessons/webgl-getting-webgl2.html)
- [WebGL Fundamentals](https://webgl2fundamentals.org/webgl/lessons/webgl-fundamentals.html)
- [How It Works](https://webgl2fundamentals.org/webgl/lessons/webgl-how-it-works.html)
- [Shaders and GLSL](https://webgl2fundamentals.org/webgl/lessons/webgl-shaders-and-glsl.html)
- [Points, Lines, and Triangles](https://webgl2fundamentals.org/webgl/lessons/webgl-points-lines-triangles.html)
- [MDN：WebGL API](https://developer.mozilla.org/zh-CN/docs/Web/API/WebGL_API) 与 [教程起点](https://developer.mozilla.org/zh-CN/docs/Web/API/WebGL_API/Tutorial/Getting_started_with_WebGL)
- [WebGL2RenderingContext](https://developer.mozilla.org/zh-CN/docs/Web/API/WebGL2RenderingContext)
- [Khronos WebGL](https://www.khronos.org/webgl/) 与 [WebGL 2.0 参考卡](https://www.khronos.org/files/webgl20-reference-guide.pdf)

MDN 教程正文有一部分仍是 WebGL1 的 `attribute` / `varying`。管线步骤可以跟着做，shader 以 WebGL2 Fundamentals 的写法为准。

## 6–8 小时

只做必做三角形和编译日志。uniform 与矩形跳过。
