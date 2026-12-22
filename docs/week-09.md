# 第 9 周 · 动画与后期

回到总计划：[webgl-threejs-3month-plan.md](webgl-threejs-3month-plan.md)

- 日期：2027-02-16（周二）– 2027-02-22（周一），亚洲/上海
- 预计：10–12 小时
- 依赖：第 6 周的渲染循环。若第 7 周因春节未做完，本周先收尾第 7 周必做，再做查看器；动画只保留「用代码转一个物体」。拾取放到本周之后、第 11 周之前补完。

## 学习目标

让场景随时间变化，并知道后期处理是额外的一次或多次绘制。分清「改矩阵的动画」和「glTF 里播骨骼或关键帧」。

## 要学的内容

### 块 1 · 周二晚上，约 2 小时：delta 和时间

动画时钟用 `THREE.Clock` 或 `performance.now()` 取增量 `delta`。不要假设每帧都是 1/60 秒。

标签页切到后台时，`requestAnimationFrame` 会降频或暂停。用增量，回来时才不会按错误的步长跳。需要暂停时看 `document.hidden`，隐藏时不要白画。

自转速度用「弧度/秒」写在常量里，每帧乘 `delta`。把 `delta` 写成常数 `0.016` 时，掉帧会让动画变慢，因为真实经过的时间比你假设的长，而你每帧只转了固定的一小步。

### 块 2 · 周四晚上，约 2 小时：改 position，还是播 clip

自己写的运动：改 `position`、`rotation` 或四元数。Three.js 在 `matrixAutoUpdate` 为真时，会在渲染前组合矩阵。不要每帧既改 `position` 又手写 `matrix`。

`matrixAutoUpdate = false` 之后，只改 `position`，画面不会动，因为渲染用的是 `matrix`，而它没有被更新。

glTF 若带动画，`gltf.animations` 里是 `AnimationClip`。`AnimationMixer` 绑在模型根上，每帧 `mixer.update(delta)`。没有动画片段的模型不要硬播，改为给它写一个缓慢自转，并在笔记里写明「该文件没有 clip」。

### 块 3 · 周六，约 4 小时：一种后期效果

后期处理把场景先画进一张目标纹理，再画一个全屏三角形，跑屏幕空间 shader。泛光、FXAA 都是这个结构。它至少多一次全屏绘制，分辨率越高越贵。

本周只加一种效果，官方示例里的 FXAA 或泛光都可以。做一个复选框能关掉它。关掉后，画面回到直接 `renderer.render`。

泛光作用在已经画好的整张画面上，所以它改的是屏幕上的亮部，不是某一个 mesh 的材质参数。

### 块 4 · 周日，约 2–3 小时：开关对照和测验

开着后期、关掉后期各看一次。能说出开着时至少多画了一次全屏。做测验。

若本周在补第 7、8 周，动画只做按秒自转，后期留到时间够的时候。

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
