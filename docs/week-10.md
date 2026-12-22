# 第 10 周 · 实例化、粒子与性能

回到总计划：[webgl-threejs-3month-plan.md](webgl-threejs-3month-plan.md)

- 日期：2027-02-23（周二）– 2027-03-01（周一），亚洲/上海
- 预计：10–12 小时
- 依赖：第 6 周的渲染器，第 9 周的 `delta` 循环。

## 学习目标

能测量 draw call，能把大量重复物体收成一次绘制，能在拆掉场景时把 GPU 资源还回去。

## 要学的内容

按学习块推进。前面几周的场景物体不多，卡顿还不明显。本周先学会读仪表，再把 200 个相同盒子收成一次绘制，最后练习销毁。第 6 周测验已经说过：`render` 之后 GPU 上还有 buffer，`dispose` 才会释放。本周要把这句话做成能重复三次的操作。第 11 周的预算和「重新加载模型」直接用本周的测量和销毁。

### 块 1 · 周二晚上，约 2 小时：draw call 和仪表

#### 正文

一次 `drawElements` / `drawArrays` 是一个 draw call。每个 `Mesh` 通常至少一次。CPU 要为每次绘制切换程序、uniform 和顶点状态。1000 个几乎相同的盒子，往往会卡在调用次数上，而不一定卡在三角形数量上。

`renderer.info.render.calls`、`triangles`，以及 `renderer.info.memory.geometries` 是你的仪表。数字在 `render` 之后读。

200 个 mesh 若共用一个 `BoxGeometry`，几何体计数可以是 1，但 draw call 仍是 200。共用几何只省内存，不省绘制次数。测验第 1 题问的就是这两个数为什么不一样。

#### 操作手册

1. 新建 `week-10`，沿用第 6 周的 Vite 项目。本周对比页不要地面，不要阴影。
2. 先画一个盒子，在 `render` 之后读仪表：

```js
renderer.render(scene, camera);
console.log(
  "calls", renderer.info.render.calls,
  "triangles", renderer.info.render.triangles,
  "geometries", renderer.info.memory.geometries,
);
```

3. 页面上放一个 `<pre id="stats"></pre>`，把这三个数写到页面上，避免只在控制台里看。
4. 刷新页面。至少能看到 calls 和 triangles。具体数字以你的场景为准，不要抄别人的数。
5. 在笔记里写：这些数要在 `render` 之后读。

#### 要学习的地方

- API：[WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html)。带走：`info.render.calls`、`info.render.triangles`、`info.memory.geometries` 在哪里。
- [Optimizing Lots of Objects](https://threejs.org/manual/#optimize-lots-of-objects)。带走：大量物体时，先看绘制次数，再看三角形数量。
- [WebGL Anti-patterns](https://webgl2fundamentals.org/webgl/lessons/webgl-anti-patterns.html)。带走：哪些写法会让状态切换变多。本周先建立「要测量」的习惯。

### 块 2 · 周四晚上，约 2 小时：实例化和合并

#### 正文

`InstancedMesh` 共用一份几何和材质，每个实例一份矩阵，还可以有一份颜色。1 个实例化网格画 1000 个盒子，draw call 接近 1，而不是 1000。实例之间几何必须相同。不同的 glTF 部件不能靠实例化合成一个，除非它们本来就共用网格。

合并几何体是把多个静态网格合成一个 `BufferGeometry`，也能降 draw call。合并后不能再单独移动其中一块。

- 静态装饰、之后不再单独移动：适合合并。
- 相同几何、要分别摆放或拾取：适合实例化。第 8 周的射线可以对 `InstancedMesh` 返回 `instanceId`。本周知道这件事即可。
- 会被单独点选、会单独动的物体：保持独立 mesh。

测验第 3 题会再问一次：什么时候合并更合适，什么时候实例化更合适。

#### 操作手册

1. 先用循环创建 200 个 mesh，共用一个几何：

```js
const geometry = new THREE.BoxGeometry(0.2, 0.2, 0.2);
const material = new THREE.MeshStandardMaterial({ color: 0xd98b59 });
const meshes = [];
for (let i = 0; i < 200; i++) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set((i % 20) * 0.3 - 3, Math.floor(i / 20) * 0.3 - 1.5, 0);
  scene.add(mesh);
  meshes.push(mesh);
}
```

2. 渲染后把 `calls` 写到页面上。没有别的物体时，这个数应接近 200。
3. 先不要删这批 mesh。块 3 再做对照。本块先确认：共用几何之后，`memory.geometries` 可以是 1，但 calls 仍接近 200。

#### 要学习的地方

- [Instanced Drawing](https://webgl2fundamentals.org/webgl/lessons/webgl-instanced-drawing.html)。带走：实例化是一次绘制里重复同一份几何，每个实例有自己的矩阵。
- API：[InstancedMesh](https://threejs.org/docs/pages/InstancedMesh.html)。带走：`setMatrixAt` 给每个实例写矩阵。
- [Optimizing Lots of Objects Animated](https://threejs.org/manual/#optimize-lots-of-objects-animated)。本周只读。带走：会动的大量物体更要先想清楚能不能实例化。

### 块 3 · 周六，约 4 小时：对比页和销毁

#### 正文

单独开一个对比页：只有相机和这批盒子，不要地面，不要阴影。阴影会为每个投射物再画一次，两次数字会一起变大，差别仍在，但不好读。

先用循环创建 200 个 `Mesh`，记下 `calls`。再改成一个 `InstancedMesh`，数量仍是 200，再记 `calls`。没有阴影时，实例化这一侧应接近 1。

离开页面或换模型时：`cancelAnimationFrame`，`controls.dispose()`，对几何、材质、纹理调用 `dispose()`。材质上的 `map`、`normalMap` 等要逐个 dispose。从场景 `remove` 只是从场景图拿掉，GPU 缓冲还在。只 `remove` 不 `dispose` 时，`memory.geometries` 不会降。测验第 2 题问的就是这件事。

#### 操作手册

1. 记下 200 个 mesh 的 `calls` 之后，清掉这批物体，改成实例化：

```js
const instanced = new THREE.InstancedMesh(geometry, material, 200);
const dummy = new THREE.Object3D();
for (let i = 0; i < 200; i++) {
  dummy.position.set((i % 20) * 0.3 - 3, Math.floor(i / 20) * 0.3 - 1.5, 0);
  dummy.updateMatrix();
  instanced.setMatrixAt(i, dummy.matrix);
}
instanced.instanceMatrix.needsUpdate = true;
scene.add(instanced);
```

2. 再渲染一次，把新的 `calls` 写到页面上。没有阴影时，这一侧应接近 1。
3. 页面上加「销毁」按钮。点击后停掉循环，dispose 资源，再读 `memory.geometries`：

```js
let frameId = 0;
function destroy() {
  cancelAnimationFrame(frameId);
  scene.remove(instanced);
  geometry.dispose();
  material.dispose();
  instanced.dispose();
  renderer.render(scene, camera);
  stats.textContent = "geometries " + renderer.info.memory.geometries;
}
```

4. 重复「进入页面、记下几何体数量、销毁」三次。几何体数量应回到你预期的基数，而不是每次加 1。
5. 若销毁后计数不降，检查是不是只 `remove` 了，没有 `dispose`。

#### 要学习的地方

- [How to dispose of Objects](https://threejs.org/manual/#how-to-dispose-of-objects)、[Cleanup](https://threejs.org/manual/#cleanup)。带走：哪些对象要 `dispose`，以及 `remove` 不等于释放 GPU 资源。
- 示例 [webgl_instancing_performance](https://threejs.org/examples/#webgl_instancing_performance)、[webgl_performance](https://threejs.org/examples/#webgl_performance)。对照官方示例里的实例化数量和性能读数。
- API：[BufferGeometry](https://threejs.org/docs/pages/BufferGeometry.html)。带走：几何的 `dispose`。

### 块 4 · 周日，约 2–3 小时：预算和粒子

#### 正文

像素比从 1 提到 2，片元数量约 4 倍；提到 3 约 9 倍。阴影贴图每帧从灯光再画一套深度。先降这两样，再考虑合并网格。像素比仍封顶为 2。

在注释里写预算，例如：「笔记本上旋转时以 60fps 为目标；做不到就先把阴影贴图降到 512，再把像素比降到 1」。

加做才做粒子。粒子的贵在填充率：点很大、很多、还开透明和后期时，会比三角形数量看起来更慢。

#### 操作手册

1. 在 `main.js` 顶部写预算注释，用你自己的机器和目标，不要假装测过别人的数字。
2. 做文末三道测验。
3. 若做加做，用 `Points` 做 500 个粒子，位置每帧加一个速度，时间仍乘第 9 周的 `delta`。可对照示例 [webgl_points_dynamic](https://threejs.org/examples/#webgl_points_dynamic)。6–8 小时版本跳过粒子。

#### 要学习的地方

- [Rendering On Demand](https://threejs.org/manual/#rendering-on-demand)。带走：画面不变时可以不每帧都画。本周对比页仍可连续渲染，但要知道这是一种预算手段。
- [MDN：WebGL best practices](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices)。带走：减少状态切换和避免每帧重新分配，是性能上的常见要求。
- 本周测验参考答案。带走：共用几何时 geometries 可以是 1、calls 仍是 200；只 remove 不 dispose 时计数不降。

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
