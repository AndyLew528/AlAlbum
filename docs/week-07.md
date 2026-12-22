# 第 7 周 · 材质、阴影与 glTF

回到总计划：[webgl-threejs-3month-plan.md](webgl-threejs-3month-plan.md)

- 日期：2027-02-02（周二）– 2027-02-08（周一），亚洲/上海
- 预计：10–12 小时
- 依赖：第 6 周的场景能 resize，光照看得见。
- 春节：2027-02-06 是本周周六。可以休息并顺延。规则见总计划文首，也写在下面。

## 学习目标

换成会反射环境的标准材质，打开阴影贴图，并用 `GLTFLoader` 加载一个现成模型。用包围盒看模型到底有多大，再决定缩放和相机。

## 春节顺延

2027 年春节是公历 2 月 6 日，落在本周周六。那一周可以休息。休息的话：第 8 周先把本周必做收尾，查看器只做裁剪版；完整版查看器放到第 9 周初或缓冲周。第 11 周开始前，本周必做必须已经通过。

## 要学的内容

按学习块推进。第 6 周的立方体是你用 `BoxGeometry` 建的。本周换成文件里的网格，并让地面接到阴影。第 5 周你已经知道纹理要等加载完成，也知道颜色和光照要分开。本周多了两件事：颜色空间，以及从灯光再画一次深度。第 8 周的查看器建立在本周能稳定加载、能量出尺寸的模型上。

### 块 1 · 周二晚上，约 2 小时：标准材质和颜色空间

#### 正文

`MeshStandardMaterial` 用金属度和粗糙度描述表面。金属度高时，漫反射减弱、高光带环境的颜色。粗糙度高时，高光散开。第 5 周的 Lambert 只算漫反射和环境光。标准材质多出来的高光，是你在现成模型上看到「塑料」和「金属」差别的原因。本周不必自己写高光公式，但要能说出金属度和粗糙度各自改了什么。

贴图要分颜色空间：反照率（base color）在 sRGB，金属度、粗糙度这类数据在线性空间。设置以你安装版本的官方 Color Management 为准。不要从旧文章复制 `outputEncoding` 之类已经改名的字段。测验第 3 题要求你打开官方页核对，不要凭记忆判亮暗。

第 6 周若只给立方体设了 `color`，本周加载模型后，模型自带的材质通常已经是标准材质。你要做的是确认贴图颜色看起来正常，而不是先改一堆编码字段。

#### 操作手册

1. 打开第 6 周项目，或复制为 `week-07`。继续用 `npx vite`。
2. 在场景里临时加一个球，用来看标准材质：

```js
const ball = new THREE.Mesh(
  new THREE.SphereGeometry(0.4, 32, 16),
  new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 1, roughness: 0.2 }),
);
ball.position.set(-1.6, 0, 0);
scene.add(ball);
```

3. 再加一个 `metalness: 0`、`roughness: 0.8` 的球。刷新页面。两个球的高光应明显不同。
4. 打开你安装版本的 [Color Management](https://threejs.org/manual/#color-management)，读 **Roles of color spaces** 和 **Common mistakes**。在笔记里写：base color 贴图按哪一条规则处理。
5. 本块结束时，场景里可以先留着第 6 周的立方体。模型加载放到块 3。

#### 要学习的地方

- [Color Management](https://threejs.org/manual/#color-management) 的 **What is a color space?**、**Roles of color spaces**、**Input color space**、**Working color space**、**Output color space**、**Common mistakes**。带走：哪类贴图是颜色，哪类贴图是数据，以及旧字段名不要照抄。
- [Textures](https://threejs.org/manual/#textures)。带走：Three.js 加载贴图之后，颜色空间仍要按官方页设置。
- [Material Table](https://threejs.org/manual/#material-table)。加做才细看。带走：Standard 和 Phong 的使用场合差异。

### 块 2 · 周四晚上，约 2 小时：阴影贴图

#### 正文

阴影贴图是从灯光位置再渲染一次深度。要同时满足：

- 方向光 `castShadow = true`
- 投射物 `castShadow`
- 接收物 `receiveShadow`
- 渲染器打开 `shadowMap`

还要看灯光阴影相机的左右、上下、近、远是否包住物体。范围太大则阴影糊，范围没包住则阴影被切断。阴影贴图先用 1024。

第 4 周的深度测试决定「谁挡住谁」。阴影是另一张深度图：从灯光看过去，被挡住的地方就是影子。少开一个开关，缺的那一块就不会出现。测验第 1 题按三个开关分别问。

#### 操作手册

1. 打开阴影，并加一块地面：

```js
renderer.shadowMap.enabled = true;

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(8, 8),
  new THREE.MeshStandardMaterial({ color: 0x888888 }),
);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.5;
ground.receiveShadow = true;
scene.add(ground);

light.castShadow = true;
light.shadow.mapSize.set(1024, 1024);
cube.castShadow = true;
```

2. 方向光的阴影相机默认范围可能包不住你的物体。先打印或在笔记里记下，再按物体大小改：

```js
light.shadow.camera.left = -4;
light.shadow.camera.right = 4;
light.shadow.camera.top = 4;
light.shadow.camera.bottom = -4;
light.shadow.camera.near = 0.5;
light.shadow.camera.far = 20;
light.shadow.camera.updateProjectionMatrix();
```

3. 刷新页面。地面上应能看见立方体的影子。
4. 依次关掉灯的 `castShadow`、立方体的 `castShadow`、地面的 `receiveShadow`，每次只关一个，看影子怎样消失。看完后全部打开。
5. 若影子被切成一块，扩大阴影相机范围。若影子很糊，先确认 `mapSize` 是 1024，再缩小范围，让它刚好包住物体。

#### 要学习的地方

- [Shadows](https://threejs.org/manual/#shadows)。带走：渲染器、灯光、投射物、接收物四处都要打开，以及阴影相机范围怎样影响清晰度和切断。
- 示例 [webgl_shadowmap](https://threejs.org/examples/#webgl_shadowmap)。对照官方示例里阴影是否落在地面上。本周以你自己的页面为准。

### 块 3 · 周六，约 4 小时：加载 glTF 并测量

#### 正文

若这天休息，把本块移到第 8 周开头。

glTF 是运行时加载的格式，单位是米，右手系 Y-up。加载必须走 `http://` 或 `https://` 的静态服务器。第 5 周的贴图已经要求本地服务器。模型文件同样不能用 `file://` 打开。

从 Khronos 示例资源的 Models 目录选一个小模型，下载到本地再加载。选文件时看体积。仓库里的 Duck 一类模型适合练加载，DamagedHelmet 一类适合看 PBR；以你克隆下来的目录为准。不要把整个仓库都拷进项目。

加载后用 `Box3.setFromObject` 打印尺寸。若最大边不在大约 0.5 到 5 之间，整体缩放，使它落在这个范围。再设置相机的 near、far 和位置。近平面太大时，凑近模型会被裁掉。远平面与近平面相差过大时，深度精度变差。测验第 2 题要求先打印包围盒，不要先连续试缩放。

加载过程中页面有「加载中」。失败时在页面上显示错误，不要只在网络面板里留一条红色。

#### 操作手册

1. 打开 [glTF-Sample-Assets 的 Models 目录](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models)，选一个小模型。把该模型文件夹下载到 `week-07/public/models/`，或 Vite 能访问的 `models/`。
2. 页面上加状态文字：

```html
<p id="status">加载中</p>
```

3. 按你安装版本的文档导入加载器。当前官方页给出的写法是：

```js
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const status = document.querySelector("#status");
const loader = new GLTFLoader();
loader.load(
  "./models/Duck/glTF/Duck.gltf",
  (gltf) => {
    const model = gltf.scene;
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    console.log("size", size.x, size.y, size.z);
    const maxSide = Math.max(size.x, size.y, size.z);
    if (maxSide > 0 && (maxSide < 0.5 || maxSide > 5)) {
      model.scale.setScalar(1 / maxSide);
    }
    scene.add(model);
    status.textContent = "加载完成";
  },
  undefined,
  (error) => {
    status.textContent = "加载失败";
    console.error(error);
  },
);
```

路径按你实际下载的文件夹改。上面的 Duck 路径只是示例，以你本地目录为准。

4. 刷新页面。先应看到「加载中」，然后模型出现，「加载完成」。控制台打印宽高深。
5. 若模型只有一个小点或大到看不见，先看打印的尺寸，再按最大边缩放。不要先连续试 `0.01`、`100`。
6. 把相机 near 设小一点，例如 `0.1`，far 按场景大小设，例如 `100`。改完后调用 `camera.updateProjectionMatrix()`。
7. 若模型有多个文件，例如 `.gltf` 加 `.bin` 加贴图，这些文件都要放在服务器能访问的相对路径上。缺一个文件时，页面应显示失败，而不是只在控制台报错。

#### 要学习的地方

- [Load a .GLTF file](https://threejs.org/manual/#load-gltf)。带走：加载器怎样把文件变成 `gltf.scene`，以及为什么要放到场景里。
- [Loading 3D Models](https://threejs.org/manual/#loading-3d-models)。带走：官方示例的 import 路径是 `three/addons/loaders/GLTFLoader.js`。以你安装版本的页面为准。
- API：[GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html)。带走：`load` 的成功回调和失败回调。
- [Khronos glTF](https://www.khronos.org/gltf/)。带走：glTF 是运行时格式，单位是米。
- [Load an .OBJ file](https://webgl2fundamentals.org/webgl/lessons/webgl-load-obj.html)。只读。带走：文件解析和上传 buffer 是两步。不必做完 OBJ。

### 块 4 · 周日，约 2–3 小时：阴影落地和失败路径

#### 正文

地面接收阴影，模型投射阴影。保留 resize 和像素比上限。故意写错一次路径，确认页面上有错误提示，再改回。做测验。

模型加载进来之后，要遍历它的网格，给需要的 mesh 打开 `castShadow`。只给根节点设一次不够，因为真正绘制的是子网格。

#### 操作手册

1. 在加载成功的回调里打开模型阴影：

```js
model.traverse((obj) => {
  if (obj.isMesh) {
    obj.castShadow = true;
    obj.receiveShadow = true;
  }
});
```

2. 刷新页面。地面上应能看见模型的影子。
3. 把加载路径临时改成一个不存在的文件，刷新。页面上应出现「加载失败」。改回正确路径，确认模型重新出现。
4. 拉窄窗口。模型和阴影仍在，比例不变形。像素比上限仍是 2。
5. 做文末三道测验。第 3 题打开 Color Management 核对后再写答案。

#### 要学习的地方

- 回到 [Shadows](https://threejs.org/manual/#shadows) 和你的页面。带走：模型的子网格也要 `castShadow`。
- 本周测验的判定标准。带走：三个阴影开关各自缺了会看不到什么；尺寸先看包围盒；base color 的颜色空间按官方页核对。

## 动手练习

必做：

- 加载一个本地小模型。
- 加载中有提示，失败有可见提示。
- 打印包围盒，按测量值缩放。
- 地面接阴影，模型投阴影。
- 保留 resize 和像素比上限。

加做。同一页面再放一个 `MeshStandardMaterial` 的球体，金属度 1、粗糙度 0.2，用来对比模型表面。读 Material Table，能说出 Standard 和 Phong 的使用场合差异即可。

## 完成标准

本周算做完，当且仅当：

- 刷新后模型出现，且尺寸是你量过的。
- 地面上能看见阴影。
- 断网或路径写错时，页面有错误提示。
- 控制台没有持续刷屏的纹理错误。

## 测验

1. 阴影三个开关（灯、物体投射、物体接收）少一个，分别会看不到什么？
2. 模型加载进来只有一个小点，先打印哪个数？
3. base color 贴图按数据纹理去解释，画面通常会偏亮还是偏暗？以官方颜色管理页的规则核对你的判断。

**判定标准**

1. 灯没有 `castShadow`：这盏灯不产生阴影。物体没有 `castShadow`：这个物体不投下影子。地面没有 `receiveShadow`：影子落不到地面上。三处都开了仍没有影子时，再查渲染器的 `shadowMap` 和阴影相机范围。
2. 先打印包围盒尺寸，也就是 `Box3.setFromObject` 得到的宽高深。不要先连续试 `0.01`、`100` 这类缩放。
3. 不要凭记忆判亮暗。打开你安装版本的 Color Management，核对该贴图应使用的颜色空间。若把本应是 sRGB 的 base color 当成线性数据，画面通常会偏暗或发灰。以官方页的规则为准，答出「我按哪一条规则核对的」才算过。

## 学习材料

- [Loading 3D Models](https://threejs.org/manual/#loading-3d-models)
- [Load a .GLTF file](https://threejs.org/manual/#load-gltf)
- [Shadows](https://threejs.org/manual/#shadows)
- [Color Management](https://threejs.org/manual/#color-management)
- [Textures](https://threejs.org/manual/#textures)
- [Material Table](https://threejs.org/manual/#material-table)
- API：[GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html)
- 示例：[webgl_loader_gltf](https://threejs.org/examples/#webgl_loader_gltf)、[webgl_shadowmap](https://threejs.org/examples/#webgl_shadowmap)
- 格式说明从 [Khronos glTF](https://www.khronos.org/gltf/) 进入；仓库：[KhronosGroup/glTF](https://github.com/KhronosGroup/glTF)
- 示例模型：[glTF-Sample-Assets 的 Models 目录](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models)
- 原生加载网格的对照阅读：[Load an .OBJ file](https://webgl2fundamentals.org/webgl/lessons/webgl-load-obj.html)（知道「文件解析和上传 buffer 是两步」即可，不必做完 OBJ）

## 6–8 小时

加载、包围盒、一盏阴影方向光。球体对比跳过。
