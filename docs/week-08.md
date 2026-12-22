# 第 8 周 · 轨道控制、拾取与交互（里程碑）

回到总计划：[webgl-threejs-3month-plan.md](webgl-threejs-3month-plan.md)

- 日期：2027-02-09（周二）– 2027-02-15（周一），亚洲/上海
- 预计：12 小时；裁剪版 8 小时
- 依赖：第 7 周的模型能稳定加载并量过尺寸。若第 7 周因春节休息，本周先补第 7 周必做。
- 里程碑截止：2027-02-15。若第 7 周顺延，完整版可移到第 9 周初或缓冲周，但必须在第 11 周之前。

## 学习目标

做出一个模型查看器：轨道控制、点击选中、选中有反馈，阴影和自适应还在。这是第二个里程碑。

## 要学的内容

按学习块推进。第 6、7 周的观察方式是你自己改相机位置。本周换成 `OrbitControls`，并加上点击选中。第 4 周的拖拽只改两个角度。本周的控件还要处理缩放、平移和阻尼。第 11 周的产品页会直接用本周的查看器，所以加载、阴影、resize、选中和失败提示都要留在同一个页面上。

若第 7 周因春节休息，本周开头先做第 7 周的加载、包围盒和阴影，查看器只做裁剪版。

### 块 1 · 周二晚上，约 2 小时：OrbitControls

#### 正文

`OrbitControls` 把鼠标拖拽变成相机围绕目标点的旋转、平移和缩放。它改的是相机，不是模型矩阵。第 4 周测验问过：物体绕自身转改 `M`。本周拖动画布时，模型可以不动，动的是相机。

`target` 用包围盒中心。不要总是世界原点，除非模型确实在原点。第 7 周已经用 `Box3.setFromObject` 量过尺寸。本周再用同一个盒子取中心：

`box.getCenter(controls.target)`

开 `enableDamping` 后要每帧 `controls.update()`。只在松手时画一次的话，松手后不会继续滑动，看起来像阻尼没生效。测验第 2 题问的就是这件事。控件在页面卸载时要 `dispose`，否则监听还在。

本块结束时，你试过阻尼开和关，并知道开了就要每帧 `update`。

#### 操作手册

1. 复制第 7 周项目为 `week-08`。若第 7 周没做完，先把加载、包围盒、阴影补上。
2. 按你安装版本的文档导入控件。当前官方文档给出的写法是：

```js
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
```

3. 在模型加载成功后，把目标设到包围盒中心：

```js
const box = new THREE.Box3().setFromObject(model);
box.getCenter(controls.target);
controls.update();
```

4. 渲染循环改成每帧更新控件：

```js
function frame() {
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
frame();
```

5. 刷新页面。拖动应能旋转，滚轮应能缩放。打开阻尼后，松手画面还应再滑一小段。
6. 把 `enableDamping` 改成 `false`，再试一次。松手后应马上停住。然后改回 `true`，并确认循环里仍有 `controls.update()`。
7. 若拖动没有反应，确认传给控件的是 `renderer.domElement`，并且循环在跑。

#### 要学习的地方

- API：[OrbitControls](https://threejs.org/docs/pages/OrbitControls.html)。带走：`target`、`enableDamping`、`update`、`dispose` 各自做什么，以及 import 路径。
- 示例 [misc_controls_orbit](https://threejs.org/examples/#misc_controls_orbit)。对照官方示例的旋转、缩放、平移。本周以你自己的页面验收。

### 块 2 · 周四晚上，约 2 小时：射线和 NDC

#### 正文

`Raycaster` 从相机通过鼠标位置发出一条射线，与场景里的三角形求交。

鼠标坐标要换成 NDC：`x`、`y` 都在 -1 到 1，并且 `y` 向上。DOM 的 `y` 向下，所以要反号。坐标还要用 canvas 的矩形，不要用整页坐标。测验第 1 题问：点击位置总是偏一截时先检查什么。先查 `y` 有没有反号，再查用的是不是 canvas 矩形。

交点结果按距离排序，`intersects[0]` 是最近的。点在空白处时数组为空，这时要清除选中，不要沿用上一次的物体。

第 2 周已经见过 NDC：可见范围在 -1 到 1。本周的鼠标坐标要先变成这套坐标，射线才能从相机发出去。

#### 操作手册

1. 先只打印交点，不改材质：

```js
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

renderer.domElement.addEventListener("pointerdown", (event) => {
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(scene.children, true);
  console.log(hits[0]?.object?.name, hits.length);
});
```

2. 刷新页面。点模型时，控制台应出现交点。点空白时，`hits.length` 应为 0。
3. 若总是点不中，或点中的位置偏上、偏下，先检查 `pointer.y` 前面有没有负号，再检查矩形是不是 canvas 的 `getBoundingClientRect()`。
4. 第三个参数 `true` 表示递归检查子物体。glTF 的网格通常在子节点上，不递归会点不中。

#### 要学习的地方

- [Picking](https://threejs.org/manual/#picking)。带走：鼠标坐标怎样变成射线，以及交点列表怎样使用。
- API：[Raycaster](https://threejs.org/docs/pages/Raycaster.html)。带走：`setFromCamera` 和 `intersectObjects`。
- [WebGL Picking](https://webgl2fundamentals.org/webgl/lessons/webgl-picking.html) 的 **Clicking on an Object**。只读原理。带走：原生拾取也可以靠射线或颜色缓冲。本周用 Three.js 的射线。

### 块 3 · 周六，约 4–5 小时：选中反馈

#### 正文

glTF 往往是一组嵌套 mesh。点击到的 `object` 可能是子网格。反馈可以画在这个子网格上。若你想选中整件产品，沿着 `parent` 走到你加载时的根节点。测验第 3 题允许你选其中一种，但要点空白会清掉。

高亮用材质的 `emissive` 做一个可见变化即可。换材质时保存原材质引用，取消选中时设回去，避免越点越亮。

HTML 叠在 canvas 上，用普通 DOM。不要把文字画进纹理。命中时显示网格名字；点空白时取消高亮并清空文字。

第 7 周的加载、包围盒、阴影、resize 都保留。

#### 操作手册

1. 在页面上加一块说明：

```html
<p id="status">加载中</p>
<p id="picked">未选中</p>
```

2. 保存当前选中的 mesh 和它原来的 emissive：

```js
const picked = document.querySelector("#picked");
let selected = null;
let savedEmissive = null;

function clearSelection() {
  if (selected && savedEmissive) {
    selected.material.emissive.copy(savedEmissive);
  }
  selected = null;
  savedEmissive = null;
  picked.textContent = "未选中";
}

function select(mesh) {
  clearSelection();
  selected = mesh;
  savedEmissive = mesh.material.emissive.clone();
  mesh.material.emissive.set(0x553311);
  picked.textContent = mesh.name || mesh.type;
}
```

3. 在点击处理里：有交点就 `select(hits[0].object)`，没有交点就 `clearSelection()`。若 `hits[0].object` 不是 mesh，沿父节点找到最近的 mesh。
4. 刷新页面。点模型，物体应高亮，文字变成网格名或类型。点空白，高亮消失，文字回到「未选中」。
5. 连续点同一个物体两次，亮度不应一次比一次高。若越点越亮，说明取消选中时没有把原来的 emissive 设回去。
6. 裁剪版可以把文字收成「已选中 / 未选中」，高亮仍要保留。

#### 要学习的地方

- 再读 [Picking](https://threejs.org/manual/#picking)。带走：命中之后怎样改可见反馈，以及空白处怎样取消。
- 示例 [webgl_geometry_terrain_raycast](https://threejs.org/examples/#webgl_geometry_terrain_raycast)。对照射线命中后的反馈。本周不要求做地形。
- [Scenegraph](https://threejs.org/manual/#scenegraph)。带走：子网格的 `parent` 链可以走回加载时的根节点。

### 块 4 · 周日，约 3 小时：按验收清单演示

#### 正文

逐条做完整版验收。时间不够，或第 7 周因春节停更、本周先补了加载时，用裁剪版，并在缓冲周补完整版。

加做的「重置相机」要记下加载完成时的相机位置和 `target`。第 11 周会把这个按钮放进产品页。

#### 操作手册

1. 按里程碑验收逐条演示：加载提示、失败提示、轨道控制、点击反馈、阴影、resize、包围盒缩放。
2. 打开控制台，确认没有持续的资源报错。
3. 试一次阻尼开和关，并指出循环里的 `controls.update()`。
4. 做文末三道测验。
5. 若做加做，在加载完成时保存 `camera.position` 和 `controls.target`，按钮按下时设回去并 `controls.update()`。6–8 小时版本不做。

#### 要学习的地方

- 本周里程碑验收清单。带走：完整版和裁剪版差在平移、网格名，不差在加载失败提示和高亮。
- 本周测验判定标准。带走：点击偏移先查 NDC 的 y 和 canvas 矩形；阻尼要每帧 `update`；子网格名字为空时你选哪一种显示方式。

## 动手练习

必做，里程碑「模型查看器」：

- 第 7 周的加载、包围盒、阴影、resize 保留。
- `OrbitControls` 以模型中心为 `target`。
- 点击：命中时高亮，并在 HTML 里显示网格名字；点空白时取消高亮并清空文字。
- HTML 叠在 canvas 上。

加做。增加一个「重置相机」按钮，回到加载完成时记录的相机位置和 `target`。

## 里程碑验收

完整版：

- 加载中有提示，失败有提示。
- 轨道控制可以旋转、缩放、平移。你试过阻尼开和关，知道开了就要每帧 `update`。
- 射线能点中模型，有可见反馈和文字；点空白会取消。
- 阴影仍在，地面能接到。
- resize 和像素比上限仍在。
- 尺寸来自包围盒，缩放是根据测量值写的。
- 控制台没有持续的资源报错。

裁剪版：可以只旋转和缩放，平移关掉。高亮反馈保留。HTML 文字可以只显示「已选中 / 未选中」，不显示网格名。

本周算做完，当且仅当完整版验收通过。时间不够，或第 7 周因春节停更、本周先补了加载时，用裁剪版，并在缓冲周补完整版。

## 测验

1. 点击位置总是偏一截，先检查什么？
2. 阻尼打开但只在 `pointerup` 时 `render` 一次，松手后为什么不再滑动？
3. 点到子网格时，`object.name` 为空很常见。你打算显示谁的名字？

**判定标准**

1. 先检查 NDC 的 `y` 有没有反号，再检查用的是不是 canvas 的矩形，而不是整页坐标。两处都对了，再查相机矩阵有没有在点击前更新。
2. 阻尼靠每帧 `controls.update()` 把剩余速度慢慢减掉。只在 `pointerup` 画一次，后面的帧没有更新，相机就停住了。
3. 可以显示被点中的那个子网格的名字；名字为空时，显示它的类型或你自己起的标签。若产品要求选中整件，就沿 `parent` 走到加载根节点，显示根节点的名字。答出你选的是哪一种，并且点空白会清掉，才算过。

## 学习材料

- 手册：[Picking Objects with the mouse](https://threejs.org/manual/#picking)
- API：[Raycaster](https://threejs.org/docs/pages/Raycaster.html)、[OrbitControls](https://threejs.org/docs/pages/OrbitControls.html)
- 示例：[misc_controls_orbit](https://threejs.org/examples/#misc_controls_orbit)、[webgl_geometry_terrain_raycast](https://threejs.org/examples/#webgl_geometry_terrain_raycast)
- 原生拾取原理（阅读）：[WebGL Picking](https://webgl2fundamentals.org/webgl/lessons/webgl-picking.html)

## 6–8 小时

裁剪版验收。重置按钮不做。
