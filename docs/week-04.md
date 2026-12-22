# 第 4 周 · 变换、相机、深度（里程碑）

回到总计划：[webgl-threejs-3month-plan.md](webgl-threejs-3month-plan.md)

- 日期：2027-01-12（周二）– 2027-01-18（周一），亚洲/上海
- 预计：12 小时；裁剪版 8 小时
- 依赖：第 1 周的矩阵顺序，第 3 周的 attribute / uniform。
- 里程碑截止：2027-01-18。

## 学习目标

把裁剪空间里的三角形换成「世界里的物体 + 透视相机」。这是第一个里程碑：一个你能转着看的原生 WebGL2 小场景。页面不引用 Three.js。

## 要学的内容

按学习块推进。第 2、3 周的顶点直接写在 NDC 里。本周顶点改回普通的三维坐标，由三个矩阵送到裁剪空间。第 1 周的 `T * R * p` 在这里变成 `P * V * M * p`。第 5 周会在这个场景上加法线、光照和纹理，所以本周的相机、深度和 resize 要先稳定。

### 块 1 · 周二晚上，约 2 小时：三个矩阵

#### 正文

一个点要经过模型矩阵 `M`、视图矩阵 `V`、投影矩阵 `P`：

`gl_Position = P * V * M * p`

靠近 `p` 的先发生，所以顺序是：模型变换，再进相机空间，再投影。这和第 1 周「先旋转再平移写成 `T * R * p`」是同一条约定。三个矩阵可以在 JavaScript 里乘成一个 `u_matrix` 再上传，也可以分三个 uniform。分三个更方便调试，里程碑用三个。

物体绕自身转，改的是 `M`。相机绕着看，改的是 `V`。窗口宽高比和视野，改的是 `P`。测验第 1 题会再问一次：物体绕自身转应改哪一个矩阵。

本周继续用 gl-matrix，约定仍是列向量、列主序。`mat4.multiply(out, a, b)` 计算 `a * b`。若你在 shader 里写 `u_projection * u_view * u_model * vec4(a_position, 1.0)`，JavaScript 里就按同样的顺序理解，不要再把矩阵乘到向量右边。

#### 操作手册

1. 新建 `week-04`。从第 3 周复制页面骨架：canvas、WebGL2 失败提示、shader 编译检查、VAO。本周页面不安装 Three.js。
2. 安装矩阵库：

```bash
npm init -y
npm install gl-matrix
```

3. 若用 `npx serve` 不能直接从 `node_modules` 导入，改用 Vite。Three.js 官方安装页推荐的本地开发方式是：

```bash
npm install --save-dev vite
npx vite
```

`index.html` 用 `<script type="module" src="/main.js"></script>`。`main.js` 里写：

```js
import { mat4 } from "gl-matrix";
```

4. 先在控制台做一次矩阵检查，确认库能跑：

```js
const m = mat4.create();
mat4.identity(m);
console.log(m[0], m[5], m[10], m[15]);
```

5. 打开 `npx vite` 给出的地址，通常是 `http://localhost:5173`。控制台应打印四个 `1`。这一步只确认模块和服务器，还不画立方体。
6. 在 `main.js` 顶部用注释写下：`gl_Position = P * V * M * p`，靠近 `p` 的先发生。

#### 要学习的地方

- [LearnOpenGL：Coordinate Systems](https://learnopengl.com/Getting-started/Coordinate-Systems) 的 **Local space**、**World space**、**View space**、**Clip space**。带走：一个点怎样从模型坐标走到裁剪坐标。这一页是桌面 OpenGL，只看空间顺序，不要抄 C++。
- [3D Orthographic](https://webgl2fundamentals.org/webgl/lessons/webgl-3d-orthographic.html) 的 **Why is the attribute vec4 but gl.vertexAttribPointer size 3**。带走：位置 attribute 可以只传 3 个分量，shader 里再补成 `vec4`。
- [Matrix Transformations](https://threejs.org/manual/#matrix-transformations)。本周只读，不写库。带走：Three.js 以后也会用模型、视图、投影这三层。

### 块 2 · 周四晚上，约 2 小时：视图和投影

#### 正文

视图矩阵是相机世界矩阵的逆。相机在 `(0, 0, 5)` 看向原点时，物体应出现在画面中心。gl-matrix 的 `mat4.lookAt` 或 `mat4.targetTo` 都可以生成视图矩阵。本计划的相机约定与 Three.js 相同：右手系，Y 向上，相机默认在 +Z，看向 -Z。

投影矩阵负责近大远小，以及哪些东西在近平面和远平面之外被裁掉。改 `aspect` 时必须用 `canvas.clientWidth / canvas.clientHeight`。用反了，画面会扁。测验第 2 题问的就是这个数。

拉远相机时，物体应变小。这是透视，不是把模型矩阵再乘一个随便的数。你可以增大相机的 z，或者增大观察距离，然后重算视图矩阵。不要靠改立方体的缩放来假装相机拉远了。

#### 操作手册

1. 在 `main.js` 里先做出投影和视图，打印出来看数量级：

```js
import { mat4 } from "gl-matrix";

const projection = mat4.create();
const view = mat4.create();
mat4.perspective(projection, Math.PI / 4, 1, 0.1, 100);
mat4.lookAt(view, [0, 0, 5], [0, 0, 0], [0, 1, 0]);
console.log("projection", projection);
console.log("view", view);
```

2. 确认 `lookAt` 的三个参数依次是相机位置、目标点、向上方向。相机在 z = 5，目标在原点。
3. 把这两个矩阵作为 `uniform mat4` 传进 vertex shader。本周 shader 写成：

```glsl
#version 300 es
in vec3 a_position;
in vec3 a_color;
uniform mat4 u_model;
uniform mat4 u_view;
uniform mat4 u_projection;
out vec3 v_color;
void main() {
  v_color = a_color;
  gl_Position = u_projection * u_view * u_model * vec4(a_position, 1.0);
}
```

4. 上传矩阵用 `uniformMatrix4fv(location, false, matrix)`。第二个参数必须是 `false`，WebGL 不接受转置上传。
5. 先画一个放在原点、边长为 1 的立方体。相机在 `(0, 0, 5)` 时，立方体应在画面中心。若完全看不见，先把相机 z 改成 3 或 8，确认是距离问题，再查矩阵有没有传反。

#### 要学习的地方

- [3D Perspective](https://webgl2fundamentals.org/webgl/lessons/webgl-3d-perspective.html)，有中文就读 [中文页](https://webgl2fundamentals.org/webgl/lessons/zh_cn/webgl-3d-perspective.html)。再看 **Why did we move the F so far in Z (-360)?**。带走：透视里物体要放到相机前方，近大远小来自投影，不是来自把坐标直接写成 NDC。
- [3D Cameras](https://webgl2fundamentals.org/webgl/lessons/webgl-3d-camera.html) 的 **lookAt standards**。带走：视图矩阵是相机矩阵的逆，以及 `lookAt` 的参数顺序。
- [LearnOpenGL：Coordinate Systems](https://learnopengl.com/Getting-started/Coordinate-Systems) 的 **Perspective projection**。带走：近平面、远平面和视野怎样进入投影。
- [Cameras](https://threejs.org/manual/#cameras)。本周只读。带走：第 6 周的 `PerspectiveCamera` 对应的仍是投影和视图。

### 块 3 · 周六，约 4–5 小时：深度、拖拽、两个物体

#### 正文

深度缓冲记录每个像素目前最近的 `z`。`enable(DEPTH_TEST)`，并且清屏时带上 `DEPTH_BUFFER_BIT`，近处的三角形才会挡住远处的。不打开深度时，后画的永远盖住先画的，和空间位置无关。两个物体转起来之后，遮挡必须随角度变化，并且符合前后关系。这是里程碑验收的一条。

两个面几乎重合时会闪烁，这是 z-fighting：把它们分开一点，或收紧近远平面的比值。本周两个物体不要放在同一个位置。

鼠标拖拽本周只做简化版：水平拖改绕 Y 的角度，垂直拖改绕 X 的角度，用这两个角度更新相机位置。不要在这一周写完整的轨迹球。松手后画面停在该角度。第 8 周再用 Three.js 的 `OrbitControls`。

立方体本周可以用 8 个顶点，或直接用 36 个顶点。索引放到第 5 周。再画第二个体：平移开的另一个立方体，或三根不同颜色的轴。裁剪版用一个立方体加三根颜色轴。

#### 操作手册

1. 立方体可以用 36 个顶点，每个面两个三角形，每个顶点带一种颜色。下面是生成函数，六个面颜色不同，便于看出旋转：

```js
function cubeVertices() {
  const faces = [
    { n: [0, 0, 1], c: [0.9, 0.3, 0.2], q: [[-0.5,-0.5, 0.5],[ 0.5,-0.5, 0.5],[ 0.5, 0.5, 0.5],[-0.5, 0.5, 0.5]] },
    { n: [0, 0,-1], c: [0.2, 0.6, 0.9], q: [[ 0.5,-0.5,-0.5],[-0.5,-0.5,-0.5],[-0.5, 0.5,-0.5],[ 0.5, 0.5,-0.5]] },
    { n: [0, 1, 0], c: [0.3, 0.8, 0.4], q: [[-0.5, 0.5, 0.5],[ 0.5, 0.5, 0.5],[ 0.5, 0.5,-0.5],[-0.5, 0.5,-0.5]] },
    { n: [0,-1, 0], c: [0.9, 0.8, 0.2], q: [[-0.5,-0.5,-0.5],[ 0.5,-0.5,-0.5],[ 0.5,-0.5, 0.5],[-0.5,-0.5, 0.5]] },
    { n: [1, 0, 0], c: [0.7, 0.3, 0.8], q: [[ 0.5,-0.5, 0.5],[ 0.5,-0.5,-0.5],[ 0.5, 0.5,-0.5],[ 0.5, 0.5, 0.5]] },
    { n: [-1,0, 0], c: [0.2, 0.8, 0.8], q: [[-0.5,-0.5,-0.5],[-0.5,-0.5, 0.5],[-0.5, 0.5, 0.5],[-0.5, 0.5,-0.5]] },
  ];
  const data = [];
  for (const face of faces) {
    const [a, b, c, d] = face.q;
    for (const p of [a, b, c, a, c, d]) data.push(...p, ...face.c);
  }
  return new Float32Array(data);
}
```

每个顶点 6 个 float：`x, y, z, r, g, b`。stride 是 `6 * 4`，颜色 offset 是 `3 * 4`。`drawArrays(TRIANGLES, 0, 36)`。

2. 第二个立方体共用同一份几何，只改模型矩阵。例如第一个在原点，第二个平移到 `(1.6, 0, 0)`：

```js
const modelA = mat4.create();
const modelB = mat4.create();
mat4.fromTranslation(modelB, [1.6, 0, 0]);
```

3. 打开深度，并在每帧清颜色和深度：

```js
gl.enable(gl.DEPTH_TEST);
gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
```

4. 拖拽用简化相机。距离先固定为 6：

```js
let yaw = 0.6;
let pitch = 0.3;
let dragging = false;
let lastX = 0;
let lastY = 0;
canvas.addEventListener("pointerdown", (e) => {
  dragging = true;
  lastX = e.clientX;
  lastY = e.clientY;
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener("pointermove", (e) => {
  if (!dragging) return;
  yaw += (e.clientX - lastX) * 0.01;
  pitch += (e.clientY - lastY) * 0.01;
  pitch = Math.max(-1.2, Math.min(1.2, pitch));
  lastX = e.clientX;
  lastY = e.clientY;
  draw();
});
canvas.addEventListener("pointerup", () => { dragging = false; });
```

5. 每帧用角度更新相机位置，再 `lookAt` 原点：

```js
const radius = 6;
const eye = [
  radius * Math.cos(pitch) * Math.sin(yaw),
  radius * Math.sin(pitch),
  radius * Math.cos(pitch) * Math.cos(yaw),
];
mat4.lookAt(view, eye, [0, 0, 0], [0, 1, 0]);
```

6. 刷新页面。拖动时两个立方体应绕着转，并且一个挡住另一个时，挡住的关系随角度变化。松手后画面停住。
7. 若后画的立方体永远盖住先画的，检查有没有 `enable(DEPTH_TEST)`，以及清屏有没有带上深度位。
8. 加做的网格地面用 `LINES`。6–8 小时版本不做。

#### 要学习的地方

- [LearnOpenGL：Coordinate Systems](https://learnopengl.com/Getting-started/Coordinate-Systems) 的 **Z-buffer**。带走：深度测试比较的是每个像素当前最近的深度，清屏时要清深度。
- [Visualizing the Camera](https://webgl2fundamentals.org/webgl/lessons/webgl-visualizing-the-camera.html)。带走：相机位置、目标和画面之间的关系。本周用它检查拖拽后物体有没有翻。
- [3D Perspective](https://webgl2fundamentals.org/webgl/lessons/webgl-3d-perspective.html)。带走：拉远之后物体变小，是投影的结果。

### 块 4 · 周日，约 3 小时：resize、像素比、验收

#### 正文

`resize` 要同时做这些事：按 CSS 尺寸乘 `Math.min(devicePixelRatio, 2)` 设置绘图缓冲，调用 `viewport`，更新投影的 `aspect`，再画一帧。把窗口拉成窄条，物体不变形；在高分屏上边缘不发糊。

像素比先封顶为 2。只改 CSS、不改绘图缓冲，画面会糊。原因也写在总计划的「常见坑」里。第 2 周已经见过「只改 CSS」的变形。本周把绘图缓冲和投影宽高比一起改对。

按下面的验收清单逐条演示。6–8 小时周用裁剪版。

#### 操作手册

1. 把 resize 写成一个函数，并在窗口变化时调用：

```js
function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.floor(canvas.clientWidth * dpr);
  const height = Math.floor(canvas.clientHeight * dpr);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  gl.viewport(0, 0, canvas.width, canvas.height);
  mat4.perspective(
    projection,
    Math.PI / 4,
    canvas.clientWidth / canvas.clientHeight,
    0.1,
    100,
  );
  draw();
}
window.addEventListener("resize", resize);
```

2. 注意 `aspect` 用的是 CSS 尺寸的比，不是绘图缓冲的比。两者在像素比不为 1 时数值相同，但语义上应使用 `clientWidth / clientHeight`。
3. 把窗口拉窄。立方体不应被拉扁。
4. 在页面上临时显示 `canvas.width`、`canvas.height` 和 `devicePixelRatio`。高分屏上，绘图缓冲应大于 CSS 尺寸，但像素比不超过 2。确认后可以留着这行字，也可以删掉。
5. 按里程碑验收逐条演示。完整版全部满足才算通过。裁剪版用一个立方体加三根颜色轴，其余条款不变。
6. 做文末三道测验。

#### 要学习的地方

- [Resizing the Canvas](https://webgl2fundamentals.org/webgl/lessons/webgl-resizing-the-canvas.html) 的 **Use clientWidth and clientHeight**、**Handling devicePixelRatio and Zoom**。带走：绘图缓冲跟 CSS 尺寸和像素比走，投影的宽高比跟显示比例走。
- [Responsive Design](https://threejs.org/manual/#responsive) 的 **Handling HD-DPI displays**、**HD-DPI: Limiting maximum drawing buffer size**。本周只读。带走：第 6 周会用 `setPixelRatio` 做同一件事，上限仍是 2。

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
