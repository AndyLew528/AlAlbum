# 第 3 周 · buffer、attribute、uniform 与 GLSL

回到总计划：[webgl-threejs-3month-plan.md](webgl-threejs-3month-plan.md)

- 日期：2027-01-05（周二）– 2027-01-11（周一），亚洲/上海
- 预计：10–12 小时
- 依赖：第 2 周的三角形已经能稳定画出来。

## 学习目标

分清逐顶点的 attribute 和一次绘制共享的 uniform。用一个 buffer 同时存位置和颜色，看见光栅化阶段对颜色的插值。

## 要学的内容

### 块 1 · 周二晚上，约 2 小时：buffer 和 attribute 的取数方式

buffer 是 GPU 上的一块字节。`vertexAttribPointer` 告诉 WebGL：从当前 `ARRAY_BUFFER` 的哪个偏移开始，每隔多少字节，取出几个 float，送给某个 attribute。

- 位置用 2 或 3 个 float，颜色用 3 或 4 个 float。
- stride 是从一个顶点跳到下一个顶点的字节数。
- 两套数据交错存放时，stride 相同，offset 不同。

本周每个顶点 5 个 float：`x, y, r, g, b`。一个 float 4 字节，所以 stride 是 `5 * 4`。`a_position` 的 offset 是 0，`a_color` 的 offset 是 `2 * 4`。

### 块 2 · 周四晚上，约 2 小时：uniform 和插值

uniform 在一次 `drawArrays` / `drawElements` 里，对所有顶点、所有片元是同一个值。适合变换矩阵、灯光方向、时间、整体亮度。每帧可以改。每个顶点都不一样的数据放进 attribute，不要塞进 uniform。

顶点 shader 的 `out` 到片元 shader 的 `in`，硬件会按片元所在位置做插值。三个顶点分别是红、绿、蓝时，中间的像素是混合色。这是管线的行为，不是你在 JS 里循环出来的。

### 块 3 · 周六，约 4 小时：改第 2 周的页面

GLSL 里 `float` 字面量写成 `1.0`。`precision highp float` 放在片元 shader 里，避免有的 GPU 用中等精度把颜色算花。

按下面的必做把页面改完：颜色渐变要看得见，滑块只改亮度。拖动时不要重新 `bufferData`。

### 块 4 · 周日，约 2–3 小时：指认代码和测验

合上教程，在自己的代码里指出：哪一段是 buffer，哪一个调用设置 attribute，哪一个调用设置 uniform。然后做测验。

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
