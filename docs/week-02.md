# 第 2 周 · 渲染管线与第一个三角形

回到总计划：[webgl-threejs-3month-plan.md](webgl-threejs-3month-plan.md)

- 日期：2026-12-29（周二）– 2027-01-04（周一），亚洲/上海
- 预计：10–12 小时
- 依赖：第 1 周的向量语言。本周三角形的坐标直接写在裁剪空间，还不用矩阵。

## 学习目标

得到 WebGL2 上下文，清屏，画出一个三角形。能讲清：顶点进 vertex shader，组装成图元，光栅化后每个片元跑 fragment shader，颜色写入绘图缓冲。

## 要学的内容

### 块 1 · 周二晚上，约 2 小时：上下文和状态机

WebGL 是状态机。buffer、shader、纹理都要先绑定为当前，后面的调用才作用在它上面。画一个三角形需要的状态包括：程序、顶点数组、当前 buffer、viewport、清屏颜色。

页面用本地静态服务器打开。`getContext('webgl2')` 失败时，在页面上写「此浏览器没有 WebGL2」，不要只在控制台打印。

canvas 有两套尺寸。CSS 的 `clientWidth` 决定它在页面上多大。`canvas.width` 和 `canvas.height` 决定绘图缓冲有多少像素。本周先把两者设成一样，第 4 周再乘 `devicePixelRatio`。

### 块 2 · 周四晚上，约 2 小时：管线各阶段

GPU 不按 JS 的 `fillRect` 方式画画。JS 只负责把数据交给 GPU，并发出 `drawArrays`。

- vertex shader 对每个顶点跑一次，写出裁剪空间坐标 `gl_Position`。
- `gl_Position` 的 `x、y、z` 再除以 `w` 得到 NDC。可见范围在 -1 到 1。
- 图元组装之后光栅化。
- fragment shader 对每个被覆盖的像素跑一次，写出颜色。

本周顶点直接放在 NDC 里，例如 `(-0.5,-0.5)`、`(0.5,-0.5)`、`(0,0.5)`，`z = 0`，`w = 1`。先打通管线，第 4 周再接投影。

### 块 3 · 周六，约 4 小时：WebGL2 的 shader 写法和 VAO

本周就用 WebGL2，不要混用 WebGL1 教程里的写法：

- 第一行 `#version 300 es`
- 顶点属性用 `in`，不再用 `attribute`
- 从顶点传到片元的值，顶点 shader 里用 `out`，片元 shader 里用同名 `in`
- 片元颜色写成你自己声明的 `out vec4`，不再写 `gl_FragColor`

按 WebGL2 Fundamentals 的步骤，画之前创建并绑定自己的 VAO（`createVertexArray` / `bindVertexArray`），再设置 attribute。规范里存在默认顶点数组（`bindVertexArray(null)` 绑回去）。本计划从第一次画三角形起就用自己的 VAO：第 3 周以后顶点格式一多，它负责记住「哪个 buffer 的哪一段送给哪个 attribute」。漏绑时，常见现象是属性串到上一次的状态。

编译后检查 `COMPILE_STATUS`，失败就把 `getShaderInfoLog` 写到页面上。链接程序后检查 `LINK_STATUS`。

### 块 4 · 周日，约 2–3 小时：收尾和测验

故意改坏一处 shader，确认页面上出现编译日志，再改回来。做完三道测验。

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
