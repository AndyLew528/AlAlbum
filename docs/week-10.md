# 第 10 周 · 实例化、粒子与性能

回到总计划：[webgl-threejs-3month-plan.md](webgl-threejs-3month-plan.md)

- 日期：2027-02-23（周二）– 2027-03-01（周一），亚洲/上海
- 预计：10–12 小时
- 依赖：第 6 周的渲染器，第 9 周的 `delta` 循环。

## 学习目标

能测量 draw call，能把大量重复物体收成一次绘制，能在拆掉场景时把 GPU 资源还回去。

## 要学的内容

### 块 1 · 周二晚上，约 2 小时：draw call 和仪表

一次 `drawElements` / `drawArrays` 是一个 draw call。每个 `Mesh` 通常至少一次。CPU 要为每次绘制切换程序、uniform 和顶点状态。1000 个几乎相同的盒子，往往会卡在调用次数上，而不一定卡在三角形数量上。

`renderer.info.render.calls`、`triangles`，以及 `renderer.info.memory.geometries` 是你的仪表。数字在 `render` 之后读。

200 个 mesh 若共用一个 `BoxGeometry`，几何体计数可以是 1，但 draw call 仍是 200。共用几何只省内存，不省绘制次数。

### 块 2 · 周四晚上，约 2 小时：实例化和合并

`InstancedMesh` 共用一份几何和材质，每个实例一份矩阵，还可以有一份颜色。1 个实例化网格画 1000 个盒子，draw call 接近 1，而不是 1000。实例之间几何必须相同。不同的 glTF 部件不能靠实例化合成一个，除非它们本来就共用网格。

合并几何体是把多个静态网格合成一个 `BufferGeometry`，也能降 draw call。合并后不能再单独移动其中一块。

- 静态装饰、之后不再单独移动：适合合并。
- 相同几何、要分别摆放或拾取：适合实例化。第 8 周的射线可以对 `InstancedMesh` 返回 `instanceId`。本周知道这件事即可。
- 会被单独点选、会单独动的物体：保持独立 mesh。

### 块 3 · 周六，约 4 小时：对比页和销毁

单独开一个对比页：只有相机和这批盒子，不要地面，不要阴影。阴影会为每个投射物再画一次，两次数字会一起变大，差别仍在，但不好读。

先用循环创建 200 个 `Mesh`，记下 `calls`。再改成一个 `InstancedMesh`，数量仍是 200，再记 `calls`。没有阴影时，实例化这一侧应接近 1。

离开页面或换模型时：`cancelAnimationFrame`，`controls.dispose()`，对几何、材质、纹理调用 `dispose()`。材质上的 `map`、`normalMap` 等要逐个 dispose。从场景 `remove` 只是从场景图拿掉，GPU 缓冲还在。只 `remove` 不 `dispose` 时，`memory.geometries` 不会降。

### 块 4 · 周日，约 2–3 小时：预算和粒子

像素比从 1 提到 2，片元数量约 4 倍；提到 3 约 9 倍。阴影贴图每帧从灯光再画一套深度。先降这两样，再考虑合并网格。像素比仍封顶为 2。

在注释里写预算，例如：「笔记本上旋转时以 60fps 为目标；做不到就先把阴影贴图降到 512，再把像素比降到 1」。

加做才做粒子。粒子的贵在填充率：点很大、很多、还开透明和后期时，会比三角形数量看起来更慢。

## 动手练习

必做：

- 对比页上写出 200 个 `Mesh` 与 1 个 `InstancedMesh` 的 `calls`。
- 按钮「销毁」：停掉 rAF，dispose 几何、材质、实例化网格，再记 `memory.geometries`。重复进入和销毁三次，几何体数量回到你预期的基数，而不是每次 +1。
- 写下预算注释。

加做。用 `Points` 做 500 个粒子，位置每帧加一个速度。

## 完成标准

本周算做完，当且仅当：

- 页面上能看到 200 个 mesh 与 1 个 `InstancedMesh` 的 calls 对比，后者明显更小。
- 销毁三次后，几何体计数不爬升。
- 预算那一行注释存在。

## 测验

1. 200 个 mesh 共用一个 `BoxGeometry`，几何体计数是 1 还是 200？draw call 呢？
2. 只 `scene.remove(mesh)` 不 `dispose`，`memory.geometries` 会怎样？
3. 什么情况下合并几何体比实例化更合适？什么情况下相反？

**参考答案**

1. 几何体计数是 1，因为 GPU 上只有一份几何。draw call 是 200，因为每个 mesh 仍单独绘制一次。若场景里还有别的物体，calls 会在 200 之上再加那些物体的次数。
2. 计数不降。物体离开了场景图，GPU 缓冲还在。
3. 合并适合静态、之后不再单独移动的装饰。实例化适合许多份相同几何、仍要分别摆放或按 `instanceId` 拾取的物体。需要单独改某一块的位置或材质时，不要合并。

## 学习材料

- [Optimizing Lots of Objects](https://threejs.org/manual/#optimize-lots-of-objects)
- [Optimizing Lots of Objects Animated](https://threejs.org/manual/#optimize-lots-of-objects-animated)
- [Rendering On Demand](https://threejs.org/manual/#rendering-on-demand)
- [How to dispose of Objects](https://threejs.org/manual/#how-to-dispose-of-objects)
- [Freeing Resources](https://threejs.org/manual/#cleanup)
- API：[InstancedMesh](https://threejs.org/docs/pages/InstancedMesh.html)、[BufferGeometry](https://threejs.org/docs/pages/BufferGeometry.html)、[WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html)
- 示例：[webgl_instancing_performance](https://threejs.org/examples/#webgl_instancing_performance)、[webgl_performance](https://threejs.org/examples/#webgl_performance)、[webgl_points_dynamic](https://threejs.org/examples/#webgl_points_dynamic)
- [MDN：WebGL best practices](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices)
- [WebGL Anti-patterns](https://webgl2fundamentals.org/webgl/lessons/webgl-anti-patterns.html)
- [Instanced Drawing](https://webgl2fundamentals.org/webgl/lessons/webgl-instanced-drawing.html)

## 6–8 小时

只做实例化对比和销毁。粒子跳过。后期若第 9 周没做，保持关闭。
