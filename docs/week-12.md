# 第 12 周 · 复盘、作品整理与选修

回到总计划：[webgl-threejs-3month-plan.md](webgl-threejs-3month-plan.md)

- 日期：2027-03-09（周二）– 2027-03-15（周一），亚洲/上海
- 预计：8–10 小时；裁剪版 4–6 小时
- 依赖：第 11 周的应用能按 README 跑起来。
- 缓冲周 2027-03-16 至 2027-03-22 不排新内容，说明在本文末尾。

## 学习目标

用总计划里的三条完成标准给自己打分，补上最弱的一条，把作品整理成可以给别人看的状态。选修只挑选，不在本周做完。

## 要学的内容

按学习块推进。前 11 周是按主题往前学。本周回头检查：你能不能脱离教程改一处，并把第 11 周的应用整理成可以给别人看的状态。缓冲周只补没通过的里程碑，不在本周提前开始。

### 块 1 · 周二晚上，约 2 小时：三条标准限时检查

#### 正文

复盘看的是能不能脱离教程改一处。三条标准每条答「能」才算通过：

1. 把 Three.js 的 `import` 全部删掉，你仍能在 2 小时内改出一个旋转的、深度正确的彩色物体，并口头讲清数据怎么进 GPU。
2. 给你一个没见过的小型 glTF，你能在 2 小时内放进场景、调到看得见、能旋转、能点中，并处理加载失败。
3. 你能把「每个物体一个 Mesh」改成 `InstancedMesh`，用 `renderer.info.render.calls` 证明 draw call 下降，并说明阴影和像素比为什么贵。

每条用几句话记下：通过或没通过，卡在哪。

第 1 条回到第 4、5 周。第 2 条回到第 7、8 周。第 3 条回到第 10 周。限时是为了看你是否真的会做，不是为了再读一遍教程。

#### 操作手册

1. 打开总计划里的三条完成标准，确认和上面三条一致。
2. 给自己计时。第 1 条可以新开一个小页面，不要打开第 11 周的 Three.js 应用来改。
3. 第 2 条从 [glTF-Sample-Assets 的 Models 目录](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models) 另选一个你没用过的小模型，放进第 11 周应用的副本里试。不要改原应用，先在副本上做。
4. 第 3 条用第 10 周的对比页，或在副本里把重复物体改成 `InstancedMesh`，并在 `render` 之后读 `calls`。
5. 每条结束后立刻写三行：通过或没通过、卡在哪、对应第几周。

#### 要学习的地方

- 总计划里的三条完成标准。带走：本周打分只看这三条，不另加新标准。
- [WebGL2 What's New](https://webgl2fundamentals.org/webgl/lessons/webgl2-whats-new.html) 的 **Vertex Array Objects are always available**。第 1 条若写原生页面，用来核对你有没有把 WebGL1 写法混进来。
- 第 4 周、第 7 周、第 8 周、第 10 周的验收清单。带走：没通过时，补习位置要写到具体哪一周的哪一条。

### 块 2 · 周四晚上，约 2 小时：只补最弱的一条

#### 正文

没通过的那条，在剩余时间里只补这一条。两条都没过：先补原生 WebGL，也就是第 4 周验收；再补加载，也就是第 7–8 周裁剪版。

挑一个小改动现场做：换一个 glTF、改灯光颜色、把像素比从 2 改成 1，并说明帧时间和画面的差别。做不动的那一块，就是缓冲周要补的。

本周不要三条一起重做。最弱的一条补上之后，另外两条保持原样，避免把已经通过的部分改坏。

#### 操作手册

1. 从块 1 的三行记录里选出最弱的一条。
2. 若第 1 条最弱，打开第 4 周项目，按第 4 周验收再演示一遍。缺深度就先补深度，缺 resize 就先补 resize。
3. 若第 2 条最弱，打开第 7、8 周的裁剪版验收：加载、失败提示、旋转、点击高亮。
4. 若第 3 条最弱，打开第 10 周对比页，重新记下 200 个 mesh 和 1 个 `InstancedMesh` 的 `calls`。
5. 再做一个小改动。例如把第 11 周应用的像素比从 2 改成 1，看边缘和流畅度的差别，然后改回 2。把你看到的差别写进笔记。
6. 仍做不动的那一块，写进缓冲周清单。

#### 要学习的地方

- 你最弱那一条对应的周文档。带走：只重读那一周的操作手册和验收，不新开主题。
- [Responsive Design](https://threejs.org/manual/#responsive) 的 **HD-DPI: Limiting maximum drawing buffer size**。若小改动选了像素比，用这一节核对上限为什么是 2。

### 块 3 · 周六，约 3 小时：整理作品

#### 正文

README 补上版本号、运行步骤、预算和已知限制。版本号以 `package.json` 或 import 的构建为准。删掉调试用的死代码和写错路径的测试。

把 12 周的练习按周留在文件夹里。第 11 周应用是对外的那个。前面的周次是作业，不要混成一个无法运行的大文件。

可以留一张桌面宽度下的截图，或一段短操作说明。

第 11 周已经要求 README 能让别人跑起来。本周补上版本号，并确认预算和已知限制还在。

#### 操作手册

1. 打开第 11 周的 `package.json`，把 `three` 的版本号抄进 README。
2. 确认 README 仍有安装、启动、打开地址、预算和已知限制。
3. 删掉故意写错的模型路径、临时的 `console.log`，以及已经不用的后期开关。
4. 检查文件夹：`week-01` 到 `week-11` 各自能按当周说明打开。第 11 周是对外作品。
5. 若方便，留一张桌面宽度截图，或写五步操作说明：打开、等待加载、拖动、点击、重置相机。
6. 加做才给第 4 周原生场景写 15 行说明。6–8 小时版本不做。

#### 要学习的地方

- 第 11 周 README 和验收清单。带走：对外作品以这一份为准。
- [Useful Links](https://threejs.org/manual/#useful-links)、[FAQ](https://threejs.org/manual/#faq)。整理时若遇到版本或路径问题，先查这两页。

### 块 4 · 周日，约 2 小时：测验和选修选择

#### 正文

做完三道测验。若三条标准已通过且还有时间，从选修里只选一个方向，读入门那一页并跑一个官方示例。6–8 小时方案到此停止，选修不看。

选修只挑选。本周不要求做出作品。没选的方向写成「以后」。

#### 操作手册

1. 合上前面的周文档，先答测验第 1 题：写出 `gl_Position` 的矩阵顺序。
2. 打开第 11 周应用，在 `render` 之后读 `calls`，再答第 2 题。
3. 第 3 题只选一个选修方向，或写「本阶段不选」。
4. 若进入选修，只打开下面列出的入门页，并跑一个官方示例。不要在本周开始做选修作品。

#### 要学习的地方

- 本周测验判定标准。带走：矩阵顺序必须是 `P * V * M * p`；draw call 的最大头要用你读到的数字说明；选修只选一个。
- 若选 Shader： [The Book of Shaders](https://thebookofshaders.com/?lan=ch) 的目录，以及手册 [Debugging GLSL](https://threejs.org/manual/#debugging-glsl)、[Using Shadertoy shaders](https://threejs.org/manual/#shadertoy)。带走：这是画面方向，本周只看入门。
- 若选 React Three Fiber： [r3f.docs.pmnd.rs](https://r3f.docs.pmnd.rs/) 首页。带走：它管理的仍是 Three.js 场景图。前提是你会 React。
- 若选物理：手册 [Physics](https://threejs.org/manual/#physics)。带走：本周只读介绍。
- 若看到 WebGPU：手册 [WebGPURenderer](https://threejs.org/manual/#webgpurenderer)。带走：12 周主线是 WebGL2，缓冲周不改换主线。

## 动手练习

必做：

- 三条标准各做一次限时检查，并写下结果。
- 只补最弱的一条。
- README 含版本号、运行步骤、预算和已知限制。
- 练习按周分开放。

加做，仍然属于整理，不算选修。给第 4 周的原生场景写 15 行说明：attribute、uniform、三矩阵、深度、resize 各在哪。

## 完成标准

本周算做完，当且仅当：

- 三条标准都有书面结果。
- 至少两条通过。未通过的那条有具体补习位置：第几周的哪条验收。
- 第 11 周 README 含版本号和运行步骤。

三条都通过时，这条自然满足。

## 测验

1. 不看第 4 周代码，你能否写出 `gl_Position` 的矩阵顺序？
2. 你的应用里，draw call 的最大头是模型本身，还是你加的装饰？
3. 选修方向里，哪一个和你接下来要做的页面有关？其余的明确写成「以后」。

**判定标准**

1. 应写出 `gl_Position = P * V * M * p`，并说明靠近 `p` 的先发生：先模型，再视图，再投影。写反顺序不算过。
2. 打开你的应用，在 `render` 之后读 `renderer.info.render.calls`。对照模型自身的网格数和你额外加的物体。答出最大头是哪一类，并给出你看到的数字。
3. 只选一个方向，并写一句它和你下一件要做的页面有什么关系。没选的方向写成「以后」。6–8 小时方案可以写「本阶段不选」。

## 选修

默认每周 10–12 小时的人，若三条标准已通过且还有时间，可以从下面选一个方向。本周只读介绍，不要求做出作品。

- Shader 深入。从 [The Book of Shaders](https://thebookofshaders.com/?lan=ch) 的目录按顺序看，练片元着色的函数图形。Three.js 侧用 `ShaderMaterial`，手册 [Debugging GLSL](https://threejs.org/manual/#debugging-glsl)、[Using Shadertoy shaders](https://threejs.org/manual/#shadertoy)。这是画面方向。
- React Three Fiber。文档首页 [r3f.docs.pmnd.rs](https://r3f.docs.pmnd.rs/)，仓库 [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber)。前提是你会 React。它管理的仍是 Three.js 场景图，第 6–8 周的概念直接用得上。
- 物理。先读 Three.js 手册 [Physics](https://threejs.org/manual/#physics)。之后若要自己接库，看 [Rapier](https://rapier.rs/) 或 [cannon-es](https://github.com/pmndrs/cannon-es)。
- 再往后才看 WebGPU。手册有 [WebGPURenderer](https://threejs.org/manual/#webgpurenderer)。12 周的主线是 WebGL2。WebGPU 的绑定模型和 shader 语言都不同，不要在缓冲周改换主线。

## 学习材料

- 回头查缺时，只用前面各周已经列过的官方页。
- 手册 [Useful Links](https://threejs.org/manual/#useful-links) 和 [FAQ](https://threejs.org/manual/#faq)
- [WebGL2 What's New](https://webgl2fundamentals.org/webgl/lessons/webgl2-whats-new.html)，用来核对你有没有把 WebGL1 写法混进来

## 6–8 小时

只做打分、补最弱的一条、整理 README。选修不看。

## 缓冲周（2027-03-16 – 2027-03-22）

这一周不是新课，不单独成文档。

只补还没通过的里程碑或三条总标准：

- 第 4 周原生小场景，截止日本是 2027-01-18
- 第 8 周模型查看器。若第 7 周因春节休息，完整版可以放到这里，但第 11 周开始前裁剪版必须已经通过
- 第 11 周产品展示应用，截止日本是 2027-03-08

不要在缓冲周新开 WebGPU、物理或引擎源码。选修作品也不在这一周开始。
