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

### 块 1 · 周二晚上，约 2 小时：标准材质和颜色空间

`MeshStandardMaterial` 用金属度和粗糙度描述表面。金属度高时，漫反射减弱、高光带环境的颜色。粗糙度高时，高光散开。

贴图要分颜色空间：反照率（base color）在 sRGB，金属度、粗糙度这类数据在线性空间。设置以你安装版本的官方 Color Management 为准。不要从旧文章复制 `outputEncoding` 之类已经改名的字段。

### 块 2 · 周四晚上，约 2 小时：阴影贴图

阴影贴图是从灯光位置再渲染一次深度。要同时满足：

- 方向光 `castShadow = true`
- 投射物 `castShadow`
- 接收物 `receiveShadow`
- 渲染器打开 `shadowMap`

还要看灯光阴影相机的左右、上下、近、远是否包住物体。范围太大则阴影糊，范围没包住则阴影被切断。阴影贴图先用 1024。

### 块 3 · 周六，约 4 小时：加载 glTF 并测量

若这天休息，把本块移到第 8 周开头。

glTF 是运行时加载的格式，单位是米，右手系 Y-up。加载必须走 `http://` 或 `https://` 的静态服务器。

从 Khronos 示例资源的 Models 目录选一个小模型，下载到本地再加载。选文件时看体积。仓库里的 Duck 一类模型适合练加载，DamagedHelmet 一类适合看 PBR；以你克隆下来的目录为准。

加载后用 `Box3.setFromObject` 打印尺寸。若最大边不在大约 0.5 到 5 之间，整体缩放，使它落在这个范围。再设置相机的 near、far 和位置。近平面太大时，凑近模型会被裁掉。远平面与近平面相差过大时，深度精度变差。

加载过程中页面有「加载中」。失败时在页面上显示错误，不要只在网络面板里留一条红色。

### 块 4 · 周日，约 2–3 小时：阴影落地和失败路径

地面接收阴影，模型投射阴影。保留 resize 和像素比上限。故意写错一次路径，确认页面上有错误提示，再改回。做测验。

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
