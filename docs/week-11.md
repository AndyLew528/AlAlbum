# 第 11 周 · 完整小应用（里程碑）

回到总计划：[webgl-threejs-3month-plan.md](webgl-threejs-3month-plan.md)

- 日期：2027-03-02（周二）– 2027-03-08（周一），亚洲/上海
- 预计：12 小时；裁剪版 8 小时
- 依赖：第 7 周的加载与阴影、第 8 周的控制与拾取、第 10 周的测量和 dispose。动画用第 9 周的自转即可。
- 里程碑截止：2027-03-08。

## 学习目标

交付一个别人打开就能看的静态页面。默认题目是产品展示：一张地面上的一件产品，能转着看，能点选，有说明，有加载状态，窄屏还能用。

## 要学的内容

按学习块推进。第 8 周的查看器已经能加载、旋转、点选。本周把它收成一个别人能按 README 跑起来的页面。第 7 周的失败提示、第 9 周的自转、第 10 周的预算和销毁，都要出现在同一个应用里。后期和粒子不进这个应用。第 12 周会用三条完成标准检查你能不能脱离教程改它。

### 块 1 · 周二晚上，约 2 小时：四种界面状态

#### 正文

应用和演示的差别在于状态完整。下面四种都要有界面：

- 加载中
- 加载失败
- 未选中
- 已选中

`LoadingManager` 用来驱动进度条文案。失败可以用故意写错路径测一次，测完改回。只有控制台报错、页面上什么都没有，不算通过。测验第 1 题会再问一次。

第 7 周已经要求加载中和失败提示。本周把它们和选中状态放进同一套界面，并且文案要让第一次打开的人看得懂。

#### 操作手册

1. 复制第 8 周查看器为 `week-11`。后期和粒子不要带进来。
2. 页面上先放这几块：

```html
<p id="status">加载中</p>
<p id="picked">未选中</p>
<section id="panel">
  <h1>产品名称</h1>
  <p>第一句说明。</p>
  <p>第二句说明。</p>
  <button id="reset" type="button">重置相机</button>
</section>
```

3. 用 `LoadingManager` 更新加载文案：

```js
const manager = new THREE.LoadingManager();
manager.onProgress = (url, loaded, total) => {
  status.textContent = `加载中 ${loaded} / ${total}`;
};
manager.onError = () => {
  status.textContent = "加载失败";
};
const loader = new GLTFLoader(manager);
```

4. 加载成功后把 `status` 改成「加载完成」或直接隐藏进度，面板保持「未选中」。
5. 故意把模型路径改错，刷新。页面上应出现失败提示。改回正确路径，确认能重新加载。
6. 若失败时只有控制台红字，补上页面文案，再测一次。

#### 要学习的地方

- API：[LoadingManager](https://threejs.org/docs/pages/LoadingManager.html)。带走：`onProgress`、`onError`、`onLoad` 分别在什么时候调用。
- [Loading 3D Models](https://threejs.org/manual/#loading-3d-models)。带走：加载器可以共用一个 manager，页面用它显示进度。
- [Load a .GLTF file](https://threejs.org/manual/#load-gltf)。带走：失败回调要接到页面上，不能只写 `console.error`。

### 块 2 · 周四晚上，约 2 小时：交互和相机

#### 正文

HTML 提供名称、两句说明、重置相机。点击产品：面板改为选中状态并高亮。点击空白：回到未选中。

可选的缓慢自转用按钮关掉，避免和轨道控制抢相机。重置相机回到加载完成时记下的位置和 `target`。第 8 周加做已经做过这个按钮。本周把它做成页面上的正式操作。

第 9 周的自转若保留，速度仍按秒计算。用户拖动画布时，可以暂停自转，避免两种运动叠在一起。

#### 操作手册

1. 在加载完成时保存相机：

```js
const homePosition = camera.position.clone();
const homeTarget = controls.target.clone();
document.querySelector("#reset").addEventListener("click", () => {
  camera.position.copy(homePosition);
  controls.target.copy(homeTarget);
  controls.update();
});
```

2. 沿用第 8 周的点击逻辑。命中时高亮，并把 `#picked` 改成「已选中」和网格名。点空白时取消高亮，回到「未选中」。
3. 若保留自转，加一个按钮切换开和关。关掉后，拖动只由 `OrbitControls` 负责。
4. 刷新页面。点产品、点空白、按重置相机，三件事都应有可见结果。
5. 裁剪版可以不做重置相机，但要写进 README 的已知限制。

#### 要学习的地方

- API：[OrbitControls](https://threejs.org/docs/pages/OrbitControls.html)、[Raycaster](https://threejs.org/docs/pages/Raycaster.html)。带走：重置时要同时恢复相机位置和 `target`，然后 `update`。
- [Picking](https://threejs.org/manual/#picking)。带走：选中和取消都要改页面状态，不只改材质颜色。

### 块 3 · 周六，约 4–5 小时：自适应和预算

#### 正文

canvas 铺满容器。说明面板在宽屏放在侧面。在大约 390px 宽时，面板改到下方或收成一行，不挡住整个模型。面板盖住模型时，把面板移走，不要靠把 canvas 缩到看不见。用浏览器设备模拟看一次即可。测验第 2 题问的就是这件事。

性能预算写在代码注释和页面的「关于」里，并用真实数字核对一次。示例，按你的模型改，不要假装测过：

- 像素比 ≤ 2
- 只一盏方向光开阴影，贴图 1024，阴影相机范围包住产品和地面
- 加载完成后看 `renderer.info`。draw call 以模型自身的网格数为底。不为装饰再每个物体加一个 mesh。若要多个重复摆件，用第 10 周的 `InstancedMesh`
- 三角形若超过约 50 万，换更小的示例模型
- 在你自己的电脑上旋转，帧时间尽量靠近 16ms。超了就先降像素比和阴影分辨率，把改动写进预算

预算里要能分清：calls 和 triangles 是你测过的；像素比上限、阴影贴图尺寸是你定的上限。测验第 3 题要求你指出页面或注释里的具体数字。

#### 操作手册

1. 用 CSS 让宽屏时面板在右侧，窄屏时面板在下方。例如：

```css
body { margin: 0; display: grid; grid-template-columns: 1fr 280px; height: 100vh; }
canvas { width: 100%; height: 100%; display: block; }
@media (max-width: 390px) {
  body { grid-template-columns: 1fr; grid-template-rows: 1fr auto; }
}
```

2. 打开浏览器的设备模拟，把宽度调到大约 390px。模型应仍看得见，文字应点得到。
3. 加载完成后，在 `render` 之后把 `calls` 和 `triangles` 写到页面的「关于」或注释旁。
4. 确认 `renderer.setPixelRatio(Math.min(devicePixelRatio, 2))` 仍在。阴影贴图仍是你写下的尺寸。
5. 若三角形明显超过约 50 万，换一个更小的 Khronos 示例模型，再重新测量。
6. 裁剪版必须保留预算注释和一次测量。窄屏布局可以不做，但要写进已知限制。

#### 要学习的地方

- [Responsive Design](https://threejs.org/manual/#responsive) 的 **Handling HD-DPI displays**、**HD-DPI: Limiting maximum drawing buffer size**。带走：像素比上限仍是 2，canvas 尺寸跟容器走。
- API：[WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html)。带走：预算里的 calls 和 triangles 从 `renderer.info` 读。
- [Shadows](https://threejs.org/manual/#shadows)。带走：阴影相机范围要包住产品和地面。

### 块 4 · 周日，约 3 小时：销毁、README、验收

#### 正文

换模型或离开页面时走第 10 周的销毁流程：停 rAF、dispose 控件和 GPU 资源。用「重新加载模型」连续三次，`memory.geometries` 不爬升。

README 写清：如何安装依赖、如何启动静态服务器、已知限制。例如没有后期、模型来自 Khronos 示例。按 README 在新开的终端里跑起来，不改源码。

后期和粒子不进这个应用。

#### 操作手册

1. 写 `week-11/README.md`，至少包括：

```md
# 产品展示

安装：`npm install`
启动：`npx vite`
打开：http://localhost:5173

已知限制：没有后期；模型来自 Khronos glTF 示例资源。
```

2. 加上「重新加载模型」按钮。点击后先走销毁，再重新加载。连续三次后，`memory.geometries` 不应一次比一次高。
3. 新开一个终端，只按 README 操作。页面应能打开，不改源码。
4. 按里程碑验收逐条演示。完整版全部满足才算通过。
5. 做文末三道测验，并指出预算里的实测数字和上限数字。

#### 要学习的地方

- [How to dispose of Objects](https://threejs.org/manual/#how-to-dispose-of-objects)、[Cleanup](https://threejs.org/manual/#cleanup)。带走：重新加载前要释放上一份模型和控件。
- [Scenegraph](https://threejs.org/manual/#scenegraph)。若要对照多个物体怎么组织，读这一页。本周默认只有一件产品和一块地面。
- 本周里程碑验收清单。带走：README 能独立跑起来，四种状态看得到，窄屏模型仍可见，预算有实测数字。

## 动手练习

必做，应用「一件产品」：

- 地面、一盏主光、阴影、一个 glTF 产品。
- HTML：名称、两句说明、重置相机、加载状态、失败状态。
- 点击选中和取消。
- resize、像素比上限、dispose、预算注释、一次真实的 `calls` 和 `triangles` 记录。
- README。

加做。三个热点按钮，按下后 `controls.target` 和相机位置在约 0.6 秒内 `lerp` 到预设机位。这是第 1 周插值的直接用途。

## 里程碑验收

完整版：

- 按 README 能在新开的终端里跑起来，不改源码。
- 加载中、成功、失败三种状态都看得到。
- 交互有目的：看说明或选中产品。重置相机有效。
- 桌面宽度和约 390px 宽度下，模型都看得见，文字可点到。
- 像素比有上限。阴影在。
- 预算写明了，并且旁边有你机器上读到的 calls 与 triangles。
- 销毁路径存在。连续三次后 `memory.geometries` 不爬升。

裁剪版：一件产品、加载/失败、轨道控制、点击高亮、resize、预算注释和一次测量。重置相机和窄屏布局二选一，另一个记在 README 的已知限制里。后期和粒子不进这个应用。

本周算做完，当且仅当完整版验收通过。6–8 小时周改为裁剪版通过，并且 README 写了没做的部分。

## 测验

1. 写错模型路径时，用户能看见什么？只有控制台报错算不算通过？
2. 窄屏下面板盖住模型时，你是缩小 canvas，还是把面板移走？
3. 你的预算里，哪一项是你测过的，哪一项是你定的上限？

**判定标准**

1. 用户应在页面上看到失败提示。只有控制台报错不算通过。
2. 把面板移到下方或收成一行，模型仍要看得见。不要把 canvas 缩到模型看不清。
3. 实测项至少包括你读到的 `calls` 和 `triangles`。上限至少包括像素比和阴影贴图尺寸。答的时候指出你页面或注释里的具体数字。

## 学习材料

- [Loading 3D Models](https://threejs.org/manual/#loading-3d-models)
- [Responsive Design](https://threejs.org/manual/#responsive)
- API：[LoadingManager](https://threejs.org/docs/pages/LoadingManager.html)、[Raycaster](https://threejs.org/docs/pages/Raycaster.html)、[OrbitControls](https://threejs.org/docs/pages/OrbitControls.html)、[WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html)
- 若要对照「多个物体怎么组织」：[Scenegraph](https://threejs.org/manual/#scenegraph)

## 6–8 小时

裁剪版验收。热点机位不做。
