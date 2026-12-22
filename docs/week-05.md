# 第 5 周 · 光照、纹理与索引网格

回到总计划：[webgl-threejs-3month-plan.md](webgl-threejs-3month-plan.md)

- 日期：2027-01-19（周二）– 2027-01-25（周一），亚洲/上海
- 预计：10–12 小时
- 依赖：第 4 周的立方体、相机和深度。

## 学习目标

在原生 WebGL2 里给物体加上 Lambert 方向光和一张贴图，并用索引把立方体的顶点数据改干净。页面仍不使用 Three.js。

## 要学的内容

### 块 1 · 周二晚上，约 2 小时：方向光和法线

方向光只有方向、没有位置。单位法线 `n` 与指向光源的单位方向 `l` 点积，再夹到不小于 0，就是漫反射强度。环境项是一个小常数，避免背光面纯黑。本周不做高光。高光留到 Three.js 的材质里，用现成模型看。

法线是方向，不是点。非均匀缩放后，不能把法线直接乘模型矩阵。正确的是乘模型矩阵左上 3×3 的逆转置。如果只用均匀缩放，可以先乘 3×3，并在注释里写明这个限制。

### 块 2 · 周四晚上，约 2 小时：24 个顶点和索引

立方体若要每个面一种法线，就不能 8 个顶点共用。三个面交于一角时，法线各不相同，所以光照立方体通常是 24 个顶点（6 面 × 4）。

索引 buffer 使用 `ELEMENT_ARRAY_BUFFER`。两个三角形可以共用一条边的顶点。绘制用 `drawElements`，索引类型用 `UNSIGNED_SHORT`。立方体应画出 12 个三角形。

### 块 3 · 周六，约 4 小时：纹理

纹理是一张采样图。图片原点在左上，WebGL 纹理原点在左下，所以常设置 `UNPACK_FLIP_Y_WEBGL`。

纹理要等图片 `onload` 之后再上传。绑定纹理单元，并在 `uniform` 里传入单元编号。这两步缺一，采样结果会是黑或未定义。

贴图用你自己画的一张小图，或一张本地 PNG，放在服务器能访问的路径。继续用本地静态服务器，不要用 `file://`。

### 块 4 · 周日，约 2–3 小时：接到第 4 周的场景上

保留第 4 周的相机拖拽和 resize。旋转时，亮暗应随法线变化，而不是整块一起变色。贴图要能看清。然后做测验。

## 动手练习

必做：

- 立方体改为 24 顶点 + 索引。每个面一种法线。旋转时亮暗随法线变化。
- 一盏方向光，参数用 uniform：方向、颜色、环境强度。
- 至少一个面，或整个立方体，采样一张 2D 纹理。颜色乘以光照。
- 保留第 4 周的相机拖拽和 resize。

加做。读点光源一课，把方向光换成一个绕立方体转的点光源。衰减用一个简单的距离公式即可，不必做成物理单位。

## 完成标准

本周算做完，当且仅当：

- 旋转时背光面和朝光面亮度不同。
- 贴图能看清，不是纯黑。6–8 小时周把贴图视为加做，这一条改为「每个面有稳定的明暗」。
- 索引画出来的三角形数量正确，立方体是 12 个三角形。
- 页面仍不使用 Three.js。

## 测验

1. 8 个顶点的立方体为什么做不好逐面法线？
2. `n·l` 为负时，本周的 Lambert 公式输出什么？
3. 图片加载完成前就 `drawElements`，贴图会是什么情况？

**参考答案**

1. 一个角被三个面共用。三个面的法线不同，一个顶点只能存一个法线，光照就会在角上被平均，面不再是平的明暗。
2. 夹到不小于 0 之后是 0。该面只剩环境项，不会出现负的光。
3. 纹理还没上传，采样结果是黑或未定义。应在 `onload` 里上传，再允许绘制用这张图。

## 学习材料

- [Directional Lighting](https://webgl2fundamentals.org/webgl/lessons/webgl-3d-lighting-directional.html)
- [Point Lighting](https://webgl2fundamentals.org/webgl/lessons/webgl-3d-lighting-point.html)
- [Textures](https://webgl2fundamentals.org/webgl/lessons/webgl-3d-textures.html)
- [Indexed Vertices](https://webgl2fundamentals.org/webgl/lessons/webgl-indexed-vertices.html)
- [LearnOpenGL：Basic Lighting](https://learnopengl.com/Lighting/Basic-Lighting)（概念；API 仍是桌面 OpenGL）
- [MDN：Lighting in WebGL](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/Tutorial/Lighting_in_WebGL)
- [MDN：Using textures in WebGL](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/Tutorial/Using_textures_in_WebGL)

## 6–8 小时

方向光加一种颜色即可，贴图改为加做。索引和 24 顶点保留，这是后面看 glTF 网格的基础。
