# 第 9 周 · 动画与后期

回到总计划：[webgl-threejs-3month-plan.md](webgl-threejs-3month-plan.md)

- 日期：2027-02-16（周二）– 2027-02-22（周一），亚洲/上海
- 预计：10–12 小时
- 依赖：第 6 周的渲染循环。若第 7 周因春节未做完，本周先收尾第 7 周必做，再做查看器；动画只保留「用代码转一个物体」。拾取放到本周之后、第 11 周之前补完。

## 学习目标

让场景随时间变化，并知道后期处理是额外的一次或多次绘制。分清「改矩阵的动画」和「glTF 里播骨骼或关键帧」。

## 要学的内容

按学习块推进。第 6 周的循环里，立方体每帧加了固定的 `0.01`。本周改成按真实经过的时间转。第 1 周的插值和第 3 周的动画课在这里接到 Three.js。第 10 周会继续用这个按秒计算的循环测性能。第 11 周的应用只要求自转，不要求你自己实现后期。

若本周在补第 7、8 周，动画只做按秒自转，后期留到时间够的时候。

### 块 1 · 周二晚上，约 2 小时：delta 和时间

#### 正文

动画时钟用 `THREE.Clock` 或 `performance.now()` 取增量 `delta`。不要假设每帧都是 1/60 秒。

标签页切到后台时，`requestAnimationFrame` 会降频或暂停。用增量，回来时才不会按错误的步长跳。需要暂停时看 `document.hidden`，隐藏时不要白画。

自转速度用「弧度/秒」写在常量里，每帧乘 `delta`。把 `delta` 写成常数 `0.016` 时，掉帧会让动画变慢，因为真实经过的时间比你假设的长，而你每帧只转了固定的一小步。测验第 1 题问的就是变快还是变慢。

第 3 周加做已经要求用相对上一帧的增量。本周把同一条规则用到物体旋转上。

#### 操作手册

1. 打开第 8 周查看器，或第 6 周场景。复制为 `week-09`。
2. 把固定步长换成 `delta`：

```js
const clock = new THREE.Clock();
const spinSpeed = 0.6; // 弧度/秒

function frame() {
  const delta = clock.getDelta();
  if (!document.hidden) {
    model.rotation.y += spinSpeed * delta;
    controls.update();
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);
}
frame();
```

若本周还没有模型，把 `model` 换成第 6 周的立方体。

3. 刷新页面。物体应匀速转。切到别的标签页几秒再回来，速度不应突然加快一截。
4. 临时把 `delta` 改成常数 `0.016`，在开发者工具里把 CPU 降速，或同时开很多标签页。动画应变慢。看完后改回 `clock.getDelta()`。
5. 在笔记里写：速度的单位是弧度/秒。

#### 要学习的地方

- API：[Clock](https://threejs.org/docs/pages/Clock.html)。带走：`getDelta` 返回的是距上一帧的秒数。
- [WebGL Animation](https://webgl2fundamentals.org/webgl/lessons/webgl-animation.html) 的 **Don't use setInterval or setTimeout!**。带走：动画跟刷新走，时间用相邻两帧的差。
- [Creating a Scene](https://threejs.org/manual/#creating-a-scene) 的 **Animating the cube**。对照第 6 周的循环。带走：本周改的是时间步长，循环结构不变。

### 块 2 · 周四晚上，约 2 小时：改 position，还是播 clip

#### 正文

自己写的运动：改 `position`、`rotation` 或四元数。Three.js 在 `matrixAutoUpdate` 为真时，会在渲染前组合矩阵。不要每帧既改 `position` 又手写 `matrix`。

`matrixAutoUpdate = false` 之后，只改 `position`，画面不会动，因为渲染用的是 `matrix`，而它没有被更新。测验第 3 题问的就是这件事。第 6 周已经知道渲染读的是矩阵。本周要知道：默认情况下，改 `position` 会在渲染前写回矩阵。

glTF 若带动画，`gltf.animations` 里是 `AnimationClip`。`AnimationMixer` 绑在模型根上，每帧 `mixer.update(delta)`。没有动画片段的模型不要硬播，改为给它写一个缓慢自转，并在笔记里写明「该文件没有 clip」。

第 1 周说过，旋转不要默认对三个欧拉角做 `lerp`。本周自转只改绕 Y 的一个角，或者播放文件里的 clip。加做的位移动画用 `AnimationClip` 和关键帧，不用外部文件。

#### 操作手册

1. 在加载成功的回调里检查动画：

```js
let mixer = null;
if (gltf.animations.length > 0) {
  mixer = new THREE.AnimationMixer(model);
  const action = mixer.clipAction(gltf.animations[0]);
  action.play();
} else {
  console.log("该文件没有 clip，改用自转");
}
```

2. 在循环里加上：

```js
if (mixer) mixer.update(delta);
```

3. 页面上加播放/暂停按钮。暂停时调用 `action.paused = true`，再按一次设回 `false`。
4. 若你选的模型没有动画，就保留块 1 的自转，并在笔记里写「该文件没有 clip」。
5. 临时把某个物体的 `matrixAutoUpdate` 设为 `false`，再只改 `position.x`。画面应不动。看完后改回 `true`。

#### 要学习的地方

- [Animation System](https://threejs.org/manual/#animation-system) 的 **Overview**、**Animation Clips**、**Keyframe Tracks**、**Animation Mixer**、**Animation Actions**。带走：clip 是数据，mixer 负责按时间推进，action 负责播放和暂停。
- API：[AnimationMixer](https://threejs.org/docs/pages/AnimationMixer.html)。带走：`clipAction` 和 `update(delta)`。
- 示例 [webgl_animation_keyframes](https://threejs.org/examples/#webgl_animation_keyframes)。对照官方关键帧示例。加做才自己写 clip。

### 块 3 · 周六，约 4 小时：一种后期效果

#### 正文

后期处理把场景先画进一张目标纹理，再画一个全屏三角形，跑屏幕空间 shader。泛光、FXAA 都是这个结构。它至少多一次全屏绘制，分辨率越高越贵。

本周只加一种效果，官方示例里的 FXAA 或泛光都可以。做一个复选框能关掉它。关掉后，画面回到直接 `renderer.render`。

泛光作用在已经画好的整张画面上，所以它改的是屏幕上的亮部，不是某一个 mesh 的材质参数。测验第 2 题问的就是这件事。第 11 周的应用不把后期算进必做。本周要知道它贵在哪里，第 10 周测性能时才不会把它和模型本身的 draw call 混在一起。

#### 操作手册

1. 先读 [How to use Post Processing](https://threejs.org/manual/#how-to-use-post-processing) 的 **Workflow**。当前官方页给出的基础 import 是：

```js
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
```

2. 再打开 [webgl_postprocessing_unreal_bloom](https://threejs.org/examples/#webgl_postprocessing_unreal_bloom)，按该示例当前源码补上泛光那一个 pass。import 路径以你打开的示例和你安装的版本为准，不要从旧文章复制。
3. 页面上加复选框：

```html
<label><input id="post" type="checkbox" checked /> 后期</label>
```

4. 循环里按复选框选择绘制路径：

```js
const post = document.querySelector("#post");
function frame() {
  const delta = clock.getDelta();
  if (mixer) mixer.update(delta);
  controls.update();
  if (post.checked) composer.render();
  else renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
```

5. 刷新页面。打开后期时，亮部应有可见变化。关掉后，画面回到直接渲染。
6. resize 时，除了 `renderer.setSize`，还要按官方示例更新 composer 的尺寸。漏了这一步，后期画面会和窗口对不齐。
7. 6–8 小时版本只要求跑通官方示例，并在笔记里写它多画了什么。

#### 要学习的地方

- [How to use Post Processing](https://threejs.org/manual/#how-to-use-post-processing) 的 **Workflow**、**Built-in Passes**。带走：场景先画进 composer，再经过若干 pass，最后输出到屏幕。
- [Post Processing](https://threejs.org/manual/#post-processing)。带走：每个 pass 是一次额外处理。本周只开一种。
- 示例 [webgl_postprocessing_unreal_bloom](https://threejs.org/examples/#webgl_postprocessing_unreal_bloom)。带走：官方泛光示例怎样接到 `EffectComposer`。

### 块 4 · 周日，约 2–3 小时：开关对照和测验

#### 正文

开着后期、关掉后期各看一次。能说出开着时至少多画了一次全屏。做测验。

若本周在补第 7、8 周，动画只做按秒自转，后期留到时间够的时候。

#### 操作手册

1. 打开后期看一次，关掉再看一次。在笔记里写：开着时至少多了一次全屏绘制。
2. 切到后台再切回来，确认自转速度没有明显跳变。
3. 做文末三道测验。
4. 若做加做，用 `AnimationClip` 和关键帧做一个 2 秒的位移动画。6–8 小时版本不做。

#### 要学习的地方

- 本周测验参考答案。带走：常数 `delta` 在掉帧时让动画变慢；泛光改的是整张画面；关掉 `matrixAutoUpdate` 后只改 `position`，画面停在旧矩阵上。

## 动手练习

必做：

- 模型或第 6 周的立方体绕 Y 轴匀速自转，速度用弧度/秒，乘 `delta`。
- 若所选 glTF 自带动画，用 `AnimationMixer` 播放一个片段，并提供播放/暂停。没有片段就做自转，并在笔记里写明。
- 加一种后期效果，复选框能关掉。

加做。用 `AnimationClip` 和关键帧在代码里做一个 2 秒的位移动画，不用外部文件。

## 完成标准

本周算做完，当且仅当：

- 物体运动速度不随帧率变快变慢。可以把切到后台再切回来作为粗测。
- 后期效果能开关。
- 你能说出开着后期时至少多画了一次全屏。

6–8 小时周改为：自转按秒计算；后期只要求跑通官方示例，并在笔记里写它多画了什么。

## 测验

1. 把 `delta` 写成常数 `0.016`，在掉帧时动画会变快还是变慢？
2. 后期泛光为什么对「整张画面」起作用，而不是某一个 mesh 的材质？
3. `matrixAutoUpdate = false` 之后只改 `position`，画面为什么不动？

**参考答案**

1. 变慢。掉帧时两帧之间实际超过 0.016 秒，但物体仍只转了按 0.016 秒算的那一步，单位时间里转过的角度变少。
2. 泛光是后期。场景先画进一张纹理，再对这张全屏图做亮部提取和模糊。它不进入某一个 mesh 的材质计算。
3. 渲染读取的是物体的 `matrix`。`matrixAutoUpdate` 关掉后，改 `position` 不会自动写回 `matrix`，所以画面停在旧矩阵上。

## 学习材料

- [Animation System](https://threejs.org/manual/#animation-system)
- [How to use Post Processing](https://threejs.org/manual/#how-to-use-post-processing)
- [Post Processing](https://threejs.org/manual/#post-processing)
- API：[Clock](https://threejs.org/docs/pages/Clock.html)、[AnimationMixer](https://threejs.org/docs/pages/AnimationMixer.html)
- 示例：[webgl_animation_keyframes](https://threejs.org/examples/#webgl_animation_keyframes)、[webgl_postprocessing_unreal_bloom](https://threejs.org/examples/#webgl_postprocessing_unreal_bloom)
- 原生动画循环：[WebGL Animation](https://webgl2fundamentals.org/webgl/lessons/webgl-animation.html)

## 6–8 小时

只做按秒自转。`AnimationMixer` 和后期改为阅读：跑通官方 example，在笔记里写它多画了什么。第 11 周不依赖你自己实现后期。
