# 第 6 周 · 用 Three.js 重做同一场景

回到总计划：[webgl-threejs-3month-plan.md](webgl-threejs-3month-plan.md)

- 日期：2027-01-26（周二）– 2027-02-01（周一），亚洲/上海
- 预计：10–12 小时
- 依赖：第 5 周的场景你能讲清。没有这个对照，Three.js 的 API 会变成一串需要背的名字。

## 学习目标

用 Three.js 的场景图重做第 5 周的构图：两个立方体或一个立方体加轴、一盏方向光、一张贴图、拖拽观察、resize。写一页对照，把库的对象映射回 WebGL 概念。

## 要学的内容

### 块 1 · 周二晚上，约 2 小时：库仍然在调用 WebGL

Three.js 仍在调用 WebGL。`WebGLRenderer` 帮你编译 shader、上传 buffer、设置 uniform。`BufferGeometry` 的 attribute 就是你第 3 周手写的那些数组。`Mesh` 把几何和材质绑在一起。

`MeshStandardMaterial` 或 `MeshPhongMaterial` 会生成包含光照的 shader。你不再自己写 `n·l`，但法线和灯光方向的意义没有变。

按官方 [Installation](https://threejs.org/manual/#installation) 和 [Setup](https://threejs.org/manual/#setup) 装定一个版本。import 路径以你安装的版本为准。

### 块 2 · 周四晚上，约 2 小时：场景图和相机

场景图用 `Object3D` 的父子关系代替你手写的矩阵乘法。子对象的 `matrix` 是相对父对象的，`matrixWorld` 才是世界矩阵。关系是：

`matrixWorld = parent.matrixWorld * matrix`

这和「靠近向量的先发生」是同一件事：先做局部变换，再做父变换。

相机的 `matrixWorldInverse` 就是视图矩阵。改了 `aspect`、`fov`、近远平面之后，必须调用 `PerspectiveCamera.updateProjectionMatrix()`。

### 块 3 · 周六，约 4 小时：重做场景

按官方创建场景的步骤搭页面。立方体用 `BoxGeometry`。地面或第二个体用另一个 mesh。方向光用 `DirectionalLight`，再加很弱的环境光，避免背光纯黑。贴图用 `TextureLoader` 加载第 5 周那张图。

观察方式本周可以先手动改 `camera.position` 并 `lookAt` 原点。轨道控件放到第 8 周。

渲染循环：`requestAnimationFrame` 里 `renderer.render(scene, camera)`。

resize：`renderer.setPixelRatio(Math.min(devicePixelRatio, 2))`，`setSize`，更新 `camera.aspect` 和投影矩阵。读官方 Responsive Design。

### 块 4 · 周日，约 2–3 小时：对照笔记

写对照笔记，每行一句，至少覆盖：

- geometry attribute
- 材质里的颜色和贴图
- 灯光
- `matrixWorld`
- `render` 一次对应的绘制

并说明哪几件事第 5 周是你自己做的，现在由渲染器做了。在控制台打印一个 mesh 的 `matrixWorld`，指出它相当于第 4 周的世界矩阵。

## 动手练习

必做见块 3 和块 4。

加做。用 `ShaderMaterial` 把第 5 周的 Lambert shader 原样搬进来，uniform 用 Three.js 传入模型矩阵和法线矩阵。只作为对照，不替换必做的标准材质场景。

## 完成标准

本周算做完，当且仅当：

- Three.js 场景与第 5 周的构图目测是同一类画面：两个物体、有光照、能转着看、缩放不变形。
- 对照笔记写完。
- 你能在控制台打印一个 mesh 的 `matrixWorld`，并指出它相当于第 4 周的世界矩阵。

## 测验

1. 把立方体 mesh 设为另一个 `Object3D` 的子节点，再旋转父节点，立方体为什么会跟着转？
2. 改了 `camera.aspect` 却忘了 `updateProjectionMatrix`，画面会怎样？
3. `renderer.render` 之后，几何数据还在不在 JS 的 `Float32Array` 里？GPU 上又有什么？

**参考答案**

1. 渲染用的是 `matrixWorld`。子节点的世界矩阵等于父节点的世界矩阵乘上子节点自己的局部矩阵。父节点一转，子节点的世界矩阵跟着变。
2. 投影矩阵还是旧的宽高比，物体会被拉扁。
3. JS 里的数组还在，`render` 不会删掉 CPU 上的数据。GPU 上有渲染器上传的 buffer。之后若 `dispose` 几何，GPU 那一份才会释放。

## 学习材料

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
- [Uniform Types](https://threejs.org/manual/#uniform-types)、[ShaderMaterial](https://threejs.org/docs/pages/ShaderMaterial.html)（加做）
- 原生场景图对照（读概念即可）：[WebGL2 Scene Graph](https://webgl2fundamentals.org/webgl/lessons/webgl-scene-graph.html)

## 6–8 小时

必做场景，外加五行以上的对照笔记。`ShaderMaterial` 跳过。
