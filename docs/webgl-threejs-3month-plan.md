# 三个月学会 WebGL 与 Three.js

这份计划写给已经能熟练写 JavaScript 的人。目标是在大约 12 周里，学会用原生 WebGL2 画出并解释一个小三维场景，再用 Three.js 做出一个能交互、能加载模型、知道性能代价的小应用。

计划从 **2026-12-22（周二，亚洲/上海）** 起算。正式学习周到 **2027-03-15** 结束，**2027-03-16 至 2027-03-22** 只用来补落下的里程碑，不安排新主题。全部日期都按亚洲/上海的日历。

技术词保持英文：WebGL、WebGL2、Three.js、GLSL、shader、buffer、attribute、uniform、draw call。解释用中文。

---

## 时间假设

默认每周 **10–12 小时**，合计大约 **124–142 小时**。建议拆成：

- 两个工作日晚上，各 2 小时：读材料，做一个小实验，保证页面能刷新出结果。
- 周六约 4 小时：做本周主练习。
- 周日约 2–3 小时：收尾、自测、写笔记。

笔记每次只留三行：今天新弄懂的概念、卡住的报错原文、下次打开项目的第一件事。

### 只有 6–8 小时/周时怎么裁剪

全程大约 **72–96 小时**。裁剪规则：

1. 每周只做标成 **必做** 的练习。标成 **加做** 的全部跳过。
2. 阅读以「推荐材料」里的第一篇为准，其余只在卡住时翻。
3. 第 9 周和第 10 周里，后期（post-processing）和粒子/实例化只亲手做实例化；后期改为读官方手册并跑一个官方 example。
4. 三个里程碑用文中的 **裁剪版验收**，不降低「能解释自己在做什么」这一条。
5. 第 12 周压缩到 4–6 小时：对照完成标准打分、整理运行说明。选修方向全部不学。
6. 某一周没做完：下一周先补本周必做，再开始新内容。用 3 月 16–22 日的缓冲补里程碑，不要同时欠着第 4 周和第 8 周。

### 春节这一周

第 7 周（2027-02-02 至 2027-02-08）与春节重叠。2027 年春节是公历 **2 月 6 日**（依据维基百科 [Chinese New Year](https://en.wikipedia.org/wiki/Chinese_New_Year) 的年表），落在第 7 周的周六。那一周可以休息，可以顺延。休息的话：第 8 周先把第 7 周的必做收尾，查看器只做裁剪版；完整版查看器放到第 9 周初或缓冲周。第 9 周的动画只保留「用代码转一个物体」；粒子放到缓冲周或直接按 6–8 小时方案放弃。第 11 周开始前，第 7 周必做和第 8 周的裁剪版验收必须已经通过。

### 每天结束时的页面

每天结束时留下一个能打开的页面。坏掉的半成品用 git 提交或复制一份文件夹再改，避免下次要从零回忆。

---

## 1. 目标与完成标准

### 12 周结束时你要能独立做的三件事

**原生 WebGL2 小场景。** 不用 Three.js，用 `getContext('webgl2')` 画出至少两个物体。场景里有透视相机、深度测试、鼠标改变观察角度、窗口缩放后比例正确。你能指出 vertex shader、fragment shader、buffer、attribute、uniform 分别在你的代码哪一段，以及模型矩阵、视图矩阵、投影矩阵各乘在什么位置。

**Three.js 交互应用。** 用场景图组织物体，加载一个 glTF 模型，用轨道控制观察，用射线做点击反馈，有加载状态，窗口尺寸和像素比处理正确，灯光下能看见阴影。交互有一个明确目的，例如点选产品看说明，而不是只让模型转起来。

**性能意识。** 你能读 `renderer.info`，说出当前 draw call 和三角形数量。你知道同一几何体画很多份时用实例化，离开页面时要 `dispose` 几何、材质和纹理，并停掉动画循环。你能为自己的场景写一行预算：像素比上限、阴影贴图尺寸、可以接受的 draw call 数量。

### 用这三条给自己打分

第 12 周用下面的标准，每条答「能」才算这条通过。三项都通过，这 12 周才算完成。

1. 把 Three.js 的 `import` 全部删掉，你仍能在 2 小时内改出一个旋转的、深度正确的彩色物体，并口头讲清数据怎么进 GPU。
2. 给你一个没见过的小型 glTF，你能在 2 小时内放进场景、调到看得见、能旋转、能点中，并处理加载失败。
3. 你能把「每个物体一个 Mesh」改成 `InstancedMesh`，用 `renderer.info.render.calls` 证明 draw call 下降，并说明阴影和像素比为什么贵。

### 这 12 周明确不覆盖

- 不通读 Three.js、WebGL 实现或驱动源码。排错时可以点进单个函数，不把读源码当进度。
- 不把 Blender 或其他 DCC 建模当主线。模型用现成 glTF。你只需要会检查三件事：单位是米、上方向是 Y、导出前变换已应用。
- 不写游戏循环、网络同步、关卡编辑器或服务端。
- 不从零推导 PBR 的积分公式。会用 `MeshStandardMaterial` 的 `roughness` 和 `metalness`，知道贴图的颜色空间要按官方 Color Management 一页设置。
- 不把 WebGPU、WebXR、React Three Fiber、物理引擎当必做。它们在第 12 周是选修。
- 不追 Three.js 的每周变更。开始那天按官方安装文档装定一个版本，12 周内跟着这个版本的文档走。

---

## 2. 起点评估

### 你已经具备的

- 能写函数、模块、`async/await`，会用数组和对象组织数据。
- 能开一个本地页面，会用浏览器开发者工具看报错。
- 知道 DOM 事件（鼠标、窗口 `resize`）。

Canvas 2D 有经验会更顺，没有也可以。这 12 周会从 WebGL 上下文重新建立「画布」的概念。

线性代数不要求学过。第 1 周只补下面这组，够用到第 11 周。

### 必须补上的图形数学（最少集合）

只学会用，不学证明。

| 概念 | 你要会的操作 | 为什么渲染需要它 |
| --- | --- | --- |
| 向量 | 加减、长度、点积、叉积、归一化 | 位置、方向、法线、光照里的 `n·l`、用叉积求法线 |
| 矩阵 | 4×4、列向量、平移/旋转/缩放相乘 | 把模型上的点变到世界、相机和裁剪空间 |
| 坐标系 | 模型、世界、视图、裁剪、屏幕；右手系 Y-up | 判断「轴反了」是数据问题还是相机问题 |
| 插值 | `lerp`；知道旋转要用球面插值 `slerp` | 动画、颜色过渡；避免对欧拉角各分量做线性插值 |

约定从第 1 周起固定，后面不再换：

- 列向量。变换矩阵写在向量左边：`p' = M * p`。
- 内存按列主序，与 WebGL、gl-matrix、Three.js 一致。
- 多个变换叠在一起时，**靠近向量的先发生**。先旋转再平移，写成 `T * R * p`。
- 右手系，Y 向上。绕某轴的正角度用右手定则。Three.js 与 gl-matrix 的绕 Y 轴 +90° 把 +X 转到 -Z。
- Three.js 和 glTF 的默认相机在 +Z，朝原点看，视线沿着 -Z。

### 30 分钟自测

计时 30 分钟，先不看答案。纸笔或只开一个空的 JS 文件，不要查资料。8 题里对 6 题及以上：直接做第 1 周练习。对 4–5 题：第 1 周前 4 小时只做数学练习，三角形仍放在第 2 周。对 3 题及以下：第 1 周全部用来补数学，第 2 周开始时先完成第 1 周必做，再画三角形。

1. `a = (1, 0, 0)`，`b = (0, 1, 0)`。`a·b` 是多少？`a×b` 是多少？点积为 0 说明什么？
2. 为什么光照和法线计算前常要归一化？只比较两个向量谁更长时，为什么可以比较长度的平方？
3. `lerp(a, b, t)` 在 `t = 0`、`t = 0.5`、`t = 1` 时各得什么？
4. 为什么旋转不要默认对欧拉角的 x、y、z 分别做 `lerp`？这一阶段你准备用什么代替（说出名字即可）？
5. 点 `p = (1, 0, 0)`，先绕 Y 轴 +90°（上面的约定），再平移 `(0, 0, 1)`。结果坐标是多少？如果先平移再旋转，结果又是多少？
6. 列向量约定下，`p' = T * R * p` 先发生哪一个变换？
7. 模型矩阵把点从哪个空间变到哪个空间？视图矩阵呢？
8. 右手系、X 向右、Y 向上时，+Z 指向你还是指向屏幕里面？Three.js 默认相机放在哪个轴的正方向？

**做完再看答案**

1. 点积 `0`，两向量垂直。叉积 `(0, 0, 1)`。
2. 归一化得到长度为 1 的方向，点积才直接表示夹角余弦。比较长短时平方根是单调的，比 `x²+y²+z²` 即可。
3. `a`、`(a+b)/2`、`b`。
4. 各分量插值出来的角度路径通常不是你要的旋转，还会遇到万向节锁。位置和颜色用 `lerp`；旋转用四元数的 `slerp`。
5. 先转再平移：`(0, 0, 0)`。先平移再旋转：`(1, 0, -1)`。
6. 先 `R` 后 `T`。
7. 模型矩阵：模型空间 → 世界空间。视图矩阵：世界空间 → 相机空间（视图空间）。
8. +Z 指向你。默认相机在 +Z，朝原点看。

---

## 3. 十二周计划

依赖顺序：数学 → 管线与第一个三角形 → 数据如何进 GPU → 把矩阵接成相机 → 光照和纹理 → 才引入 Three.js → 模型与交互 → 动画与性能 → 完整应用 → 复盘。

可以在第 6 周之前花 30 分钟看官方 [Creating a Scene](https://threejs.org/manual/#creating-a-scene)，只为知道三个月后的画面长什么样。第 4 周的里程碑必须是原生 WebGL2。跳过第 1–5 周，第 8 周的拾取和第 10 周的 draw call 会补不回来。

工具从第 1 天准备好：

- 当前版本的 Chrome、Firefox 或 Edge。用 [Can I use: WebGL2](https://caniuse.com/webgl2) 确认浏览器支持。
- 编辑器随意。本地静态服务器用 `npx serve`，或编辑器的 Live Server。从第 1 周就用服务器打开页面。加载图片和 glTF 时，`file://` 会因为跨域失败。
- 原生 WebGL 那几周用 [gl-matrix](https://glmatrix.net/)（仓库：[toji/gl-matrix](https://github.com/toji/gl-matrix)）。
- Three.js 按官方 [Installation](https://threejs.org/manual/#installation) 安装，并读 [Setup](https://threejs.org/manual/#setup)。import 路径以你安装的版本为准。

总览：

| 周 | 日期 | 主题 | 小时 | 里程碑 |
| --- | --- | --- | --- | --- |
| 1 | 2026-12-22 – 12-28 | 图形数学最小集 | 10–12 | |
| 2 | 2026-12-29 – 2027-01-04 | 渲染管线与第一个三角形 | 10–12 | |
| 3 | 2027-01-05 – 01-11 | buffer、attribute、uniform、GLSL | 10–12 | |
| 4 | 2027-01-12 – 01-18 | 变换、相机、深度 | 12 | 原生小场景 |
| 5 | 2027-01-19 – 01-25 | 光照、纹理、索引网格 | 10–12 | |
| 6 | 2027-01-26 – 02-01 | Three.js 重做同一场景 | 10–12 | |
| 7 | 2027-02-02 – 02-08 | 材质、阴影、glTF | 10–12 | |
| 8 | 2027-02-09 – 02-15 | 轨道控制、拾取、交互 | 12 | 模型查看器 |
| 9 | 2027-02-16 – 02-22 | 动画与后期 | 10–12 | |
| 10 | 2027-02-23 – 03-01 | 实例化、粒子与性能 | 10–12 | |
| 11 | 2027-03-02 – 03-08 | 完整小应用 | 12 | 可交互应用 |
| 12 | 2027-03-09 – 03-15 | 复盘、整理、选修 | 8–10 | |
| 缓冲 | 2027-03-16 – 03-22 | 只补未通过的里程碑 | 按缺口 | |

进入下一周的条件：本周「算做完」全部打勾，自测能讲清楚。否则下一周先补。

---

### 第 1 周 · 图形数学最小集

- 日期：2026-12-22 – 2026-12-28
- 预计：10–12 小时（裁剪版 6–8）
- 依赖：起点自测。没有图形学前置。

**本周目标。** 能在控制台用代码验证向量运算，并能手算「先旋转再平移」和「先平移再旋转」的差别。本周不创建 WebGL 上下文。

**核心概念。**

向量有两种用法。`(x, y, z)` 可以是一个点，也可以是一个方向。方向参与光照前要变成单位向量。点积 `a·b = |a||b|cosθ`：两个单位向量的点积就是夹角余弦，所以 Lambert 光照用 `max(0, n·l)`。结果为 0 表示垂直，为负表示钝角，背面可以当作没被照到。

叉积给出同时垂直于两个向量的方向。已知三角形两边，叉积就是法线；右手四指从第一边弯向第二边，拇指是结果方向。`b×a` 与 `a×b` 相反，法线翻了物体就会变黑。

4×4 矩阵把三维点的齐次坐标 `(x, y, z, 1)` 变成另一个点。平移之所以需要 4×4，是因为纯 3×3 做不到「加上一个偏移」。缩放和旋转放在左上 3×3，平移放在第 4 列。

列主序只影响数字在 `Float32Array` 里的下标：下标 0、1、2、3 是第一列。手写矩阵时先按数学式写行，再用 gl-matrix 的函数填，避免对下标。

插值：`lerp(a, b, t) = a + (b - a) * t`，`t` 限制在 0 到 1。它适合位置、颜色、均匀缩放。欧拉角是「绕三根轴转的三个数」，各分量线性插值不是最短旋转。四元数和 `slerp` 本周知道名字，第 9 周再用。

**练习**

必做 A。不用库，用普通数组实现 `add`、`sub`、`dot`、`cross`、`length`、`normalize`。至少写这些断言：`(1,0,0)·(0,1,0) === 0`；`(1,0,0)×(0,1,0)` 等于 `(0,0,1)`；`normalize((0,3,0))` 等于 `(0,1,0)`。

必做 B。用 gl-matrix 分别做出 `T * R` 和 `R * T`，变换点 `(1,0,0)`。不要在同一个矩阵上连续调用 `rotateY` 再 `translate` 来猜顺序：这两个函数都是后乘（`out = a * 新变换`），后写的调用先作用在向量上。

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

对照自测第 5 题。注释里写一句：列向量下，先发生的矩阵靠近向量。

加做。看 3Blue1Brown《Essence of Linear Algebra》播放列表里与向量、矩阵乘法、线性变换有关的部分，只看到你能对着必做 B 的打印结果讲出「顺序反了，点去了另一处」为止。

**本周算做完，当且仅当：** 必做 A 的断言通过；必做 B 的两个结果分别是 `(0,0,0)` 和 `(1,0,-1)`（允许浮点误差）；你能不看笔记说出 `T * R * p` 的发生顺序。

**推荐材料**

- [WebGL2 Fundamentals：2D Matrices](https://webgl2fundamentals.org/webgl/lessons/webgl-2d-matrices.html)（矩阵乘法顺序，先在二维里看懂）
- [WebGL2 Fundamentals：矩阵命名](https://webgl2fundamentals.org/webgl/lessons/webgl-matrix-naming.html)
- [LearnOpenGL：Transformations](https://learnopengl.com/Getting-started/Transformations) 与 [Coordinate Systems](https://learnopengl.com/Getting-started/Coordinate-Systems)。这是桌面 OpenGL，用来理解变换和坐标系。不要把其中的 C++ / GLFW 抄进浏览器。
- [3Blue1Brown：Essence of Linear Algebra](https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab)
- [gl-matrix](https://glmatrix.net/)

**自测**

1. 把 `T * R` 写成 `R * T` 时，点 `(1,0,0)` 会落到哪里？
2. 法线用 `b×a` 而不是 `a×b`，光照会出现什么现象？
3. 单位向量点积等于 `-1` 表示什么方向关系？

**6–8 小时。** 只做必做 A、B 和三道自测。视频不看。

---

### 第 2 周 · 渲染管线与第一个三角形

- 日期：2026-12-29 – 2027-01-04
- 预计：10–12 小时
- 依赖：第 1 周的向量语言。本周三角形的坐标直接写在裁剪空间，还不用矩阵。

**本周目标。** 得到 WebGL2 上下文，清屏，画出一个三角形。能讲清：顶点进 vertex shader，组装成图元，光栅化后每个片元跑 fragment shader，颜色写入绘图缓冲。

**核心概念。**

WebGL 是状态机。你创建的 buffer、shader、纹理都要先「绑定为当前」，后面的调用才作用在它上面。画一个三角形需要的状态包括：程序、顶点数组、当前 buffer、viewport、清屏颜色。

GPU 不按 JS 的 `fillRect` 方式画画。JS 只负责把数据交给 GPU 并发出 `drawArrays`。vertex shader 对每个顶点跑一次，写出裁剪空间坐标 `gl_Position`。`gl_Position` 的 `x、y、z` 再除以 `w` 得到 NDC，可见范围在 -1 到 1。fragment shader 对每个被覆盖的像素跑一次，写出颜色。

本周顶点直接放在 NDC 里，例如 `(-0.5,-0.5)`、`(0.5,-0.5)`、`(0,0.5)`，`z = 0`，`w = 1`。这样你先打通管线，第 4 周再接投影。

WebGL2 和很多 WebGL1 教程的 shader 写法不同，本周就用 WebGL2：

- 第一行 `#version 300 es`
- 顶点属性用 `in`，不再用 `attribute`
- 从顶点传到片元的值，顶点 shader 里用 `out`，片元 shader 里用同名 `in`
- 片元颜色写成你自己声明的 `out vec4`，不再写 `gl_FragColor`
- 按 WebGL2 Fundamentals 的步骤，画之前创建并绑定自己的 VAO（`createVertexArray` / `bindVertexArray`），再设置 attribute。规范里存在默认顶点数组（`bindVertexArray(null)` 绑回去），本计划从第一周画三角形起就用自己的 VAO：第 3 周以后顶点格式一多，它负责记住「哪个 buffer 的哪一段送给哪个 attribute」。漏绑时，常见现象是属性串到上一次的状态，而不是稳定地画出你刚上传的那三个点。

canvas 有两套尺寸。CSS 的 `clientWidth` 决定它在页面上多大。`canvas.width` 和 `canvas.height` 决定绘图缓冲有多少像素。本周先把两者设成一样，第 4 周再乘 `devicePixelRatio`。

**练习**

必做。一个 HTML 页面，步骤按这个顺序，缺一步就先不要加功能：

1. `<canvas>`，`getContext('webgl2')`。失败时在页面上写「此浏览器没有 WebGL2」，不要只在控制台打印。
2. 编译下面两段 shader。`compileShader` 之后检查 `COMPILE_STATUS`，失败就把 `getShaderInfoLog` 写到页面上。链接程序后检查 `LINK_STATUS`。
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

**本周算做完，当且仅当：** 本地服务器打开页面能看见三角形；故意写错 shader 时页面上出现编译日志；你能指出 `gl_Position` 和 `outColor` 各在哪一次执行里被写入。

**推荐材料**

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

**自测**

1. 只改 CSS 宽高、不改 `canvas.width`，三角形会怎样？
2. `drawArrays` 的第三个参数为什么是 3？
3. 顶点 shader 里的 `in` 和 fragment shader 里的 `out` 是不是同一种数据？

**6–8 小时。** 只做必做三角形和编译日志。uniform 与矩形跳过。

---

### 第 3 周 · buffer、attribute、uniform 与 GLSL

- 日期：2027-01-05 – 2027-01-11
- 预计：10–12 小时
- 依赖：第 2 周的三角形已经能稳定画出来。

**本周目标。** 分清逐顶点的 attribute 和一次绘制共享的 uniform。用一个 buffer 同时存位置和颜色，看见光栅化阶段对颜色的插值。

**核心概念。**

buffer 是 GPU 上的一块字节。`vertexAttribPointer` 告诉 WebGL：从当前 `ARRAY_BUFFER` 的哪个偏移开始，每隔多少字节，取出几个 float，送给某个 attribute。位置用 2 或 3 个 float，颜色用 3 或 4 个 float。stride 是「从一个顶点跳到下一个顶点」的字节数。两套数据交错存放时，stride 相同，offset 不同。

uniform 在一次 `drawArrays` / `drawElements` 里对所有顶点、所有片元是同一个值。适合变换矩阵、灯光方向、时间、整体亮度。每帧可以改，但不要把「每个顶点都不一样」的数据塞进 uniform。

顶点 shader 的 `out` 到片元 shader 的 `in`，硬件会按片元所在位置做插值。三角形三个顶点分别是红、绿、蓝时，中间的像素是混合色。这是管线的行为，不是你在 JS 里循环出来的。

GLSL 里 `float` 字面量写成 `1.0`。`precision highp float` 放在片元 shader 里，避免有的 GPU 用中等精度把颜色算花。

**练习**

必做。在第 2 周页面上改成：

- 每个顶点 5 个 float：`x, y, r, g, b`。
- 两个 attribute：`a_position` 用 offset 0，`a_color` 用 offset `2 * 4`。stride 都是 `5 * 4`。
- 顶点 shader 把 `a_color` 传给片元，片元直接输出。
- 一个 `uniform float u_brightness`，片元颜色乘上它。页面上放一个 range 输入，范围 0 到 1，拖动时只改 uniform 并重画，不重新 `bufferData`。

加做。用 `requestAnimationFrame` 让 `u_brightness` 随时间在 0.3 和 1 之间 `lerp`。读 [动画](https://webgl2fundamentals.org/webgl/lessons/webgl-animation.html)，注意时间用「相对上一帧的增量」，不要用「帧序号当秒」。

**本周算做完，当且仅当：** 三角形内部能看见颜色渐变；拖动滑块时形状不变、亮度变；你能在代码里指出哪一段是 buffer、哪一个调用设置 attribute、哪一个调用设置 uniform。

**推荐材料**

- [WebGL2 Fundamentals：Shaders and GLSL](https://webgl2fundamentals.org/webgl/lessons/webgl-shaders-and-glsl.html)
- [Attributes](https://webgl2fundamentals.org/webgl/lessons/webgl-attributes.html)
- [Animation](https://webgl2fundamentals.org/webgl/lessons/webgl-animation.html)
- [MDN：给着色器上色](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/Tutorial)（目录页；具体课文以站点当前标题为准）
- Three.js 手册先读概念页：[Prerequisites](https://threejs.org/manual/#prerequisites)、[Uniform Types](https://threejs.org/manual/#uniform-types)

**自测**

1. 亮度存在 buffer 里和存在 uniform 里，拖动滑块时分别要改什么？
2. stride 写成 0、offset 也写成 0，第二个 attribute 会读到什么？
3. 颜色渐变是 vertex shader 算的，还是光栅化插值的？

**6–8 小时。** 必做做到滑块控制亮度。动画加做跳过。

---

### 第 4 周 · 变换、相机、深度（里程碑）

- 日期：2027-01-12 – 2027-01-18
- 预计：12 小时（裁剪版 8）
- 依赖：第 1 周的矩阵顺序，第 3 周的 attribute / uniform。

**本周目标。** 把裁剪空间里的三角形换成「世界里的物体 + 透视相机」。这是第一个里程碑：一个你能转着看的原生 WebGL2 小场景。

**核心概念。**

一个点要经过模型矩阵 `M`、视图矩阵 `V`、投影矩阵 `P`：

`gl_Position = P * V * M * p`

靠近 `p` 的先发生，所以顺序是：模型变换，再进相机空间，再投影。三个矩阵可以在 JS 里乘成一个 `u_matrix` 再上传，也可以分三个 uniform。分三个更方便调试，里程碑用三个。

视图矩阵是相机世界矩阵的逆。相机在 `(0, 0, 5)` 看向原点时，物体应出现在画面中心。投影矩阵负责近大远小，以及哪些东西在近平面和远平面之外被裁掉。改 `aspect` 时必须用 `canvas.clientWidth / canvas.clientHeight`，用反了画面会扁。

深度缓冲记录每个像素目前最近的 `z`。`enable(DEPTH_TEST)` 并且清屏时带上 `DEPTH_BUFFER_BIT`，近处的三角形才会挡住远处的。不打开深度时，后画的永远盖住先画的，和空间位置无关。两个面几乎重合时会闪烁，这是 z-fighting：把它们分开一点，或收紧近远平面的比值。

鼠标拖拽本周只做轨道的简化版：水平拖改绕 Y 的角度，垂直拖改绕 X 的角度，用这两个角度更新相机位置。不要在这一周写完整的轨迹球。

**练习**

必做，里程碑项目「两个物体的观察器」：

- 用 8 个顶点或直接用 36 个顶点画出一个立方体（本周可以先重复顶点，索引放到第 5 周）。再画第二个体，例如平移开的另一个立方体，或三根不同颜色的轴。
- 透视投影。拉远相机时物体变小。
- 拖拽旋转相机。两个物体的遮挡随角度变化，并且符合前后关系。
- `resize`：按 CSS 尺寸乘 `Math.min(devicePixelRatio, 2)` 设置绘图缓冲，调用 `viewport`，更新投影的 `aspect`，再画一帧。把窗口拉成窄条，物体不变形；在高分屏上边缘不发糊。像素比先封顶为 2，原因在文末「常见坑」。

加做。画一个网格地面（若干条线，`LINES`），帮助判断相机有没有翻。

**里程碑验收（完整版）**

- `getContext('webgl2')` 失败时页面有说明。
- 至少两个物体，深度测试打开，互相遮挡正确。
- 改相机距离能看到近大远小。
- 鼠标拖拽能改变观察角度，松手后画面停在该角度。
- 缩放窗口后比例正确，绘图缓冲尺寸考虑了像素比且上限为 2。
- 代码里能指出 `M`、`V`、`P`。
- 页面不引用 Three.js。

**裁剪版验收。** 一个立方体加三根颜色轴即可，其余完整版条款不变。

**本周算做完，当且仅当：** 完整版验收全部通过（6–8 小时周改为裁剪版验收）。

**推荐材料**

- [3D Orthographic](https://webgl2fundamentals.org/webgl/lessons/webgl-3d-orthographic.html)
- [3D Perspective](https://webgl2fundamentals.org/webgl/lessons/webgl-3d-perspective.html)（[中文](https://webgl2fundamentals.org/webgl/lessons/zh_cn/webgl-3d-perspective.html)）
- [3D Cameras](https://webgl2fundamentals.org/webgl/lessons/webgl-3d-camera.html)
- [Resizing the Canvas](https://webgl2fundamentals.org/webgl/lessons/webgl-resizing-the-canvas.html)
- [Visualizing the Camera](https://webgl2fundamentals.org/webgl/lessons/webgl-visualizing-the-camera.html)
- Three.js 手册的数学对照，本周只读不写库：[Matrix Transformations](https://threejs.org/manual/#matrix-transformations)、[Cameras](https://threejs.org/manual/#cameras)

**自测**

1. 物体绕自身转，应改 `M`、`V` 还是 `P`？
2. 窗口变宽后物体被拉扁，先检查哪一个数？
3. 清屏只清了颜色位、没有清深度位，第二帧会出现什么？

**6–8 小时。** 裁剪版验收。网格地面不做。

---

### 第 5 周 · 光照、纹理与索引网格

- 日期：2027-01-19 – 2027-01-25
- 预计：10–12 小时
- 依赖：第 4 周的立方体、相机和深度。

**本周目标。** 在原生 WebGL2 里给物体加上 Lambert 方向光和一张贴图，并用索引把立方体的顶点数据改干净。

**核心概念。**

方向光只有方向、没有位置。单位法线 `n` 与指向光源的单位方向 `l` 点积，再夹到不小于 0，就是漫反射强度。环境项是一个小常数，避免背光面纯黑。本周不做高光，高光留到 Three.js 的材质里用现成模型。

法线是方向，不是点。非均匀缩放后不能把法线直接乘模型矩阵。正确的是乘模型矩阵左上 3×3 的逆转置。里程碑如果只用均匀缩放，可以先乘 3×3，并在注释里写明这个限制。

立方体若要「每个面一种法线」，就不能 8 个顶点共用。三个面交于一角时，法线各不相同，所以光照立方体通常是 24 个顶点（6 面 × 4）。索引 buffer（`ELEMENT_ARRAY_BUFFER`）让两个三角形共用一条边的顶点，`drawElements` 用 `UNSIGNED_SHORT` 索引。

纹理是一张采样图。图片原点在左上，WebGL 纹理原点在左下，所以常设置 `UNPACK_FLIP_Y_WEBGL`。纹理要等图片 `onload` 之后再上传。绑定纹理单元、`uniform` 里传入单元编号，这两步缺一就会采样成黑或未定义。贴图练习用你自己画的一张小图或一张本地 PNG，放在服务器能访问的路径。

**练习**

必做。

- 立方体改为 24 顶点 + 索引。每个面一种法线。旋转时亮暗随法线变化，而不是整块一起变色。
- 一盏方向光，参数用 uniform：方向、颜色、环境强度。
- 至少一个面，或整个立方体，采样一张 2D 纹理。颜色乘以光照。
- 保留第 4 周的相机拖拽和 resize。

加做。读点光源一课，把方向光换成一个绕立方体转的点光源。衰减用一个简单的距离公式即可，不必做成物理单位。

**本周算做完，当且仅当：** 旋转时背光面和朝光面亮度不同；贴图能看清，不是纯黑（6–8 小时周把贴图视为加做，这一条改为「每个面有稳定的明暗」）；索引画出来的三角形数量正确（立方体 12 个三角形）；页面仍不使用 Three.js。

**推荐材料**

- [Directional Lighting](https://webgl2fundamentals.org/webgl/lessons/webgl-3d-lighting-directional.html)
- [Point Lighting](https://webgl2fundamentals.org/webgl/lessons/webgl-3d-lighting-point.html)
- [Textures](https://webgl2fundamentals.org/webgl/lessons/webgl-3d-textures.html)
- [Indexed Vertices](https://webgl2fundamentals.org/webgl/lessons/webgl-indexed-vertices.html)
- [LearnOpenGL：Basic Lighting](https://learnopengl.com/Lighting/Basic-Lighting)（概念；API 仍是桌面 OpenGL）
- [MDN：Lighting in WebGL](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/Tutorial/Lighting_in_WebGL)
- [MDN：Using textures in WebGL](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/Tutorial/Using_textures_in_WebGL)

**自测**

1. 8 个顶点的立方体为什么做不好逐面法线？
2. `n·l` 为负时，本周的 Lambert 公式输出什么？
3. 图片加载完成前就 `drawElements`，贴图会是什么情况？

**6–8 小时。** 方向光 + 一种颜色即可，贴图改为加做。索引和 24 顶点保留，这是后面看 glTF 网格的基础。

---

### 第 6 周 · 用 Three.js 重做同一场景

- 日期：2027-01-26 – 2027-02-01
- 预计：10–12 小时
- 依赖：第 5 周的场景你能讲清。没有这个对照，Three.js 的 API 会变成一串需要背的名字。

**本周目标。** 用 Three.js 的场景图重做第 5 周的构图：两个立方体或一个立方体加轴、一盏方向光、一张贴图、拖拽观察、resize。写一页对照，把库的对象映射回 WebGL 概念。

**核心概念。**

Three.js 仍在调用 WebGL。`WebGLRenderer` 帮你编译 shader、上传 buffer、设置 uniform。`BufferGeometry` 的 attribute 就是你第 3 周手写的那些数组。`Mesh` 把几何和材质绑在一起。`MeshStandardMaterial` 或 `MeshPhongMaterial` 会生成包含光照的 shader，你不再自己写 `n·l`，但法线和灯光方向的意义没有变。

场景图用 `Object3D` 的父子关系代替你手写的矩阵乘法。子对象的 `matrix` 是相对父对象的，`matrixWorld` 才是世界矩阵，关系是父世界矩阵乘子局部矩阵。这和「靠近向量的先发生」是同一件事：先做局部变换，再做父变换。

相机的 `matrixWorldInverse` 就是视图矩阵。`PerspectiveCamera.updateProjectionMatrix()` 在你改 `aspect`、`fov`、近远平面之后必须调用。

渲染循环：`requestAnimationFrame` 里 `renderer.render(scene, camera)`。控件如果开了阻尼，需要每帧 `controls.update()`。

**练习**

必做。

- 按官方创建场景的步骤搭页面。立方体用 `BoxGeometry`，地面或第二个体用另一个 mesh。方向光用 `DirectionalLight`，再加很弱的环境光，避免背光纯黑。
- 贴图用 `TextureLoader` 加载你第 5 周那张图。
- 观察方式本周可以先用手动改 `camera.position` 并 `lookAt` 原点。轨道控件放到第 8 周，避免一次学完所有附加模块。
- resize：`renderer.setPixelRatio(Math.min(devicePixelRatio, 2))`，`setSize`，更新 `camera.aspect` 和投影矩阵。读官方 [Responsive Design](https://threejs.org/manual/#responsive)。
- 写对照笔记，每行一句，至少覆盖：geometry attribute、材质里的颜色/贴图、灯光、`matrixWorld`、`render` 一次对应的绘制。说明哪几件事第 5 周是你自己做的，现在由渲染器做了。

加做。用 `ShaderMaterial` 把第 5 周的 Lambert shader 原样搬进来，uniform 用 Three.js 传入模型矩阵和法线矩阵。只作为对照，不替换必做的标准材质场景。官方 [Uniform Types](https://threejs.org/manual/#uniform-types) 和 API 页 [ShaderMaterial](https://threejs.org/docs/pages/ShaderMaterial.html)。

**本周算做完，当且仅当：** Three.js 场景与第 5 周的构图目测是同一类画面（两个物体、有光照、能转着看、缩放不变形）；对照笔记写完；你能在控制台打印一个 mesh 的 `matrixWorld` 并指出它相当于第 4 周的 `M`（世界矩阵）。

**推荐材料**

- [Creating a Scene](https://threejs.org/manual/#creating-a-scene)
- [Fundamentals](https://threejs.org/manual/#fundamentals)
- [Scenegraph](https://threejs.org/manual/#scenegraph)
- [Primitives](https://threejs.org/manual/#primitives)
- [Materials](https://threejs.org/manual/#materials)
- [Lights](https://threejs.org/manual/#lights)
- [Textures](https://threejs.org/manual/#textures)
- [Cameras](https://threejs.org/manual/#cameras)
- [Responsive Design](https://threejs.org/manual/#responsive)
- API：[Scene](https://threejs.org/docs/pages/Scene.html)、[PerspectiveCamera](https://threejs.org/docs/pages/PerspectiveCamera.html)、[WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html)、[DirectionalLight](https://threejs.org/docs/pages/DirectionalLight.html)、[MeshStandardMaterial](https://threejs.org/docs/pages/MeshStandardMaterial.html)、[Texture](https://threejs.org/docs/pages/Texture.html)
- 原生场景图对照（读概念即可）：[WebGL2 Scene Graph](https://webgl2fundamentals.org/webgl/lessons/webgl-scene-graph.html)

**自测**

1. 把立方体 mesh 设为另一个 `Object3D` 的子节点，再旋转父节点，立方体为什么会跟着转？
2. 改了 `camera.aspect` 却忘了 `updateProjectionMatrix`，画面会怎样？
3. `renderer.render` 之后，几何数据还在不在 JS 的 `Float32Array` 里？GPU 上又有什么？

**6–8 小时。** 必做场景 + 五行以上的对照笔记。`ShaderMaterial` 跳过。

---

### 第 7 周 · 材质、阴影与 glTF

- 日期：2027-02-02 – 2027-02-08（若遇春节休息，规则见文首）
- 预计：10–12 小时
- 依赖：第 6 周的场景能 resize，光照看得见。

**本周目标。** 换成会反射环境的标准材质，打开阴影贴图，并用 `GLTFLoader` 加载一个现成模型。用包围盒看模型到底有多大，再决定缩放和相机，而不是凭感觉改数字。

**核心概念。**

`MeshStandardMaterial` 用金属度和粗糙度描述表面。金属度高时，漫反射减弱、高光带环境的颜色；粗糙度高时高光散开。贴图要分颜色空间：反照率（base color）在 sRGB，金属度/粗糙度这类数据在线性空间。设置以你安装版本的官方 [Color Management](https://threejs.org/manual/#color-management) 为准，不要从旧文章复制 `outputEncoding` 之类已经改名的字段。

阴影贴图是从灯光位置再渲染一次深度。方向光要 `castShadow = true`，投射物 `castShadow`，接收物 `receiveShadow`，渲染器打开 `shadowMap`。还要看灯光阴影相机的左右上下近远是否包住物体。范围太大则阴影糊，范围没包住则阴影被切断。

glTF 是运行时加载的格式，单位是米，右手系 Y-up。一个「1」在建模软件里如果实际是 1 毫米，进场景会小到看不见；如果是 1 厘米却按米建，又会挡住相机。加载后用包围盒测尺寸，再设置相机的 near、far 和位置。近平面太大时，凑近模型会被裁掉；远平面与近平面相差过大时，深度精度变差。

加载必须走 `http://` 或 `https://` 的静态服务器。失败时在页面上显示错误，不要只在网络面板里留一条红色。

**练习**

必做。

- 从 [Khronos glTF-Sample-Assets 的 Models 目录](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models) 选一个小模型下载到本地再加载。选文件时看体积。仓库里的 Duck 一类模型适合练加载，DamagedHelmet 一类适合看 PBR；以你克隆下来的目录为准。
- `GLTFLoader` 加载。加载过程中页面有「加载中」，失败有可见提示。
- 用包围盒（API 文档首页搜索 `Box3`，使用 `setFromObject`）打印尺寸。若最大边不在大约 0.5 到 5 之间，整体缩放，使它落在这个范围，方便和第 6 周的相机共存。
- 地面接收阴影，模型投射阴影。阴影贴图先用 1024。
- 保留 resize 和像素比上限。

加做。同一页面再放一个 `MeshStandardMaterial` 的球体，金属度 1、粗糙度 0.2，用来对比模型表面。读 [Material Table](https://threejs.org/manual/#material-table)，能说出 Standard 和 Phong 的使用场合差异即可。

**本周算做完，当且仅当：** 刷新后模型出现且尺寸是你量过的；地面上能看见阴影；断网或路径写错时页面有错误提示；控制台没有持续刷屏的纹理错误。

**推荐材料**

- [Loading 3D Models](https://threejs.org/manual/#loading-3d-models)
- [Load a .GLTF file](https://threejs.org/manual/#load-gltf)
- [Shadows](https://threejs.org/manual/#shadows)
- [Color Management](https://threejs.org/manual/#color-management)
- [Textures](https://threejs.org/manual/#textures)
- API：[GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html)
- 示例：[webgl_loader_gltf](https://threejs.org/examples/#webgl_loader_gltf)、[webgl_shadowmap](https://threejs.org/examples/#webgl_shadowmap)
- 格式说明从 [Khronos glTF](https://www.khronos.org/gltf/) 进入；仓库：[KhronosGroup/glTF](https://github.com/KhronosGroup/glTF)
- 原生加载网格的对照阅读：[Load an .OBJ file](https://webgl2fundamentals.org/webgl/lessons/webgl-load-obj.html)（知道「文件解析和上传 buffer 是两步」即可，不必做完 OBJ）

**自测**

1. 阴影三个开关（灯、物体投射、物体接收）少一个，分别会看不到什么？
2. 模型加载进来只有一个小点，先打印哪个数？
3. base color 贴图按数据纹理去解释，画面通常会偏亮还是偏暗？以官方颜色管理页的规则核对你的判断。

**6–8 小时。** 加载、包围盒、一盏阴影方向光。球体对比跳过。

---

### 第 8 周 · 轨道控制、拾取与交互（里程碑）

- 日期：2027-02-09 – 2027-02-15
- 预计：12 小时（裁剪版 8）
- 依赖：第 7 周的模型能稳定加载并量过尺寸。

**本周目标。** 做出一个模型查看器：轨道控制、点击选中、选中有反馈、阴影和自适应还在。这是第二个里程碑。

**核心概念。**

`OrbitControls` 把鼠标拖拽变成相机围绕目标点的旋转、平移和缩放。它改的是相机，不是模型矩阵。开 `enableDamping` 后要每帧 `update`，否则松手就停住，看起来像「阻尼没生效」。控件在页面卸载时要 `dispose`，否则监听还在。

`Raycaster` 从相机通过鼠标位置发出一条射线，与场景里的三角形求交。鼠标坐标要换成 NDC：x、y 都在 -1 到 1，并且 y 向上。DOM 的 y 向下，所以要反号。交点结果按距离排序，`intersects[0]` 是最近的。点在空白处时数组为空，这时要清除选中，而不是沿用上一次的物体。

glTF 往往是一组嵌套 mesh。点击到的 `object` 可能是子网格。反馈可以画在这个子网格上；若你想选中整件产品，沿着 `parent` 走到你加载时的根节点。

高亮用材质的 `emissive` 做一个可见变化即可。换材质时保存原材质引用，取消选中时设回去，避免越点越亮。

**练习**

必做，里程碑「模型查看器」：

- 第 7 周的加载、包围盒、阴影、resize 保留。
- `OrbitControls` 以模型中心为 `target`（用包围盒中心，不要总是世界原点，除非模型确实在原点）。
- 点击：命中时高亮并在 HTML 里显示网格名字；点空白时取消高亮并清空文字。
- HTML 叠在 canvas 上，用普通 DOM，不要把文字画进纹理。

加做。增加一个「重置相机」按钮，回到加载完成时记录的相机位置和 `target`。

**里程碑验收（完整版）**

- 加载中有提示，失败有提示。
- 轨道控制可以旋转、缩放、平移。你试过阻尼开和关，知道开了就要每帧 `update`。
- 射线能点中模型，有可见反馈和文字；点空白会取消。
- 阴影仍在，地面能接到。
- resize 和像素比上限仍在。
- 尺寸来自包围盒，缩放是根据测量值写的。
- 控制台没有持续的资源报错。

**裁剪版验收。** 可以只旋转和缩放，平移关掉。高亮反馈保留，HTML 文字可以只显示「已选中 / 未选中」，不显示网格名。

**本周算做完，当且仅当：** 完整版验收通过（时间不够，或第 7 周因春节停更、本周先补了加载时，用裁剪版，并在缓冲周补完整版）。

**推荐材料**

- 手册：[Picking Objects with the mouse](https://threejs.org/manual/#picking)
- API：[Raycaster](https://threejs.org/docs/pages/Raycaster.html)、[OrbitControls](https://threejs.org/docs/pages/OrbitControls.html)
- 示例：[misc_controls_orbit](https://threejs.org/examples/#misc_controls_orbit)、[webgl_geometry_terrain_raycast](https://threejs.org/examples/#webgl_geometry_terrain_raycast)
- 原生拾取原理（阅读）：[WebGL Picking](https://webgl2fundamentals.org/webgl/lessons/webgl-picking.html)

**自测**

1. 点击位置总是偏一截，先检查 NDC 的 y 有没有反号，再检查用的是不是 canvas 的矩形而不是整页坐标。
2. 阻尼打开但只在 `pointerup` 时 `render` 一次，松手后为什么不再滑动？
3. 点到子网格时，`object.name` 为空很常见。你打算显示谁的名字？

**6–8 小时。** 裁剪版验收。重置按钮不做。

---

### 第 9 周 · 动画与后期

- 日期：2027-02-16 – 2027-02-22
- 预计：10–12 小时
- 依赖：第 6 周的渲染循环。若第 7 周因春节未做完，本周先收尾第 7 周必做，再做查看器；动画只保留「用代码转一个物体」。拾取放到本周之后、第 11 周之前补完。

**本周目标。** 让场景随时间变化，并知道后期处理是额外的一次或多次绘制。分清「改矩阵的动画」和「glTF 里播骨骼/关键帧」。

**核心概念。**

动画时钟用 `THREE.Clock` 或 `performance.now()` 取增量 `delta`，不要假设每帧都是 1/60 秒。标签页切到后台时 `requestAnimationFrame` 会降频或暂停，用增量才不会回来时跳一大段，或相反地用墙钟差值跳一大段。需要暂停时看 `document.hidden`，隐藏时不要白画。

自己写的运动：改 `position`、`rotation` 或四元数。Three.js 在 `matrixAutoUpdate` 为真时会在渲染前组合矩阵。不要每帧既改 `position` 又手写 `matrix`，两套会打架。

glTF 若带动画，`gltf.animations` 里是 `AnimationClip`。`AnimationMixer` 绑在模型根上，每帧 `mixer.update(delta)`。没有动画片段的模型不要硬播，改为给它写一个缓慢自转。

后期处理把场景先画进一张目标纹理，再画一个全屏三角形跑屏幕空间 shader。泛光、FXAA 都是这个结构。它至少多一次全屏绘制，分辨率越高越贵。本周只加一种效果，并做一个开关，以便和第 10 周的预算对照。

**练习**

必做。

- 模型或第 6 周的立方体绕 Y 轴匀速自转，速度用「弧度/秒」写在常量里，乘 `delta`。
- 若所选 glTF 自带动画，再用 `AnimationMixer` 播放一个片段，并提供播放/暂停。没有片段就算自转完成了这一条，在笔记里写明「该文件没有 clip」。
- 读官方后期一页，在场景上加一种效果（官方示例里的 FXAA 或泛光都可以）。做一个复选框能关掉它，关掉后画面回到直接 `renderer.render`。

加做。用 `AnimationClip` 和关键帧在代码里做一个 2 秒的位移动画，不用外部文件。API 页 [AnimationMixer](https://threejs.org/docs/pages/AnimationMixer.html)。

**本周算做完，当且仅当：** 物体运动速度不随帧率变快变慢（可以把显示器刷新或后台切回作为粗测）；后期效果能开关，并且你能说出开着后期时至少多画了一次全屏。6–8 小时周改为：自转按秒计算，后期只要求跑通官方示例并在笔记里写它多画了什么。

**推荐材料**

- [Animation System](https://threejs.org/manual/#animation-system)
- [How to use Post Processing](https://threejs.org/manual/#how-to-use-post-processing)
- [Post Processing](https://threejs.org/manual/#post-processing)
- API：[Clock](https://threejs.org/docs/pages/Clock.html)、[AnimationMixer](https://threejs.org/docs/pages/AnimationMixer.html)
- 示例：[webgl_animation_keyframes](https://threejs.org/examples/#webgl_animation_keyframes)、[webgl_postprocessing_unreal_bloom](https://threejs.org/examples/#webgl_postprocessing_unreal_bloom)
- 原生动画循环：[WebGL Animation](https://webgl2fundamentals.org/webgl/lessons/webgl-animation.html)

**自测**

1. 把 `delta` 写成常数 `0.016`，在掉帧时动画会变快还是变慢？
2. 后期泛光为什么对「整张画面」起作用，而不是某一个 mesh 的材质？
3. `matrixAutoUpdate = false` 之后只改 `position`，画面为什么不动？

**6–8 小时。** 只做按秒自转。`AnimationMixer` 和后期改为阅读：跑通官方 example，在笔记里写它多画了什么。第 11 周不依赖你自己实现后期。

---

### 第 10 周 · 实例化、粒子与性能

- 日期：2027-02-23 – 2027-03-01
- 预计：10–12 小时
- 依赖：第 6 周的渲染器，第 9 周的 `delta` 循环。

**本周目标。** 能测量 draw call，能把大量重复物体收成一次绘制，能在拆掉场景时把 GPU 资源还回去。

**核心概念。**

一次 `drawElements` / `drawArrays` 是一个 draw call。每个 `Mesh` 通常至少一次。CPU 要为每次绘制切换程序、uniform 和顶点状态，所以 1000 个几乎相同的盒子会卡在调用次数上，而不一定卡在三角形数量上。

`InstancedMesh` 共用一份几何和材质，每个实例一份矩阵（还可以有一份颜色）。1 个实例化网格画 1000 个盒子，draw call 接近 1，而不是 1000。实例之间几何必须相同。不同的 glTF 部件不能靠实例化合成一个，除非它们本来就共用网格。

合并几何体（把多个静态网格合成一个 `BufferGeometry`）也能降 draw call，但合并后不能再单独移动其中一块。静态装饰用合并或实例化；会被拾取、会单独动的物体保持独立 mesh。第 8 周的射线可以对 `InstancedMesh` 返回 `instanceId`，本周知道这件事即可。

粒子本周用 `Points` 或少量实例化面片做一小组点，例如 500 个缓慢上升的点。粒子的贵在填充率：点很大、很多、还开透明和后期时，会比三角形数量看起来更慢。

`renderer.info.render.calls`、`triangles`，以及 `renderer.info.memory.geometries` 是你的仪表。数字在 `render` 之后读。

离开页面或换模型时：`cancelAnimationFrame`，`controls.dispose()`，对几何、材质、纹理调用 `dispose()`。材质上的 `map`、`normalMap` 等要逐个 dispose。从场景 `remove` 只是从场景图拿掉，GPU 缓冲还在。官方两页都要读：[How to dispose of Objects](https://threejs.org/manual/#how-to-dispose-of-objects) 和 [Freeing Resources](https://threejs.org/manual/#cleanup)。

像素比从 1 提到 2，片元数量约 4 倍；提到 3 约 9 倍。阴影贴图每帧从灯光再画一套深度。先降这两样，再考虑合并网格。

**练习**

必做。

- 单独开一个对比页：只有相机和这批盒子，不要地面，不要阴影。阴影会为每个投射物再画一次，两次数字会一起变大，差别仍在，但不好读。
- 先用循环创建 200 个 `Mesh`（相同 `BoxGeometry` 可以共用几何体，但每个是单独 mesh）。渲染后记下 `calls`。
- 改成一个 `InstancedMesh`，数量仍是 200，再记 `calls`。两次数字写在页面上。没有阴影时，实例化这一侧应接近 1，而不是 200。
- 加一个按钮「销毁」：停掉 rAF，dispose 几何、材质、实例化网格，再记 `memory.geometries`。重复进入和销毁三次，几何体数量回到你预期的基数，而不是每次 +1。
- 像素比仍封顶为 2。在注释里写你的预算：例如「笔记本上旋转时以 60fps 为目标；做不到就先把阴影贴图降到 512，再把像素比降到 1」。

加做。用 `Points` 做 500 个粒子，位置每帧加一个速度。读 [webgl_points_dynamic](https://threejs.org/examples/#webgl_points_dynamic) 和 [webgl_instancing_performance](https://threejs.org/examples/#webgl_instancing_performance)。原生对照读 [Instanced Drawing](https://webgl2fundamentals.org/webgl/lessons/webgl-instanced-drawing.html)。

**本周算做完，当且仅当：** 页面上能看到 200 个 mesh 与 1 个 `InstancedMesh` 的 calls 对比，后者明显更小；销毁三次后几何体计数不爬升；预算那一行注释存在。

**推荐材料**

- [Optimizing Lots of Objects](https://threejs.org/manual/#optimize-lots-of-objects)
- [Optimizing Lots of Objects Animated](https://threejs.org/manual/#optimize-lots-of-objects-animated)
- [Rendering On Demand](https://threejs.org/manual/#rendering-on-demand)
- [How to dispose of Objects](https://threejs.org/manual/#how-to-dispose-of-objects)
- [Freeing Resources](https://threejs.org/manual/#cleanup)
- API：[InstancedMesh](https://threejs.org/docs/pages/InstancedMesh.html)、[BufferGeometry](https://threejs.org/docs/pages/BufferGeometry.html)、[WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html)
- 示例：[webgl_instancing_performance](https://threejs.org/examples/#webgl_instancing_performance)、[webgl_performance](https://threejs.org/examples/#webgl_performance)、[webgl_points_dynamic](https://threejs.org/examples/#webgl_points_dynamic)
- [MDN：WebGL best practices](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices)
- [WebGL Anti-patterns](https://webgl2fundamentals.org/webgl/lessons/webgl-anti-patterns.html)

**自测**

1. 200 个 mesh 共用一个 `BoxGeometry`，几何体计数是 1 还是 200？draw call 呢？
2. 只 `scene.remove(mesh)` 不 `dispose`，`memory.geometries` 会怎样？
3. 什么情况下合并几何体比实例化更合适？什么情况下相反？

**6–8 小时。** 只做实例化对比和销毁。粒子跳过。后期若第 9 周没做，保持关闭。

---

### 第 11 周 · 完整小应用（里程碑）

- 日期：2027-03-02 – 2027-03-08
- 预计：12 小时（裁剪版 8）
- 依赖：第 7 周的加载与阴影、第 8 周的控制与拾取、第 10 周的测量和 dispose。动画用第 9 周的自转即可。

**本周目标。** 交付一个别人打开链接就能看的静态页面。默认题目是产品展示：一张地面上的一件产品，能转着看，能点选，有说明，有加载状态，窄屏还能用。

**核心概念。**

应用和演示的差别在于状态完整。加载中、加载失败、未选中、已选中，这四种都要有界面，而不是只把成功路径做完。相机重置、窗口尺寸、像素比属于功能，不是收尾时再想的抛光。

性能预算写在代码注释和页面的「关于」里，并用真实数字核对一次。预算示例（按你的模型改，不要假装测过）：

- 像素比 ≤ 2
- 只一盏方向光开阴影，贴图 1024，阴影相机范围包住产品和地面
- 加载完成后看 `renderer.info`。draw call 以模型自身的网格数为底，不为装饰再每个物体加一个 mesh；若要多个重复摆件，用第 10 周的 `InstancedMesh`
- 三角形若超过约 50 万，换更小的示例模型
- 在你自己的电脑上旋转，帧时间尽量靠近 16ms。超了就先降像素比和阴影分辨率，把改动写进预算

`LoadingManager` 用来驱动进度条文案。换模型或离开页面时走第 10 周的销毁流程。

自适应：canvas 铺满容器；说明面板在宽屏放在侧面，在大约 390px 宽时改到下方或收成一行，不挡住整个模型。用浏览器设备模拟看一次即可。

**练习**

必做，应用「一件产品」：

- 地面、一盏主光、阴影、一个 glTF 产品。产品用第 7 周那件或另选一件小的。
- HTML：名称、两句说明、重置相机、加载状态、失败状态。
- 点击产品：面板改为选中状态并高亮。点击空白：回到未选中。
- 可选的缓慢自转，用按钮关掉，避免和轨道控制抢相机。
- resize、像素比上限、dispose、预算注释、一次真实的 `calls` 和 `triangles` 记录。
- 一个 `README`：如何安装依赖、如何启动静态服务器、已知限制（例如没有后期、模型来自 Khronos 示例）。

加做。三个热点按钮，按下后 `controls.target` 和相机位置在约 0.6 秒内 `lerp` 到预设机位。这是第 1 周插值的直接用途。

**里程碑验收（完整版）**

- 按 README 能在新开的终端里跑起来，不改源码。
- 加载中、成功、失败三种状态都看得到。失败可以用故意写错路径测一次，测完改回。
- 交互有目的：看说明或选中产品。重置相机有效。
- 桌面宽度和约 390px 宽度下，模型都看得见，文字可点到。
- 像素比有上限。阴影在。
- 预算写明了，并且旁边有你机器上读到的 calls 与 triangles。
- 销毁路径存在：停 rAF、dispose 控件和 GPU 资源。可以用「重新加载模型」按钮自测，连续三次后 `memory.geometries` 不爬升。

**裁剪版验收。** 一件产品、加载/失败、轨道控制、点击高亮、resize、预算注释和一次测量。重置相机和窄屏布局二选一，另一个记在 README 的已知限制里。后期和粒子不进这个应用。

**本周算做完，当且仅当：** 完整版验收通过；6–8 小时周改为裁剪版通过，并且 README 写了没做的部分。

**推荐材料**

- [Loading 3D Models](https://threejs.org/manual/#loading-3d-models)、[Responsive Design](https://threejs.org/manual/#responsive)
- API：[LoadingManager](https://threejs.org/docs/pages/LoadingManager.html)、[Raycaster](https://threejs.org/docs/pages/Raycaster.html)、[OrbitControls](https://threejs.org/docs/pages/OrbitControls.html)、[WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html)
- 若要对照「多个物体怎么组织」：[Scenegraph](https://threejs.org/manual/#scenegraph)

**自测**

1. 写错模型路径时，用户能看见什么？只有控制台报错算不算通过？
2. 窄屏下面板盖住模型时，你是缩小 canvas，还是把面板移走？
3. 你的预算里，哪一项是你测过的，哪一项是你定的上限？

**6–8 小时。** 裁剪版验收。热点机位不做。

---

### 第 12 周 · 复盘、作品整理与选修

- 日期：2027-03-09 – 2027-03-15
- 预计：8–10 小时（裁剪版 4–6）
- 依赖：第 11 周的应用能按 README 跑起来。缓冲周 2027-03-16 – 03-22 不排新内容。

**本周目标。** 用第 1 节的三条完成标准给自己打分，补上最弱的一条，把作品整理成可以给别人看的状态。选修只挑选，不在本周做完。

**核心概念。**

复盘看的是「能不能脱离教程改一处」。挑一个小改动现场做：换一个 glTF、改灯光颜色、把像素比从 2 改成 1 并说明帧时间和画面的差别。做不动的那一块，就是缓冲周要补的，而不是再找一个新主题。

作品整理包括：README、一张页面在桌面宽度下的截图或一段短操作说明、已知限制、依赖的 Three.js 版本号。版本号以 `package.json` 或 import 的构建为准，写在 README 里，方便以后对文档。

**练习**

必做。

- 按「目标与完成标准」三条各做一次限时检查。每条用几句话记下：通过 / 没通过、卡在哪。
- 没通过的那条，在本周剩余时间里只补这一条。两条都没过：先补原生 WebGL（第 4 周验收），再补加载（第 7–8 周裁剪版）。
- README 补上版本号、运行步骤、预算和已知限制。删掉调试用的死代码和写错路径的测试。
- 把 12 周的练习按周留在文件夹里。第 11 周应用是对外的那个，前面的周次是作业，不要混成一个无法运行的大文件。

加做（仍然属于整理，不算选修）。给第 4 周的原生场景写 15 行说明：attribute、uniform、三矩阵、深度、resize 各在哪。

**选修（本周只读介绍，不要求做出作品）。** 默认每周 10–12 小时的人，若三条标准已通过且还有时间，可以从下面选一个方向读「入门那一页」并跑一个官方示例。6–8 小时方案到此停止。

- Shader 深入。从 [The Book of Shaders](https://thebookofshaders.com/?lan=ch) 的目录按顺序看，练片元着色的函数图形。Three.js 侧用 `ShaderMaterial`，手册 [Debugging GLSL](https://threejs.org/manual/#debugging-glsl)、[Using Shadertoy shaders](https://threejs.org/manual/#shadertoy)。这是画面方向，不是引擎方向。
- React Three Fiber。文档首页 [r3f.docs.pmnd.rs](https://r3f.docs.pmnd.rs/)，仓库 [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber)。前提是你会 React。它管理的仍是 Three.js 场景图，第 6–8 周的概念直接用得上。
- 物理。先读 Three.js 手册 [Physics](https://threejs.org/manual/#physics)。之后若要自己接库，看 [Rapier](https://rapier.rs/) 或 [cannon-es](https://github.com/pmndrs/cannon-es)。物理是选修，因为它会把时间花在求解器和碰撞形状上，而不是渲染。
- 再往后才看 WebGPU。手册有 [WebGPURenderer](https://threejs.org/manual/#webgpurenderer)。12 周的主线是 WebGL2。WebGPU 的绑定模型和 shader 语言都不同，不要在缓冲周改换主线。

**本周算做完，当且仅当：** 三条标准都有书面结果；至少两条通过，未通过的那条有具体补习位置（第几周的哪条验收）；第 11 周 README 含版本号和运行步骤。三条都通过时，这条自然满足。

**推荐材料**

- 回头查缺时只用前面各周已经列过的官方页。
- 手册 [Useful Links](https://threejs.org/manual/#useful-links) 和 [FAQ](https://threejs.org/manual/#faq)
- [WebGL2 What's New](https://webgl2fundamentals.org/webgl/lessons/webgl2-whats-new.html)，用来核对你有没有把 WebGL1 写法混进来

**自测**

1. 不看第 4 周代码，你能否写出 `gl_Position` 的矩阵顺序？
2. 你的应用里，draw call 的最大头是模型本身，还是你加的装饰？
3. 选修三个方向里，哪一个和你接下来要做的页面有关？其余两个明确写成「以后」。

**6–8 小时。** 只做打分、补最弱的一条、整理 README。选修不看。

---

## 4. 里程碑验收汇总

细节与裁剪版写在对应周里。这里只保留你演示给自己看的顺序。

**第 4 周，原生小场景（2027-01-18 前）。** 两个物体，透视，深度正确，拖拽观察，resize 与像素比，三矩阵能指认，没有 Three.js。裁剪版可以只留一个立方体和三根轴。

**第 8 周，模型查看器（2027-02-15 前；若第 7 周因春节休息，可移到第 9 周初或缓冲周，但必须在第 11 周之前）。** glTF 加载的成功与失败、包围盒、阴影、轨道控制、射线选中与取消、resize。裁剪版可以关掉平移，文字只显示选中状态。

**第 11 周，产品展示应用（2027-03-08 前）。** README 可运行、四种交互状态里至少覆盖加载中/成功/失败/选中、窄屏能用、预算有实测数字、销毁路径不泄漏几何体。裁剪版允许在「重置相机」和「窄屏布局」里缺一个，并写进已知限制。

缓冲周只补上面三条里没勾上的，不开始选修作品。

---

## 5. 每周练习的完成定义

「做完」指必做练习达到该周「算做完，当且仅当」的全部条件，并且自测能讲出来。加做不影响进入下一周。

| 周 | 做完的判定 |
| --- | --- |
| 1 | 向量断言通过；两种矩阵顺序的结果符合手算；能说出靠近向量的变换先发生 |
| 2 | 看得见三角形；shader 写错时页面上有日志；能指出顶点阶段和片元阶段各写什么 |
| 3 | 颜色在三角形内部渐变；滑块只改 uniform；能指认 buffer、attribute、uniform |
| 4 | 里程碑完整版或裁剪版验收通过 |
| 5 | 逐面明暗、索引正确；贴图可见（6–8 小时周允许先不做贴图） |
| 6 | Three.js 场景与原生场景同类；对照笔记写完 |
| 7 | 量过包围盒；阴影可见；加载失败有提示 |
| 8 | 里程碑完整版或裁剪版验收通过 |
| 9 | 按秒运动；后期可关（6–8 小时周改为只做自转，后期只跑官方示例） |
| 10 | 实例化让 calls 下降；销毁三次几何计数不爬升；写了预算 |
| 11 | 里程碑完整版或裁剪版验收通过 |
| 12 | 三条总标准有书面结果；README 含版本号和运行步骤 |

---

## 6. 常见坑

### 坐标系

几套坐标会叠在同一个 `x, y` 上。

- 页面：原点在左上，Y 向下，单位是 CSS 像素。
- WebGL 绘图缓冲：`viewport` 的原点在左下，Y 向上，单位是像素。
- 模型和世界：本计划用右手系 Y-up，与 glTF、Three.js 一致。+Z 指向你。
- 相机：默认放在 +Z，朝原点看，视线是 -Z。
- NDC：`x`、`y`、`z` 的可见范围都在 -1 到 1。`Raycaster` 用的鼠标 NDC 也是 Y 向上，要把 DOM 的 Y 反号。

症状是模型躺倒、上下颠倒、点击偏一截。处理顺序：先画三根轴（+X 红、+Y 绿、+Z 蓝），再动相机或导入模型。模型躺倒时，回到导出软件检查 up 轴，并在加载后整体旋转一次，把这个旋转写在注释里。不要在 shader 里临时对调 `y` 和 `z`，否则光照和射线会一起错。

### 矩阵乘法顺序

列向量、矩阵在左、靠近向量的先发生。先旋转再平移是 `T * R * p`。gl-matrix 的 `mat4.multiply(out, a, b)` 计算 `a * b`。Three.js 的 `multiplyMatrices` 同样是左乘在前。场景图里是 `matrixWorld = parent.matrixWorld * matrix`。

手写 `Float32Array` 时记住列主序：下标 0–3 是第一列。不确定时用库的 `translate` / `rotate` / `compose`，只打印变换一个已知点的结果，对照第 1 周的 `(1,0,0)`。

常见症状：物体绕世界原点转，而你以为它在绕自己转。绕自己转是先旋转再放到世界位置，也就是 `T * R`。绕世界原点转是 `R * T`。

### 像素比

`canvas.style.width` 是布局尺寸，`canvas.width` 是缓冲尺寸。只改样式，缓冲还是默认的 300×150，画面又糊又变形。

`devicePixelRatio` 在高分屏上可能是 2、3 甚至更高。缓冲面积按比例的平方增长，片元 shader、后期和阴影都会变贵。本计划一律 `Math.min(devicePixelRatio, 2)`，需要帧率时降到 1，并写进第 11 周的预算。

Three.js 用 `setPixelRatio` 再 `setSize`。`setSize` 默认会改 CSS 尺寸，若你的 canvas 由样式铺满父元素，注意第二个参数，避免和 CSS 互相覆盖。以你版本的 [WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html) 页为准。

### resize

每一次尺寸变化都要同时做三件事：改缓冲宽高、改 `viewport`（Three.js 的 `setSize` 会处理这两件）、用新的宽高比更新投影矩阵。漏掉投影，物体被拉扁；漏掉缓冲，物体变糊。

监听 `window` 的 `resize`，也注意侧栏折叠这类不改变窗口、只改变 canvas 父元素的情况。可以用 `ResizeObserver` 观察 canvas 的父节点。不要在每一帧无条件 `setSize`，那会反复分配缓冲。

### 内存泄漏

从场景图移除物体，不会释放 GPU 上的几何、材质和纹理。来回切换模型时看 `renderer.info.memory.geometries`。它只升不降，就是还没 dispose。

离开页面时的清单：

- `cancelAnimationFrame` 保存下来的 id
- `OrbitControls.dispose()`
- 去掉 resize 监听
- `geometry.dispose()`
- `material.dispose()`，并 dispose 材质上的每一张纹理
- 后期的渲染目标，若第 9 周加了，按该版本手册的清理方式处理
- 整个应用卸载时 `renderer.dispose()`

热更新（Vite 一类）会重复执行创建渲染器的代码。开发时要么保证模块只创建一个 `WebGLRenderer`，要么在替换前走完上面的清单。症状是画布越来越卡，或页面上叠了多个 canvas。

### glTF 单位与配套问题

glTF 的长度单位是米。加载后立刻 `Box3.setFromObject` 打印尺寸，再决定 `scale` 和相机 far。不要连续试 `0.01`、`0.001`、`100`。

相机的 near 和 far 要包住这个尺寸。近平面大于模型厚度时，凑近就消失。far/near 的比值很大时，远处的面开始闪。

非均匀缩放（只拉长一根轴）之后，自己写的 shader 要把法线乘模型 3×3 的逆转置。Three.js 的内置材质会用 `normalMatrix`，前提是你让它更新矩阵，而不是每帧把 `matrixAutoUpdate` 关掉又忘了 `updateMatrix`。

纹理的 Y 方向：普通图片常要翻转。glTF 的贴图按格式的约定来，`GLTFLoader` 会处理 flip。不要在加载 glTF 之后把所有纹理的 `flipY` 再反一次，否则只有模型贴图是倒的。

绕序：WebGL 默认正面是逆时针，打开 `CULL_FACE` 时顺时针的面会消失。看起来像「模型缺了一半」时，先关掉背面剔除确认顶点在，再检查绕序或法线。

颜色：场景偏灰或偏亮时，先对照 [Color Management](https://threejs.org/manual/#color-management)，不要同时在贴图和灯光上反复加倍凑感觉。

---

## 7. 参考资料

只列本计划用到的、现在仍由官方或原作者维护的入口。Three.js 的 API 会改，深链接以 2026-12-17 核对过的手册目录和页面为准；若某个锚点以后改名，从首页的目录再进。

**Three.js**

- 文档首页：<https://threejs.org/docs/>
- 手册首页：<https://threejs.org/manual/>
- 示例首页：<https://threejs.org/examples/>
- 源码仓库：<https://github.com/mrdoob/three.js>
- 手册目录里与本计划直接相关的页：Installation、Creating a Scene、Fundamentals、Scenegraph、Materials、Lights、Cameras、Shadows、Textures、Responsive Design、Loading 3D Models、Load a .GLTF file、Animation System、Post Processing、Color Management、Matrix Transformations、Optimizing Lots of Objects、How to dispose of Objects、Freeing Resources、Picking、Prerequisites、Physics、WebGPURenderer

**WebGL2**

- [WebGL2 Fundamentals](https://webgl2fundamentals.org/) 与 [中文目录](https://webgl2fundamentals.org/webgl/lessons/zh_cn/)
- [WebGL Fundamentals](https://webglfundamentals.org/)（WebGL1 站点，作背景；动手以 WebGL2 站为准）
- [MDN WebGL API（中文）](https://developer.mozilla.org/zh-CN/docs/Web/API/WebGL_API)
- [MDN 教程](https://developer.mozilla.org/zh-CN/docs/Web/API/WebGL_API/Tutorial)
- [WebGL2RenderingContext（中文）](https://developer.mozilla.org/zh-CN/docs/Web/API/WebGL2RenderingContext)
- [WebGL best practices](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices)
- [Khronos WebGL](https://www.khronos.org/webgl/)
- [WebGL 2.0 参考卡（PDF）](https://www.khronos.org/files/webgl20-reference-guide.pdf)

**数学与相邻图形概念**

- [gl-matrix](https://glmatrix.net/)
- [3Blue1Brown：Essence of Linear Algebra](https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab)
- [LearnOpenGL](https://learnopengl.com/)：Transformations、Coordinate Systems、Basic Lighting。桌面 OpenGL，概念可迁移，代码不要直接搬。
- [The Book of Shaders（中文）](https://thebookofshaders.com/?lan=ch)：第 12 周选修。

**模型**

- [Khronos glTF](https://www.khronos.org/gltf/)
- [glTF 规范仓库](https://github.com/KhronosGroup/glTF)
- [glTF 示例资源](https://github.com/KhronosGroup/glTF-Sample-Assets)

**选修**

- [React Three Fiber 文档](https://r3f.docs.pmnd.rs/)
- [Rapier](https://rapier.rs/)
- [cannon-es](https://github.com/pmndrs/cannon-es)

浏览器支持看 [Can I use: WebGL2](https://caniuse.com/webgl2)。

---

## 8. 按周检查清单

打印或复制这一节。每周结束时打勾。加做不勾也不影响进度。

### 开始前

- [ ] 写明自己的每周小时数：10–12，或 6–8
- [ ] 若是 6–8，已接受：加做全跳过，第 9 周后期不亲手做，里程碑用裁剪版
- [ ] 浏览器能创建 WebGL2
- [ ] 本地静态服务器可用
- [ ] 30 分钟自测已做完，并按分数决定第 1 周的用法

### 第 1 周（2026-12-22 – 12-28）图形数学最小集

- [ ] 向量六则运算的断言通过
- [ ] `T * R` 与 `R * T` 的打印结果和手算一致
- [ ] 能说出靠近向量的变换先发生
- [ ] （加做）看了线性代数视频里与矩阵乘法有关的部分

### 第 2 周（2026-12-29 – 2027-01-04）第一个三角形

- [ ] WebGL2 上下文失败时页面有文字
- [ ] 看得见一个三角形
- [ ] shader 编译失败时日志出现在页面上
- [ ] 使用了 VAO，shader 是 `#version 300 es`
- [ ] （加做）uniform 改颜色，或画出矩形

### 第 3 周（2027-01-05 – 01-11）buffer 与 GLSL

- [ ] 位置和颜色在同一个 buffer 里，stride 和 offset 正确
- [ ] 三角形内部有颜色渐变
- [ ] 滑块改变 `u_brightness`，且不重新上传顶点
- [ ] （加做）亮度随时间变化，用的是时间增量

### 第 4 周（2027-01-12 – 01-18）里程碑：原生小场景

- [ ] 至少两个物体（裁剪版：立方体 + 三根轴）
- [ ] 透视、深度遮挡正确
- [ ] 鼠标拖拽改变观察角度
- [ ] resize 后不变形，像素比有上限
- [ ] 能指出模型、视图、投影矩阵
- [ ] 没有使用 Three.js

### 第 5 周（2027-01-19 – 01-25）光照与纹理

- [ ] 立方体 24 个顶点 + 索引，逐面法线
- [ ] 方向光下旋转，亮暗会变化
- [ ] 贴图可见（6–8 小时周可改期）
- [ ] （加做）点光源绕物体转动

### 第 6 周（2027-01-26 – 02-01）Three.js 重做

- [ ] 场景图、灯光、贴图、resize 都在
- [ ] 对照笔记写完：attribute、材质、灯光、世界矩阵、render
- [ ] （加做）用 `ShaderMaterial` 搬过一次自己的 Lambert

### 第 7 周（2027-02-02 – 02-08）glTF 与阴影

- [ ] 若本周因春节休息：已把收尾安排到第 8 周，且第 11 周开始前第 7 周必做已通过
- [ ] 模型来自 Khronos 示例资源，经本地服务器加载
- [ ] 打印过包围盒，缩放有测量依据
- [ ] 地面能接到阴影
- [ ] 路径错误时页面有提示
- [ ] （加做）金属球体对照

### 第 8 周（2027-02-09 – 02-15）里程碑：查看器

- [ ] 若第 7 周因春节休息：查看器收尾已安排到第 9 周初或缓冲周，且在第 11 周之前
- [ ] `OrbitControls` 的目标在模型中心
- [ ] 点击高亮，点空白取消
- [ ] 阴影、resize、加载失败提示仍在
- [ ] （加做）重置相机

### 第 9 周（2027-02-16 – 02-22）动画与后期

- [ ] 运动按秒计算，不按帧计数
- [ ] 有动画片段则用 `AnimationMixer`，没有则笔记里写了
- [ ] 一种后期效果可以关掉（6–8 小时周：改为跑通官方示例并写笔记）
- [ ] （加做）代码里的关键帧位移

### 第 10 周（2027-02-23 – 03-01）性能

- [ ] 200 个 Mesh 与一个 `InstancedMesh` 的 calls 对比写在页面上
- [ ] 销毁三次，几何体计数不爬升
- [ ] 写了像素比和阴影的预算
- [ ] （加做）500 个粒子

### 第 11 周（2027-03-02 – 03-08）里程碑：小应用

- [ ] README 能让你自己在新目录跑起来
- [ ] 加载中、成功、失败、选中都有反馈（裁剪版见该周）
- [ ] 窄屏约 390px 仍能看、能点（若裁剪掉，已写入已知限制）
- [ ] 记录了真实的 calls 与 triangles
- [ ] 销毁路径测过三次

### 第 12 周（2027-03-09 – 03-15）复盘

- [ ] 三条总标准都有通过或未通过的记录
- [ ] 未通过的条目安排了补习位置
- [ ] README 含 Three.js 版本号、运行步骤、预算、已知限制
- [ ] 选修方向若选了，只写了一个；其余标明以后再看
- [ ] 6–8 小时方案确认选修未开始

### 缓冲（2027-03-16 – 03-22）

- [ ] 只补未通过的里程碑或总标准
- [ ] 没有新开 WebGPU / 物理 / 引擎源码的坑
