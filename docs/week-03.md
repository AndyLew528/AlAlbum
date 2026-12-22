# 第 3 周 · buffer、attribute、uniform 与 GLSL

回到总计划：[webgl-threejs-3month-plan.md](webgl-threejs-3month-plan.md)

- 日期：2027-01-05（周二）– 2027-01-11（周一），亚洲/上海
- 预计：10–12 小时
- 依赖：第 2 周的三角形已经能稳定画出来。

## 学习目标

分清逐顶点的 attribute 和一次绘制共享的 uniform。用一个 buffer 同时存位置和颜色，看见光栅化阶段对颜色的插值。

## 要学的内容

按学习块推进。本周在第 2 周的页面上改，不新开一套管线。第 2 周的三角形是同一种橙色。本周让三个顶点带上不同颜色，并让亮度由一个滑块控制。第 4 周的矩阵会作为 uniform 上传，所以本周必须分清 uniform 和 attribute。

### 块 1 · 周二晚上，约 2 小时：buffer 和 attribute 的取数方式

#### 正文

buffer 是 GPU 上的一块字节。`vertexAttribPointer` 告诉 WebGL：从当前 `ARRAY_BUFFER` 的哪个偏移开始，每隔多少字节，取出几个 float，送给某个 attribute。第 2 周每个顶点只有 `x, y`，stride 可以写 0，让 WebGL 按紧密排列自己算。本周一个 buffer 里既有位置又有颜色，stride 必须写明。

位置用 2 或 3 个 float，颜色用 3 或 4 个 float。stride 是从一个顶点跳到下一个顶点的字节数。两套数据交错存放时，stride 相同，offset 不同。

本周每个顶点 5 个 float：`x, y, r, g, b`。一个 float 4 字节，所以 stride 是 `5 * 4`。`a_position` 的 offset 是 0，`a_color` 的 offset 是 `2 * 4`。如果 stride 和 offset 都写成 0，第二个 attribute 会从每个顶点的开头读，读到的是位置，不是颜色。测验第 2 题问的就是这件事。

VAO 继续用第 2 周创建的那一个。两个 attribute 都要 `enableVertexAttribArray`，并且都在绑定这个 VAO 之后设置。这样下次绘制时，绑定 VAO 就能恢复这两路取数方式。

#### 操作手册

1. 复制第 2 周的 `week-02` 为 `week-03`，在 `week-03` 里改。保留上下文失败提示和编译日志。
2. 先只改顶点数据，确认你数得清每个顶点的 5 个数。三个顶点可以写成：

```js
const vertices = new Float32Array([
  -0.5, -0.5, 1, 0, 0,
   0.5, -0.5, 0, 1, 0,
   0.0,  0.5, 0, 0, 1,
]);
```

3. 上传后，在绑定 VAO 的状态下设置两个 attribute：

```js
const stride = 5 * 4;
const posLoc = gl.getAttribLocation(program, "a_position");
const colorLoc = gl.getAttribLocation(program, "a_color");
gl.enableVertexAttribArray(posLoc);
gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, stride, 0);
gl.enableVertexAttribArray(colorLoc);
gl.vertexAttribPointer(colorLoc, 3, gl.FLOAT, false, stride, 2 * 4);
```

4. 这一步先不要改 fragment shader 的输出。若链接失败，页面上应出现日志。attribute 名字必须和 shader 里的 `in` 完全一致。
5. 在笔记里写一行：`a_color` 从每个顶点的第 8 个字节开始读。

#### 要学习的地方

- [Attributes](https://webgl2fundamentals.org/webgl/lessons/webgl-attributes.html) 的 **Attributes** 和 **Full Attribute State**。带走：`vertexAttribPointer` 的 size、stride、offset 各管什么，以及这些状态记在当前 VAO 上。
- [How It Works](https://webgl2fundamentals.org/webgl/lessons/webgl-how-it-works.html) 的 **What do these buffer and attribute commands do?**。带走：`bindBuffer`、`bufferData`、`vertexAttribPointer` 的先后关系。先绑定 buffer，再告诉 attribute 怎么读。

### 块 2 · 周四晚上，约 2 小时：uniform 和插值

#### 正文

uniform 在一次 `drawArrays` / `drawElements` 里，对所有顶点、所有片元是同一个值。适合变换矩阵、灯光方向、时间、整体亮度。每帧可以改。每个顶点都不一样的数据放进 attribute，不要塞进 uniform。本周的亮度对整个三角形相同，所以用 `uniform float u_brightness`。三个顶点的颜色各不相同，所以颜色留在 attribute 里。

顶点 shader 的 `out` 到片元 shader 的 `in`，硬件会按片元所在位置做插值。三个顶点分别是红、绿、蓝时，中间的像素是混合色。这是管线的行为，不是你在 JavaScript 里循环出来的。第 1 周的 `lerp` 是你自己在 CPU 上算两个数之间的值。本周的渐变是 GPU 在三角形内部做同类的事。第 9 周动画再用回 CPU 上的 `lerp` 和 `delta`。

GLSL 里 `float` 字面量写成 `1.0`。`precision highp float` 放在片元 shader 里，避免有的 GPU 用中等精度把颜色算花。

#### 操作手册

1. 把 vertex shader 换成：

```glsl
#version 300 es
in vec2 a_position;
in vec3 a_color;
out vec3 v_color;
void main() {
  v_color = a_color;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
```

2. 把 fragment shader 换成：

```glsl
#version 300 es
precision highp float;
in vec3 v_color;
uniform float u_brightness;
out vec4 outColor;
void main() {
  outColor = vec4(v_color * u_brightness, 1.0);
}
```

3. 链接成功后取 uniform 位置，并先给一个默认亮度：

```js
const brightnessLoc = gl.getUniformLocation(program, "u_brightness");
gl.useProgram(program);
gl.uniform1f(brightnessLoc, 1);
```

4. 刷新页面。三角形三个角应分别偏红、偏绿、偏蓝，内部是渐变。若整块仍是一种颜色，先查 `a_color` 的 offset 是不是 `2 * 4`，再查 fragment shader 有没有真的使用 `v_color`。
5. 若颜色是黑的，确认绘制前调用了 `gl.useProgram(program)`，并且 `u_brightness` 不是 0。

#### 要学习的地方

- [Shaders and GLSL](https://webgl2fundamentals.org/webgl/lessons/webgl-shaders-and-glsl.html) 的 **Uniforms**、**Varyings**、**Uniforms in Fragment Shaders**。带走：uniform 一次绘制里不变；varying 从顶点传到片元时会被插值。
- [Three.js 手册 Uniform Types](https://threejs.org/manual/#uniform-types)。本周只读，不写 Three.js。带走：库以后也会把矩阵、颜色这类值当作 uniform 传给 shader。
- [Prerequisites](https://threejs.org/manual/#prerequisites)。本周只看它对图形管线的概念说明，为第 6 周做准备。

### 块 3 · 周六，约 4 小时：改第 2 周的页面

#### 正文

本周必做的验收点有两个。颜色渐变要看得见，说明 attribute 和插值都对了。滑块只改亮度，说明 uniform 和 buffer 分开了。拖动滑块时不要重新 `bufferData`。亮度若误放进 buffer，每次拖动都要改顶点数据并重新上传，还容易把位置一起改坏。

页面上的 range 输入范围是 0 到 1。每次 `input` 事件里只做三件事：把滑块的值写成 uniform，清屏，再 `drawArrays`。顶点 buffer 和 VAO 保持不动。

#### 操作手册

1. 在 `index.html` 的 canvas 前面加一个滑块：

```html
<label style="position:absolute;left:12px;top:12px;color:#eee;font:14px sans-serif;">
  亮度
  <input id="brightness" type="range" min="0" max="1" step="0.01" value="1" />
</label>
```

2. 在绘制函数里使用当前亮度。把第 2 周的 `draw` 改成类似下面这样，并保留 resize：

```js
const slider = document.querySelector("#brightness");
function draw() {
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.clearColor(0.08, 0.09, 0.12, 1);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.useProgram(program);
  gl.uniform1f(brightnessLoc, Number(slider.value));
  gl.bindVertexArray(vao);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}
slider.addEventListener("input", draw);
draw();
```

3. 刷新页面。拖动滑块时，三角形形状不变，颜色从暗变到亮。
4. 打开开发者工具，确认拖动时没有再次执行 `bufferData`。可以在 `bufferData` 旁边临时 `console.log`，拖动时不应再打印。确认后删掉这行日志。
5. 把滑块拉到 0，三角形应变黑，背景仍是深色。再拉回 1，渐变应回来。

#### 要学习的地方

- 再读 [Shaders and GLSL](https://webgl2fundamentals.org/webgl/lessons/webgl-shaders-and-glsl.html) 的 **Putting it all together**。带走：改 uniform 之后要重新绘制，不必重新上传顶点。
- [MDN：WebGL 教程目录](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/Tutorial)。具体课文以站点当前标题为准。本周用它对照 buffer 和 attribute 的步骤。shader 仍以 WebGL2 写法为准。

### 块 4 · 周日，约 2–3 小时：指认代码和测验

#### 正文

合上教程，在自己的代码里指出三处：哪一段是 buffer，哪一个调用设置 attribute，哪一个调用设置 uniform。指不出来，说明页面虽然能看，概念还没有落到你自己的文件上。第 4 周会把矩阵放进 uniform，第 5 周会把法线和纹理坐标放进 attribute。本周这三处必须能指认。

加做才做动画。动画一课要求用 `requestAnimationFrame`，时间用相对上一帧的增量，不要用帧序号当秒。第 9 周会把同一条规则用到 Three.js 的 `delta` 上。

#### 操作手册

1. 打开 `index.html`，不看教程，用手指或注释标出：`Float32Array` 和 `bufferData` 是 buffer；两处 `vertexAttribPointer` 设置 attribute；`uniform1f` 设置 uniform。
2. 做文末三道测验，再对照参考答案。
3. 若做加做：用 `requestAnimationFrame` 让亮度在 0.3 和 1 之间变化。先读 [Animation](https://webgl2fundamentals.org/webgl/lessons/webgl-animation.html) 的 **Don't use setInterval or setTimeout!**。每帧用时间差更新亮度，然后只改 uniform 并重画。6–8 小时版本跳过。

#### 要学习的地方

- [Animation](https://webgl2fundamentals.org/webgl/lessons/webgl-animation.html) 的 **Don't use setInterval or setTimeout!**。带走：动画跟显示刷新走，时间用相邻两帧的差。本周加做才需要动手。
- 本周测验参考答案。带走：亮度放 uniform 时只改这一个值；stride 和 offset 都为 0 时第二个 attribute 会读到位置；渐变来自光栅化插值。

## 动手练习

必做。在第 2 周页面上改成：

- 每个顶点 5 个 float：`x, y, r, g, b`。
- 两个 attribute：`a_position` 用 offset 0，`a_color` 用 offset `2 * 4`。stride 都是 `5 * 4`。
- 顶点 shader 把 `a_color` 传给片元，片元直接输出。
- 一个 `uniform float u_brightness`，片元颜色乘上它。页面上放一个 range 输入，范围 0 到 1，拖动时只改 uniform 并重画，不重新 `bufferData`。

加做。用 `requestAnimationFrame` 让 `u_brightness` 随时间在 0.3 和 1 之间 `lerp`。读动画一课，时间用相对上一帧的增量，不要用帧序号当秒。

## 完成标准

本周算做完，当且仅当：

- 三角形内部能看见颜色渐变。
- 拖动滑块时形状不变、亮度变。
- 你能在代码里指出哪一段是 buffer、哪一个调用设置 attribute、哪一个调用设置 uniform。

## 测验

1. 亮度存在 buffer 里和存在 uniform 里，拖动滑块时分别要改什么？
2. stride 写成 0、offset 也写成 0，第二个 attribute 会读到什么？
3. 颜色渐变是 vertex shader 算的，还是光栅化插值的？

**参考答案**

1. 存在 buffer 里：要改顶点数据并重新上传，形状也可能被你一起改掉。存在 uniform 里：只改这一个 uniform 并重画，顶点 buffer 不动。
2. stride 为 0 时，WebGL 按「紧密排列」计算步长，也就是该 attribute 自己的分量大小。offset 也是 0 时，第二个 attribute 从每个顶点的开头读，读到的是位置，不是颜色。画面上的颜色会错，或者根本不像你填的 RGB。
3. 光栅化插值。vertex shader 只给出三个顶点的颜色，中间像素的混合色由硬件按位置插出来。

## 学习材料

- [WebGL2 Fundamentals：Shaders and GLSL](https://webgl2fundamentals.org/webgl/lessons/webgl-shaders-and-glsl.html)
- [Attributes](https://webgl2fundamentals.org/webgl/lessons/webgl-attributes.html)
- [Animation](https://webgl2fundamentals.org/webgl/lessons/webgl-animation.html)
- [MDN：WebGL 教程目录](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/Tutorial)（具体课文以站点当前标题为准）
- Three.js 手册先读概念页：[Prerequisites](https://threejs.org/manual/#prerequisites)、[Uniform Types](https://threejs.org/manual/#uniform-types)

## 6–8 小时

必做做到滑块控制亮度。动画加做跳过。
