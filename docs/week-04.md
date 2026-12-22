# 第 4 周 · 变换、相机、深度（里程碑）

回到总计划：[webgl-threejs-3month-plan.md](webgl-threejs-3month-plan.md)

- 日期：2027-01-12（周二）– 2027-01-18（周一），亚洲/上海
- 预计：12 小时；裁剪版 8 小时
- 依赖：第 1 周的矩阵顺序，第 3 周的 attribute / uniform。
- 里程碑截止：2027-01-18。

## 学习目标

把裁剪空间里的三角形换成「世界里的物体 + 透视相机」。这是第一个里程碑：一个你能转着看的原生 WebGL2 小场景。页面不引用 Three.js。

## 要学的内容

### 块 1 · 周二晚上，约 2 小时：三个矩阵

一个点要经过模型矩阵 `M`、视图矩阵 `V`、投影矩阵 `P`：

`gl_Position = P * V * M * p`

靠近 `p` 的先发生，所以顺序是：模型变换，再进相机空间，再投影。三个矩阵可以在 JS 里乘成一个 `u_matrix` 再上传，也可以分三个 uniform。分三个更方便调试，里程碑用三个。

物体绕自身转，改的是 `M`。

### 块 2 · 周四晚上，约 2 小时：视图和投影

视图矩阵是相机世界矩阵的逆。相机在 `(0, 0, 5)` 看向原点时，物体应出现在画面中心。

投影矩阵负责近大远小，以及哪些东西在近平面和远平面之外被裁掉。改 `aspect` 时必须用 `canvas.clientWidth / canvas.clientHeight`。用反了，画面会扁。

拉远相机时，物体应变小。这是透视，不是把模型矩阵再乘一个随便的数。

### 块 3 · 周六，约 4–5 小时：深度、拖拽、两个物体

深度缓冲记录每个像素目前最近的 `z`。`enable(DEPTH_TEST)`，并且清屏时带上 `DEPTH_BUFFER_BIT`，近处的三角形才会挡住远处的。不打开深度时，后画的永远盖住先画的，和空间位置无关。

两个面几乎重合时会闪烁，这是 z-fighting：把它们分开一点，或收紧近远平面的比值。

鼠标拖拽本周只做简化版：水平拖改绕 Y 的角度，垂直拖改绕 X 的角度，用这两个角度更新相机位置。不要在这一周写完整的轨迹球。松手后画面停在该角度。

立方体本周可以用 8 个顶点，或直接用 36 个顶点。索引放到第 5 周。再画第二个体：平移开的另一个立方体，或三根不同颜色的轴。

### 块 4 · 周日，约 3 小时：resize、像素比、验收

`resize` 要同时做这些事：按 CSS 尺寸乘 `Math.min(devicePixelRatio, 2)` 设置绘图缓冲，调用 `viewport`，更新投影的 `aspect`，再画一帧。把窗口拉成窄条，物体不变形；在高分屏上边缘不发糊。

像素比先封顶为 2。只改 CSS、不改绘图缓冲，画面会糊。原因也写在总计划的「常见坑」里。

按下面的验收清单逐条演示。6–8 小时周用裁剪版。

## 动手练习

必做，里程碑项目「两个物体的观察器」：

- 画出一个立方体，再画第二个体。
- 透视投影。拉远相机时物体变小。
- 拖拽旋转相机。两个物体的遮挡随角度变化，并且符合前后关系。
- 处理 resize 和像素比上限。

加做。画一个网格地面（若干条线，`LINES`），帮助判断相机有没有翻。

## 里程碑验收

完整版，全部满足才算通过：

- `getContext('webgl2')` 失败时页面有说明。
- 至少两个物体，深度测试打开，互相遮挡正确。
- 改相机距离能看到近大远小。
- 鼠标拖拽能改变观察角度，松手后画面停在该角度。
- 缩放窗口后比例正确，绘图缓冲尺寸考虑了像素比且上限为 2。
- 代码里能指出 `M`、`V`、`P`。
- 页面不引用 Three.js。

裁剪版：一个立方体加三根颜色轴即可，其余完整版条款不变。

本周算做完，当且仅当完整版验收全部通过。6–8 小时周改为裁剪版验收。

## 测验

1. 物体绕自身转，应改 `M`、`V` 还是 `P`？
2. 窗口变宽后物体被拉扁，先检查哪一个数？
3. 清屏只清了颜色位、没有清深度位，第二帧会出现什么？

**参考答案**

1. 改 `M`。绕自身转是模型变换。`V` 是相机，`P` 是投影。
2. 先检查 `aspect` 是否用了 `clientWidth / clientHeight`，以及投影矩阵有没有按新的宽高比重算。
3. 深度缓冲还留着上一帧的值。新画的片元可能被旧深度挡住，遮挡关系会错，或者有的面突然消失。

## 学习材料

- [3D Orthographic](https://webgl2fundamentals.org/webgl/lessons/webgl-3d-orthographic.html)
- [3D Perspective](https://webgl2fundamentals.org/webgl/lessons/webgl-3d-perspective.html)（[中文](https://webgl2fundamentals.org/webgl/lessons/zh_cn/webgl-3d-perspective.html)）
- [3D Cameras](https://webgl2fundamentals.org/webgl/lessons/webgl-3d-camera.html)
- [Resizing the Canvas](https://webgl2fundamentals.org/webgl/lessons/webgl-resizing-the-canvas.html)
- [Visualizing the Camera](https://webgl2fundamentals.org/webgl/lessons/webgl-visualizing-the-camera.html)
- Three.js 手册的数学对照，本周只读不写库：[Matrix Transformations](https://threejs.org/manual/#matrix-transformations)、[Cameras](https://threejs.org/manual/#cameras)

## 6–8 小时

做裁剪版验收。网格地面不做。
