# 三个月学会 WebGL 与 Three.js

这份计划写给已经能熟练写 JavaScript 的人。目标是在大约 12 周里，学会用原生 WebGL2 画出并解释一个小三维场景，再用 Three.js 做出一个能交互、能加载模型、知道性能代价的小应用。

计划从 **2026-12-22（周二，亚洲/上海）** 起算。正式学习周到 **2027-03-15** 结束，**2027-03-16 至 2027-03-22** 只用来补落下的里程碑，不安排新主题。全部日期都按亚洲/上海的日历。

技术词保持英文：WebGL、WebGL2、Three.js、GLSL、shader、buffer、attribute、uniform、draw call。解释用中文。

每周的详细内容、按天安排、练习、测验和材料，在对应的周文档里。每周正文和操作手册在对应周文档。本文保留目标、时间、起点评估、目录和资料总表。

| 周 | 文档 |
| --- | --- |
| 1 | [week-01.md](week-01.md) |
| 2 | [week-02.md](week-02.md) |
| 3 | [week-03.md](week-03.md) |
| 4 | [week-04.md](week-04.md) |
| 5 | [week-05.md](week-05.md) |
| 6 | [week-06.md](week-06.md) |
| 7 | [week-07.md](week-07.md) |
| 8 | [week-08.md](week-08.md) |
| 9 | [week-09.md](week-09.md) |
| 10 | [week-10.md](week-10.md) |
| 11 | [week-11.md](week-11.md) |
| 12 | [week-12.md](week-12.md) |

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
2. 阅读以该周「学习材料」里的第一篇为准，其余只在卡住时翻。
3. 第 9 周和第 10 周里，后期（post-processing）和粒子/实例化只亲手做实例化；后期改为读官方手册并跑一个官方 example。
4. 三个里程碑用该周文档里的 **裁剪版验收**，不降低「能解释自己在做什么」这一条。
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

## 3. 十二周目录

依赖顺序：数学 → 管线与第一个三角形 → 数据如何进 GPU → 把矩阵接成相机 → 光照和纹理 → 才引入 Three.js → 模型与交互 → 动画与性能 → 完整应用 → 复盘。

可以在第 6 周之前花 30 分钟看官方 [Creating a Scene](https://threejs.org/manual/#creating-a-scene)，只为知道三个月后的画面长什么样。第 4 周的里程碑必须是原生 WebGL2。跳过第 1–5 周，第 8 周的拾取和第 10 周的 draw call 会补不回来。

工具从第 1 天准备好：

- 当前版本的 Chrome、Firefox 或 Edge。用 [Can I use: WebGL2](https://caniuse.com/webgl2) 确认浏览器支持。
- 编辑器随意。本地静态服务器用 `npx serve`，或编辑器的 Live Server。从第 1 周就用服务器打开页面。加载图片和 glTF 时，`file://` 会因为跨域失败。
- 原生 WebGL 那几周用 [gl-matrix](https://glmatrix.net/)（仓库：[toji/gl-matrix](https://github.com/toji/gl-matrix)）。
- Three.js 按官方 [Installation](https://threejs.org/manual/#installation) 安装，并读 [Setup](https://threejs.org/manual/#setup)。import 路径以你安装的版本为准。

| 周 | 日期 | 主题 | 小时 | 里程碑 | 文档 |
| --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-22 – 12-28 | 图形数学最小集 | 10–12 | | [week-01.md](week-01.md) |
| 2 | 2026-12-29 – 2027-01-04 | 渲染管线与第一个三角形 | 10–12 | | [week-02.md](week-02.md) |
| 3 | 2027-01-05 – 01-11 | buffer、attribute、uniform、GLSL | 10–12 | | [week-03.md](week-03.md) |
| 4 | 2027-01-12 – 01-18 | 变换、相机、深度 | 12 | 原生小场景 | [week-04.md](week-04.md) |
| 5 | 2027-01-19 – 01-25 | 光照、纹理、索引网格 | 10–12 | | [week-05.md](week-05.md) |
| 6 | 2027-01-26 – 02-01 | Three.js 重做同一场景 | 10–12 | | [week-06.md](week-06.md) |
| 7 | 2027-02-02 – 02-08 | 材质、阴影、glTF | 10–12 | | [week-07.md](week-07.md) |
| 8 | 2027-02-09 – 02-15 | 轨道控制、拾取、交互 | 12 | 模型查看器 | [week-08.md](week-08.md) |
| 9 | 2027-02-16 – 02-22 | 动画与后期 | 10–12 | | [week-09.md](week-09.md) |
| 10 | 2027-02-23 – 03-01 | 实例化、粒子与性能 | 10–12 | | [week-10.md](week-10.md) |
| 11 | 2027-03-02 – 03-08 | 完整小应用 | 12 | 可交互应用 | [week-11.md](week-11.md) |
| 12 | 2027-03-09 – 03-15 | 复盘、整理、选修 | 8–10 | | [week-12.md](week-12.md) |
| 缓冲 | 2027-03-16 – 03-22 | 只补未通过的里程碑 | 按缺口 | | 见 [week-12.md](week-12.md) 末尾 |

进入下一周的条件：该周文档里的完成标准全部达到，测验能讲清楚。否则下一周先补。

### 第 1 周 · 图形数学最小集

2026-12-22 至 12-28。补向量、点积、叉积、4×4 矩阵和乘法顺序。不创建 WebGL 上下文。做完后应能手算并打印出 `T * R` 与 `R * T` 的差别。详见 [week-01.md](week-01.md)。

### 第 2 周 · 渲染管线与第一个三角形

2026-12-29 至 2027-01-04。创建 WebGL2 上下文，用 `#version 300 es` 画出第一个三角形，并让 shader 编译失败时在页面上看到日志。详见 [week-02.md](week-02.md)。

### 第 3 周 · buffer、attribute、uniform 与 GLSL

2027-01-05 至 01-11。一个 buffer 同时存位置和颜色，看见插值；用 uniform 和滑块改亮度。详见 [week-03.md](week-03.md)。

### 第 4 周 · 变换、相机、深度（里程碑）

2027-01-12 至 01-18。原生 WebGL2 小场景：透视、深度、拖拽观察、resize。验收见周文档。详见 [week-04.md](week-04.md)。

### 第 5 周 · 光照、纹理与索引网格

2027-01-19 至 01-25。Lambert 方向光、一张贴图、24 顶点加索引的立方体。仍不使用 Three.js。详见 [week-05.md](week-05.md)。

### 第 6 周 · 用 Three.js 重做同一场景

2027-01-26 至 02-01。用场景图重做第 5 周的构图，并写对照笔记。详见 [week-06.md](week-06.md)。

### 第 7 周 · 材质、阴影与 glTF

2027-02-02 至 02-08。标准材质、阴影、加载并测量 glTF。本周周六是春节，可以顺延。详见 [week-07.md](week-07.md)。

### 第 8 周 · 轨道控制、拾取与交互（里程碑）

2027-02-09 至 02-15。模型查看器：轨道控制、射线选中、阴影和自适应。验收见周文档。详见 [week-08.md](week-08.md)。

### 第 9 周 · 动画与后期

2027-02-16 至 02-22。按 `delta` 做动画，分清自转和 `AnimationMixer`，并加一种可关闭的后期。详见 [week-09.md](week-09.md)。

### 第 10 周 · 实例化、粒子与性能

2027-02-23 至 03-01。测量 draw call，用 `InstancedMesh` 对比，并练习 dispose。详见 [week-10.md](week-10.md)。

### 第 11 周 · 完整小应用（里程碑）

2027-03-02 至 03-08。产品展示页：加载、交互、自适应、预算和 README。验收见周文档。详见 [week-11.md](week-11.md)。

### 第 12 周 · 复盘、作品整理与选修

2027-03-09 至 03-15。按三条总标准打分，整理 README。选修只挑选。缓冲周的说明在该文档末尾。详见 [week-12.md](week-12.md)。

---

## 4. 里程碑验收汇总

细节与裁剪版写在对应周文档里。这里只保留你演示给自己看的顺序。

**第 4 周，原生小场景（2027-01-18 前）。** 两个物体，透视，深度正确，拖拽观察，resize 与像素比，三矩阵能指认，没有 Three.js。裁剪版可以只留一个立方体和三根轴。详见 [week-04.md](week-04.md)。

**第 8 周，模型查看器（2027-02-15 前；若第 7 周因春节休息，可移到第 9 周初或缓冲周，但必须在第 11 周之前）。** glTF 加载的成功与失败、包围盒、阴影、轨道控制、射线选中与取消、resize。裁剪版可以关掉平移，文字只显示选中状态。详见 [week-08.md](week-08.md)。

**第 11 周，产品展示应用（2027-03-08 前）。** README 可运行、四种交互状态里至少覆盖加载中/成功/失败/选中、窄屏能用、预算有实测数字、销毁路径不泄漏几何体。裁剪版允许在「重置相机」和「窄屏布局」里缺一个，并写进已知限制。详见 [week-11.md](week-11.md)。

缓冲周只补上面三条里没勾上的，不开始选修作品。说明在 [week-12.md](week-12.md) 末尾。

---

## 5. 每周练习的完成定义

「做完」指必做练习达到该周完成标准，并且测验能讲出来。加做不影响进入下一周。细项以周文档为准。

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

只列本计划用到的、现在仍由官方或原作者维护的入口。Three.js 的 API 会改，深链接以 2026-12-17 核对过的手册目录和页面为准；若某个锚点以后改名，从首页的目录再进。各周用到的具体课文，以该周文档里的链接为准。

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

打印或复制这一节。每周结束时打勾。加做不勾也不影响进度。细项和答案在对应周文档。

### 开始前

- [ ] 写明自己的每周小时数：10–12，或 6–8
- [ ] 若是 6–8，已接受：加做全跳过，第 9 周后期不亲手做，里程碑用裁剪版
- [ ] 浏览器能创建 WebGL2
- [ ] 本地静态服务器可用
- [ ] 30 分钟自测已做完，并按分数决定第 1 周的用法

### 第 1 周（2026-12-22 – 12-28）图形数学最小集 · [week-01.md](week-01.md)

- [ ] 向量六则运算的断言通过
- [ ] `T * R` 与 `R * T` 的打印结果和手算一致
- [ ] 能说出靠近向量的变换先发生
- [ ] （加做）看了线性代数视频里与矩阵乘法有关的部分

### 第 2 周（2026-12-29 – 2027-01-04）第一个三角形 · [week-02.md](week-02.md)

- [ ] WebGL2 上下文失败时页面有文字
- [ ] 看得见一个三角形
- [ ] shader 编译失败时日志出现在页面上
- [ ] 使用了 VAO，shader 是 `#version 300 es`
- [ ] （加做）uniform 改颜色，或画出矩形

### 第 3 周（2027-01-05 – 01-11）buffer 与 GLSL · [week-03.md](week-03.md)

- [ ] 位置和颜色在同一个 buffer 里，stride 和 offset 正确
- [ ] 三角形内部有颜色渐变
- [ ] 滑块改变 `u_brightness`，且不重新上传顶点
- [ ] （加做）亮度随时间变化，用的是时间增量

### 第 4 周（2027-01-12 – 01-18）里程碑：原生小场景 · [week-04.md](week-04.md)

- [ ] 至少两个物体（裁剪版：立方体 + 三根轴）
- [ ] 透视、深度遮挡正确
- [ ] 鼠标拖拽改变观察角度
- [ ] resize 后不变形，像素比有上限
- [ ] 能指出模型、视图、投影矩阵
- [ ] 没有使用 Three.js

### 第 5 周（2027-01-19 – 01-25）光照与纹理 · [week-05.md](week-05.md)

- [ ] 立方体 24 个顶点 + 索引，逐面法线
- [ ] 方向光下旋转，亮暗会变化
- [ ] 贴图可见（6–8 小时周可改期）
- [ ] （加做）点光源绕物体转动

### 第 6 周（2027-01-26 – 02-01）Three.js 重做 · [week-06.md](week-06.md)

- [ ] 场景图、灯光、贴图、resize 都在
- [ ] 对照笔记写完：attribute、材质、灯光、世界矩阵、render
- [ ] （加做）用 `ShaderMaterial` 搬过一次自己的 Lambert

### 第 7 周（2027-02-02 – 02-08）glTF 与阴影 · [week-07.md](week-07.md)

- [ ] 若本周因春节休息：已把收尾安排到第 8 周，且第 11 周开始前第 7 周必做已通过
- [ ] 模型来自 Khronos 示例资源，经本地服务器加载
- [ ] 打印过包围盒，缩放有测量依据
- [ ] 地面能接到阴影
- [ ] 路径错误时页面有提示
- [ ] （加做）金属球体对照

### 第 8 周（2027-02-09 – 02-15）里程碑：查看器 · [week-08.md](week-08.md)

- [ ] 若第 7 周因春节休息：查看器收尾已安排到第 9 周初或缓冲周，且在第 11 周之前
- [ ] `OrbitControls` 的目标在模型中心
- [ ] 点击高亮，点空白取消
- [ ] 阴影、resize、加载失败提示仍在
- [ ] （加做）重置相机

### 第 9 周（2027-02-16 – 02-22）动画与后期 · [week-09.md](week-09.md)

- [ ] 运动按秒计算，不按帧计数
- [ ] 有动画片段则用 `AnimationMixer`，没有则笔记里写了
- [ ] 一种后期效果可以关掉（6–8 小时周：改为跑通官方示例并写笔记）
- [ ] （加做）代码里的关键帧位移

### 第 10 周（2027-02-23 – 03-01）性能 · [week-10.md](week-10.md)

- [ ] 200 个 Mesh 与一个 `InstancedMesh` 的 calls 对比写在页面上
- [ ] 销毁三次，几何体计数不爬升
- [ ] 写了像素比和阴影的预算
- [ ] （加做）500 个粒子

### 第 11 周（2027-03-02 – 03-08）里程碑：小应用 · [week-11.md](week-11.md)

- [ ] README 能让你自己在新目录跑起来
- [ ] 加载中、成功、失败、选中都有反馈（裁剪版见该周）
- [ ] 窄屏约 390px 仍能看、能点（若裁剪掉，已写入已知限制）
- [ ] 记录了真实的 calls 与 triangles
- [ ] 销毁路径测过三次

### 第 12 周（2027-03-09 – 03-15）复盘 · [week-12.md](week-12.md)

- [ ] 三条总标准都有通过或未通过的记录
- [ ] 未通过的条目安排了补习位置
- [ ] README 含 Three.js 版本号、运行步骤、预算、已知限制
- [ ] 选修方向若选了，只写了一个；其余标明以后再看
- [ ] 6–8 小时方案确认选修未开始

### 缓冲（2027-03-16 – 03-22）

- [ ] 只补未通过的里程碑或总标准
- [ ] 没有新开 WebGPU / 物理 / 引擎源码的坑
