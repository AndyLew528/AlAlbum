# 第 6 周 · 用 Three.js 重做同一场景

回到总计划：[webgl-threejs-3month-plan.md](webgl-threejs-3month-plan.md)

- 日期：2027-01-26（周二）– 2027-02-01（周一），亚洲/上海
- 预计：10–12 小时
- 依赖：第 5 周的场景你能讲清。没有这个对照，Three.js 的 API 会变成一串需要背的名字。

## 学习目标

用 Three.js 的场景图重做第 5 周的构图：两个立方体或一个立方体加轴、一盏方向光、一张贴图、拖拽观察、resize。写一页对照，把库的对象映射回 WebGL 概念。

## 要学的内容

按学习块推进。第 5 周你亲手写了 shader、attribute、uniform、矩阵和纹理上传。本周这些步骤仍在发生，只是改由 Three.js 调用。第 7 周会在这个场景上加载 glTF 和阴影，所以本周的安装、场景图、光照、贴图和 resize 要先稳定。

### 块 1 · 周二晚上，约 2 小时：库仍然在调用 WebGL

#### 正文

Three.js 仍在调用 WebGL。`WebGLRenderer` 帮你编译 shader、上传 buffer、设置 uniform。`BufferGeometry` 的 attribute 就是你第 3 周手写的那些数组。`Mesh` 把几何和材质绑在一起。你在第 2 周写的 `drawArrays`，对应到本周渲染循环里的 `renderer.render(scene, camera)`。

`MeshStandardMaterial` 或 `MeshPhongMaterial` 会生成包含光照的 shader。你不再自己写 `n·l`，但法线和灯光方向的意义没有变。第 5 周的 Lambert 是漫反射加环境光。`MeshStandardMaterial` 还会考虑金属度和粗糙度，第 7 周再细看。本周先让方向光和环境光把立方体照亮。

按官方 Installation 和 Setup 装定一个版本。import 路径以你安装的版本为准。装好之后，把版本号记在笔记里。后面几周都用这一个项目，不要每周重装一个不同的大版本。

#### 操作手册

1. 新建文件夹 `week-06`。按官方安装页创建最小项目。
2. 安装 Node.js 之后，在该目录执行：

```bash
npm install --save three
npm install --save-dev vite
```

3. 新建 `index.html`：

```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <title>第 6 周 · Three.js</title>
    <style>
      html, body { margin: 0; height: 100%; }
      canvas { display: block; }
    </style>
  </head>
  <body>
    <script type="module" src="/main.js"></script>
  </body>
</html>
```

4. 新建 `main.js`，先只创建渲染器并清成深色：

```js
import * as THREE from "three";

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
camera.position.set(0, 0, 5);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setClearColor(0x14161c);
document.body.appendChild(renderer.domElement);

function resize() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
resize();
renderer.render(scene, camera);
window.addEventListener("resize", resize);
```

5. 启动：

```bash
npx vite
```

6. 打开 `http://localhost:5173`。页面应是深色。若是空白且控制台报模块错误，确认 `main.js` 的 import 路径和你安装的 three 版本一致。
7. 在笔记里写下 `package.json` 里的 `three` 版本。

#### 要学习的地方

- [Installation](https://threejs.org/manual/#installation) 的 **Project structure**、**Option 1: Install with NPM and a build tool**。带走：`npm install --save three`、`npm install --save-dev vite`、`npx vite`，以及页面空白表示环境已经就绪。
- [Setup](https://threejs.org/manual/#setup)。带走：本手册后续示例默认的文件放法。
- [Fundamentals](https://threejs.org/manual/#fundamentals) 的 **es6 modules, three.js, and folder structure**。带走：为什么用模块和本地开发服务器。
- API：[WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html)。本块只查 `setSize`、`setPixelRatio`、`render`。

### 块 2 · 周四晚上，约 2 小时：场景图和相机

#### 正文

场景图用 `Object3D` 的父子关系代替你手写的矩阵乘法。子对象的 `matrix` 是相对父对象的，`matrixWorld` 才是世界矩阵。关系是：

`matrixWorld = parent.matrixWorld * matrix`

这和「靠近向量的先发生」是同一件事：先做局部变换，再做父变换。第 4 周你自己乘 `M`。本周把立方体放进场景，渲染器读取 `matrixWorld`。测验第 1 题会问：旋转父节点时，子节点为什么跟着转。

相机的 `matrixWorldInverse` 就是视图矩阵。改了 `aspect`、`fov`、近远平面之后，必须调用 `PerspectiveCamera.updateProjectionMatrix()`。第 4 周你重算 `mat4.perspective`。本周改 `camera.aspect` 之后若不更新投影矩阵，物体会被拉扁。

#### 操作手册

1. 在 `main.js` 里加一个立方体，确认场景图能画出来：

```js
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshStandardMaterial({ color: 0xd98b59 });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);
scene.add(new THREE.AmbientLight(0xffffff, 0.2));
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(2, 3, 4);
scene.add(light);
```

2. 把渲染放进循环，并让立方体慢慢转，确认画面在更新：

```js
function frame() {
  cube.rotation.y += 0.01;
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
frame();
```

第 9 周会把 `0.01` 改成按秒计算。本周先确认循环能跑。

3. 在控制台打印：

```js
console.log(cube.matrixWorld.elements);
```

4. 对照第 4 周：这 16 个数就是世界矩阵，列主序。你应能指出它相当于当时的 `M`，若物体没有父节点的额外变换。
5. 故意把 `camera.aspect = width / height` 后面的 `updateProjectionMatrix()` 注释掉，拉宽窗口。物体应被拉扁。看完后把这一行加回去。

#### 要学习的地方

- [Scenegraph](https://threejs.org/manual/#scenegraph)。带走：父子关系怎样合成世界矩阵。
- [Creating a Scene](https://threejs.org/manual/#creating-a-scene) 的 **Creating the scene**、**Rendering the scene**、**Animating the cube**。带走：场景、相机、渲染器、网格怎样接到一起。
- API：[Scene](https://threejs.org/docs/pages/Scene.html)、[PerspectiveCamera](https://threejs.org/docs/pages/PerspectiveCamera.html)。本块查 `add` 和 `updateProjectionMatrix`。
- [WebGL2 Scene Graph](https://webgl2fundamentals.org/webgl/lessons/webgl-scene-graph.html)。只读概念。带走：原生场景图也是在乘矩阵，Three.js 没有换一套数学。

### 块 3 · 周六，约 4 小时：重做场景

#### 正文

按官方创建场景的步骤搭页面。立方体用 `BoxGeometry`。地面或第二个体用另一个 mesh。方向光用 `DirectionalLight`，再加很弱的环境光，避免背光纯黑。贴图用 `TextureLoader` 加载第 5 周那张图。

观察方式本周可以先手动改 `camera.position` 并 `lookAt` 原点。轨道控件放到第 8 周。你可以把第 4 周的简化拖拽搬过来：拖动时改 yaw 和 pitch，再更新 `camera.position`，然后 `camera.lookAt(0, 0, 0)`。

渲染循环：`requestAnimationFrame` 里 `renderer.render(scene, camera)`。

resize：`renderer.setPixelRatio(Math.min(devicePixelRatio, 2))`，`setSize`，更新 `camera.aspect` 和投影矩阵。读官方 Responsive Design。这和第 4 周的像素比上限是同一条规则。

#### 操作手册

1. 把第 5 周的 `checker.png` 复制到 `week-06` 能访问的路径，例如项目根目录或 `public/`。
2. 加载贴图，并加第二个体：

```js
const loader = new THREE.TextureLoader();
loader.load("./checker.png", (texture) => {
  cube.material.map = texture;
  cube.material.needsUpdate = true;
});

const cubeB = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshStandardMaterial({ color: 0x4c8fd9 }),
);
cubeB.position.x = 1.6;
scene.add(cubeB);
```

3. 若贴图发黑或报跨域错误，确认页面是 `http://localhost:5173` 打开的，并且图片路径能直接在浏览器里访问。
4. 加上与第 4 周相同的简化拖拽。拖动时更新相机位置并 `lookAt` 原点，然后继续渲染循环。松手后画面停在该角度。
5. 刷新页面。两个立方体、方向光、贴图都应看得见。拉窄窗口，物体不变形。
6. 加做才写 `ShaderMaterial`。6–8 小时版本不做。

#### 要学习的地方

- [Primitives](https://threejs.org/manual/#primitives)。带走：`BoxGeometry` 对应你第 5 周手写的立方体网格。
- [Materials](https://threejs.org/manual/#materials)、[Lights](https://threejs.org/manual/#lights)、[Textures](https://threejs.org/manual/#textures)。带走：材质、灯光、贴图分别对应第 5 周的哪一段 shader 和哪一次纹理上传。
- [Responsive Design](https://threejs.org/manual/#responsive) 的 **Handling HD-DPI displays**、**HD-DPI: Limiting maximum drawing buffer size**。带走：`setPixelRatio` 的上限仍是 2。
- API：[DirectionalLight](https://threejs.org/docs/pages/DirectionalLight.html)、[MeshStandardMaterial](https://threejs.org/docs/pages/MeshStandardMaterial.html)、[Texture](https://threejs.org/docs/pages/Texture.html)。

### 块 4 · 周日，约 2–3 小时：对照笔记

#### 正文

写对照笔记，每行一句，至少覆盖 geometry attribute、材质里的颜色和贴图、灯光、`matrixWorld`、`render` 一次对应的绘制。并说明哪几件事第 5 周是你自己做的，现在由渲染器做了。在控制台打印一个 mesh 的 `matrixWorld`，指出它相当于第 4 周的世界矩阵。

这份笔记是第 6 周的完成标准之一。没有对照，后面加载模型和后期处理时，你只能记住函数名，讲不清它们在管线里做了什么。

#### 操作手册

1. 新建 `week-06/notes.md`，至少写这五行：
   - `BoxGeometry` 的 position / normal / uv attribute，对应第 5 周的三个 attribute。
   - `MeshStandardMaterial` 的 `color` 和 `map`，对应第 5 周的表面颜色和纹理采样。
   - `DirectionalLight` 对应第 5 周的 `u_lightDir` 和 `u_lightColor`。
   - `mesh.matrixWorld` 对应第 4 周的世界矩阵。
   - `renderer.render` 一次会按场景里的物体发出绘制，对应你以前手写的 `drawElements`。
2. 再补一句：编译 shader、上传 buffer、设置深度测试，第 5 周是你写的，现在由 `WebGLRenderer` 做。
3. 打开控制台，确认你打印过 `matrixWorld`。
4. 做文末三道测验。

#### 要学习的地方

- 回到 [Fundamentals](https://threejs.org/manual/#fundamentals) 和你的对照笔记。带走：你能把本周画面上的每个对象指回第 3 到第 5 周的一个 WebGL 概念。
- [Uniform Types](https://threejs.org/manual/#uniform-types) 和 [ShaderMaterial](https://threejs.org/docs/pages/ShaderMaterial.html)。加做才读。带走：自定义 shader 仍然接收模型矩阵和法线矩阵。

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
