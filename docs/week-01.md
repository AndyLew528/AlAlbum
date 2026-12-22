# 第 1 周 · 图形数学最小集

回到总计划：[webgl-threejs-3month-plan.md](webgl-threejs-3month-plan.md)

- 日期：2026-12-22（周二）– 2026-12-28（周一），亚洲/上海
- 预计：10–12 小时；只有 6–8 小时时按文末裁剪
- 依赖：先做总计划里的 30 分钟起点自测。没有图形学前置。
- 本周不创建 WebGL 上下文。

## 学习目标

能在控制台用代码验证向量运算，并能手算「先旋转再平移」和「先平移再旋转」的差别。周末结束时，你能不看笔记说出 `T * R * p` 里哪一个变换先发生。

## 要学的内容

按学习块推进。日期是建议，块与块的顺序不要换。

### 块 1 · 周二晚上，约 2 小时：点、方向、长度

`(x, y, z)` 可以是一个点，也可以是一个方向。位置用点；光照、相机朝向用法线或方向。方向参与计算前要变成单位向量。

长度是 `sqrt(x²+y²+z²)`。只比较谁更长时，比长度的平方即可，因为平方根是单调的。

本块结束时，你能口头区分「这个三元组是位置」还是「这个三元组是方向」。

### 块 2 · 周四晚上，约 2 小时：点积和叉积

点积 `a·b = |a||b|cosθ`。两个单位向量的点积就是夹角余弦。结果为 0 表示垂直，为负表示钝角。后面 Lambert 光照用 `max(0, n·l)`，负值当作没被照到。

叉积给出同时垂直于两个向量的方向。三角形两边的叉积就是法线。右手四指从第一边弯向第二边，拇指是结果方向。`b×a` 与 `a×b` 相反，法线翻了，物体会变黑。

本块结束时，你能手算 `(1,0,0)·(0,1,0)` 和 `(1,0,0)×(0,1,0)`。

### 块 3 · 周六，约 4 小时：矩阵、列向量、乘法顺序

4×4 矩阵把齐次坐标 `(x, y, z, 1)` 变成另一个点。平移需要 4×4，因为纯 3×3 做不到「加上一个偏移」。缩放和旋转放在左上 3×3，平移放在第 4 列。

约定从本周起固定：

- 列向量，变换写在向量左边：`p' = M * p`。
- 内存按列主序。`Float32Array` 的下标 0、1、2、3 是第一列。手写时先按数学式想，再用 gl-matrix 的函数填。
- 多个变换叠在一起时，靠近向量的先发生。先旋转再平移写成 `T * R * p`。
- 右手系，Y 向上。gl-matrix 的绕 Y 轴 +90° 把 +X 转到 -Z。

gl-matrix 的 `rotateY(out, a, rad)` 和 `translate(out, a, v)` 都是后乘：`out = a * 新变换`。在同一个矩阵上连续调用时，后写的调用先作用在向量上。要比顺序，就分别做出 `T` 和 `R`，再用 `mat4.multiply`。`multiply(out, a, b)` 计算 `a * b`。

本块结束时，必做 B 的两个打印结果已经对上。

### 块 4 · 周日，约 2–3 小时：插值和本周测验

`lerp(a, b, t) = a + (b - a) * t`，`t` 限制在 0 到 1。它适合位置、颜色、均匀缩放。

欧拉角是绕三根轴转的三个数。各分量线性插值不是最短旋转，还会遇到万向节锁。四元数和 `slerp` 本周只记名字，第 9 周再用。

周日做完测验，并确认必做 A、B 的完成标准。

## 动手练习

**必做 A。** 不用库，用普通数组实现 `add`、`sub`、`dot`、`cross`、`length`、`normalize`。至少写这些断言：

- `(1,0,0)·(0,1,0) === 0`
- `(1,0,0)×(0,1,0)` 等于 `(0,0,1)`
- `normalize((0,3,0))` 等于 `(0,1,0)`

**必做 B。** 用 gl-matrix 分别做出 `T * R` 和 `R * T`，变换点 `(1,0,0)`。不要在同一个矩阵上连续调用 `rotateY` 再 `translate` 来猜顺序。

```js
const R = mat4.create();
const T = mat4.create();
mat4.fromYRotation(R, Math.PI / 2);
mat4.fromTranslation(T, [0, 0, 1]);

const TR = mat4.create();
const RT = mat4.create();
mat4.multiply(TR, T, R); // T * R，先旋转
mat4.multiply(RT, R, T); // R * T，先平移

const p = vec3.fromValues(1, 0, 0);
const outTR = vec3.create();
const outRT = vec3.create();
vec3.transformMat4(outTR, p, TR); // 期望约 (0, 0, 0)
vec3.transformMat4(outRT, p, RT); // 期望约 (1, 0, -1)
console.log(outTR, outRT);
```

注释里写一句：列向量下，先发生的矩阵靠近向量。

**加做。** 看 3Blue1Brown《Essence of Linear Algebra》里与向量、矩阵乘法、线性变换有关的部分，只看到你能对着必做 B 的打印结果讲出「顺序反了，点去了另一处」为止。

## 完成标准

本周算做完，当且仅当：

- 必做 A 的断言通过。
- 必做 B 的两个结果分别是 `(0,0,0)` 和 `(1,0,-1)`，允许浮点误差。
- 你能不看笔记说出 `T * R * p` 的发生顺序：先 `R`，后 `T`。

## 测验

先自己答，再对照。三题都要能讲出来，才进入第 2 周。

1. 把 `T * R` 写成 `R * T` 时，点 `(1,0,0)` 会落到哪里？
2. 法线用 `b×a` 而不是 `a×b`，光照会出现什么现象？
3. 单位向量点积等于 `-1` 表示什么方向关系？

**参考答案**

1. 先平移再旋转，落到 `(1, 0, -1)`。这就是必做 B 里 `R * T` 的结果。
2. 法线反向。`n·l` 的符号反了，原来朝光的面会变暗，背光的面反而可能变亮。
3. 两个方向相反，夹角 180°。

## 学习材料

- [WebGL2 Fundamentals：2D Matrices](https://webgl2fundamentals.org/webgl/lessons/webgl-2d-matrices.html)（矩阵乘法顺序，先在二维里看懂）
- [WebGL2 Fundamentals：矩阵命名](https://webgl2fundamentals.org/webgl/lessons/webgl-matrix-naming.html)
- [LearnOpenGL：Transformations](https://learnopengl.com/Getting-started/Transformations) 与 [Coordinate Systems](https://learnopengl.com/Getting-started/Coordinate-Systems)。这是桌面 OpenGL，用来理解变换和坐标系。不要把其中的 C++ / GLFW 抄进浏览器。
- [3Blue1Brown：Essence of Linear Algebra](https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab)
- [gl-matrix](https://glmatrix.net/)

## 6–8 小时

只做必做 A、B 和三道测验。视频不看。
