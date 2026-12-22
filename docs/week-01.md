# 第 1 周 · 图形数学最小集

回到总计划：[webgl-threejs-3month-plan.md](webgl-threejs-3month-plan.md)

- 日期：2026-12-22（周二）– 2026-12-28（周一），亚洲/上海
- 预计：10–12 小时；只有 6–8 小时时按文末裁剪
- 依赖：先做总计划里的 30 分钟起点自测。没有图形学前置。
- 本周不创建 WebGL 上下文。

## 学习目标

能在控制台用代码验证向量运算，并能手算「先旋转再平移」和「先平移再旋转」的差别。周末结束时，你能不看笔记说出 `T * R * p` 里哪一个变换先发生。

## 要学的内容

按学习块推进。日期是建议，块与块的顺序不要换。本周所有代码都在普通 JavaScript 里跑，页面上还没有三角形。第 2 周才会把这些数送进 GPU。

### 块 1 · 周二晚上，约 2 小时：点、方向、长度

#### 正文

`(x, y, z)` 本身只是三个数。它表示一个点时，说的是「在哪里」，例如立方体的一个角。它表示一个方向时，说的是「朝哪边」，例如灯光从哪边来、相机朝哪边看。这两种用法后面会反复出现：第 4 周的顶点是点，第 5 周的法线是方向。把方向当成点去平移，或者把点当成方向去做光照，结果都会错。

方向参与光照和夹角计算之前，通常要先变成单位向量，也就是长度变成 1、方向不变。长度的公式是 `sqrt(x² + y² + z²)`。如果只是比较两个向量谁更长，比较长度的平方就够了，因为平方根不会改变大小顺序。第 5 周写 Lambert 光照时，法线和光线方向都要先归一化，否则点积不再等于夹角余弦。

#### 操作手册

1. 新建文件夹 `week-01`。在里面新建 `index.html` 和 `vectors.js`。
2. `index.html` 写成下面这样。本周用它在浏览器里跑模块，并打开控制台看结果。

```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <title>第 1 周 · 向量</title>
  </head>
  <body>
    <p>打开开发者工具的 Console。结果打在控制台里。</p>
    <script type="module" src="./vectors.js"></script>
  </body>
</html>
```

3. 在 `week-01` 目录启动本地服务器。不要用 `file://` 直接打开，模块脚本会被浏览器拦住。

```bash
npx serve .
```

4. 浏览器打开终端里给出的地址，通常是 `http://localhost:3000`。按 F12，切到 Console。
5. 先在 `vectors.js` 里只写长度，确认页面和控制台都通了：

```js
function length(v) {
  return Math.hypot(v[0], v[1], v[2]);
}
console.log("length(0,3,0) =", length([0, 3, 0]));
```

6. 刷新页面。控制台应出现 `length(0,3,0) = 3`。如果是空白页或模块报错，先看是不是没用本地服务器。
7. 也可以不建页面，在同一目录用 Node 跑：`node vectors.js`。两种方式选一种即可，后面的断言都用同一种。

#### 要学习的地方

- 打开 [LearnOpenGL：Transformations](https://learnopengl.com/Getting-started/Transformations)，读 **Vectors** 下面的 **Length**、**Addition and subtraction**。带走：长度怎么算，点的加减和方向的加减在图形里分别表示什么。这一页是桌面 OpenGL，只看数学，不要抄 C++。
- 打开 [WebGL2 Fundamentals：矩阵命名](https://webgl2fundamentals.org/webgl/lessons/webgl-matrix-naming.html)。本块只看它如何区分位置和方向。带走：后面矩阵乘一个点和乘一个方向，第四个分量不一样。细节留到块 3。

### 块 2 · 周四晚上，约 2 小时：点积和叉积

#### 正文

点积 `a·b = |a||b|cosθ`。两个向量都已经是单位向量时，点积就是夹角的余弦。结果为 0，表示互相垂直；结果为负，表示夹角大于 90°。第 5 周的 Lambert 光照写成 `max(0, n·l)`：法线 `n` 和指向光源的方向 `l` 越接近，面越亮；点积为负时，光在背面，这一项当作 0，再加一个很小的环境光，避免背面纯黑。

叉积给出一个同时垂直于两个输入向量的新向量。三角形的两条边做叉积，得到的就是这个面的法线。右手四指从第一条边弯向第二条边，拇指指向叉积方向。`b×a` 和 `a×b` 方向相反。法线一旦反了，第 5 周里朝光的面会变暗，背光的面反而可能变亮。所以本周就要用手算确认 `(1,0,0)×(0,1,0)` 等于 `(0,0,1)`，不要只记住「叉积能求法线」。

#### 操作手册

1. 继续用块 1 的 `vectors.js`。在长度函数下面补上点积和叉积：

```js
function dot(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

function cross(a, b) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}

console.log("dot", dot([1, 0, 0], [0, 1, 0]));
console.log("cross", cross([1, 0, 0], [0, 1, 0]));
console.log("cross swapped", cross([0, 1, 0], [1, 0, 0]));
```

2. 刷新页面，或重新运行 `node vectors.js`。
3. 确认控制台依次接近：`0`、`[0, 0, 1]`、`[0, 0, -1]`。第三行用来亲眼看到交换顺序后法线反向。
4. 若结果不对，先打印中间的三个分量，不要改公式去凑答案。

#### 要学习的地方

- 仍在 [LearnOpenGL：Transformations](https://learnopengl.com/Getting-started/Transformations)，读 **Dot product** 和 **Cross product**。带走：点积和夹角的关系，以及叉积的右手方向。页面上的 GLM 代码不用抄。
- 第 5 周会回到这两个运算。本周只要能手算，并说出点积为负时 Lambert 为什么要把这一项丢掉。

### 块 3 · 周六，约 4 小时：矩阵、列向量、乘法顺序

#### 正文

三维里的旋转和缩放可以用 3×3 矩阵，平移不行。平移是「每个坐标加上一个偏移」，所以图形学用 4×4 矩阵，并把点写成齐次坐标 `(x, y, z, 1)`。缩放和旋转放在左上 3×3，平移放在第 4 列。第 4 周的模型矩阵、视图矩阵、投影矩阵都是这种 4×4 矩阵。

本计划从今天起固定这些约定，后面不再换：

- 列向量。变换写在向量左边：`p' = M * p`。
- 内存按列主序。`Float32Array` 的下标 0、1、2、3 是第一列。手写时先按数学式想，再用库函数填，避免对下标。
- 多个变换叠在一起时，靠近向量的先发生。先旋转再平移写成 `T * R * p`。
- 右手系，Y 向上。gl-matrix 绕 Y 轴 +90° 时，+X 转到 -Z。

gl-matrix 的 `rotateY(out, a, rad)` 和 `translate(out, a, v)` 都是后乘，也就是 `out = a * 新变换`。如果你在同一个矩阵上先调用 `rotateY`、再调用 `translate`，后写的平移会先作用到向量上，结果和「先旋转再平移」相反。要比顺序，就分别做出 `T` 和 `R`，再用 `mat4.multiply`。`multiply(out, a, b)` 计算的是 `a * b`。

第 4 周会把同一个顺序写成 `P * V * M * p`：先模型，再相机，再投影。本周先把两个矩阵的顺序算对。

#### 操作手册

1. 在 `week-01` 目录安装矩阵库：

```bash
npm init -y
npm install gl-matrix
```

2. 新建 `matrix-order.js`。浏览器用模块时，从本地包导入。若 `npx serve` 不能直接解析 `gl-matrix`，改用下面的完整页面，或先用 Node 跑。Node 的写法：

```js
import { mat4, vec3 } from "gl-matrix";

const R = mat4.create();
const T = mat4.create();
mat4.fromYRotation(R, Math.PI / 2);
mat4.fromTranslation(T, [0, 0, 1]);

const TR = mat4.create();
const RT = mat4.create();
mat4.multiply(TR, T, R);
mat4.multiply(RT, R, T);

const p = vec3.fromValues(1, 0, 0);
const outTR = vec3.create();
const outRT = vec3.create();
vec3.transformMat4(outTR, p, TR);
vec3.transformMat4(outRT, p, RT);
console.log("T*R", Array.from(outTR));
console.log("R*T", Array.from(outRT));
```

3. 运行：

```bash
node matrix-order.js
```

4. 确认打印接近 `T*R [0, 0, 0]` 和 `R*T [1, 0, -1]`。允许最后一位有很小的浮点误差。
5. 若你坚持在浏览器里跑，把 `index.html` 的脚本改成 `matrix-order.js`，并确认服务器能提供 `node_modules/gl-matrix`。跑不通就用 Node，本周不要求把矩阵画到 canvas 上。
6. 在文件顶部用注释写一句：列向量下，先发生的矩阵靠近向量。
7. 不要用「先 `rotateY` 再 `translate`」的连续调用去对答案。那种写法的实际顺序和函数的书写顺序相反，对不上时先检查是不是用了连续调用。

#### 要学习的地方

- [LearnOpenGL：Transformations](https://learnopengl.com/Getting-started/Transformations) 的 **Translation**、**Rotation**、**Combining matrices**。带走：平移为什么要 4×4，以及多个矩阵相乘时顺序不能交换。页面用的是它自己的数学记号，算完后用本计划的列向量约定核对：靠近点的矩阵先发生。
- [WebGL2 Fundamentals：2D Matrices](https://webgl2fundamentals.org/webgl/lessons/webgl-2d-matrices.html) 的 **Math vs Programming vs WebGL**。带走：数学书、程序和 WebGL 在「矩阵写在左边还是右边」上容易混。本计划统一用列向量、矩阵在左。
- [gl-matrix](https://glmatrix.net/) 首页，查 `mat4.multiply`、`mat4.fromYRotation`、`mat4.fromTranslation`、`vec3.transformMat4` 的参数顺序。带走：`multiply(out, a, b)` 是 `a * b`。

### 块 4 · 周日，约 2–3 小时：插值和本周测验

#### 正文

插值用来在两个值之间取一个中间值。`lerp(a, b, t) = a + (b - a) * t`，并把 `t` 限制在 0 到 1。`t = 0` 得到 `a`，`t = 1` 得到 `b`，`t = 0.5` 得到中点。位置、颜色、均匀缩放都可以这样插。第 3 周三角形内部的颜色渐变，是 GPU 在做类似的插值；第 9 周动画也会用 `lerp` 或按时间推进。

旋转不要默认对欧拉角的 x、y、z 分别做 `lerp`。欧拉角是绕三根轴转的三个数，各分量线性插值走出来的路径通常不是你要的旋转，还会遇到万向节锁。本周只要知道：位置和颜色用 `lerp`，旋转以后用四元数的 `slerp`。第 9 周再写动画代码。

#### 操作手册

1. 在 `vectors.js` 末尾加上：

```js
function lerp(a, b, t) {
  return a + (b - a) * t;
}
console.log(lerp(0, 10, 0), lerp(0, 10, 0.5), lerp(0, 10, 1));
```

2. 运行后确认得到 `0`、`5`、`10`。
3. 合上笔记，口头回答：为什么旋转不直接对三个欧拉角做 `lerp`。答不上来就回到上面这段正文，不要去查四元数公式。
4. 做文末三道测验，再对照参考答案。
5. 确认必做 A 的三条断言和必做 B 的两个打印结果都还在。

#### 要学习的地方

- 总计划「起点评估」里的第 3、4 题和答案。带走：`lerp` 在 0、0.5、1 的结果，以及旋转为什么另说。
- [3Blue1Brown：Essence of Linear Algebra](https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab) 只在加做时看，而且只看到你能对着必做 B 的打印结果讲出「顺序反了，点去了另一处」。6–8 小时的版本不看这个播放列表。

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
