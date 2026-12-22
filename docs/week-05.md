# 第 5 周 · 光照、纹理与索引网格

回到总计划：[webgl-threejs-3month-plan.md](webgl-threejs-3month-plan.md)

- 日期：2027-01-19（周二）– 2027-01-25（周一），亚洲/上海
- 预计：10–12 小时
- 依赖：第 4 周的立方体、相机和深度。

## 学习目标

在原生 WebGL2 里给物体加上 Lambert 方向光和一张贴图，并用索引把立方体的顶点数据改干净。页面仍不使用 Three.js。

## 要学的内容

按学习块推进。第 4 周的立方体靠每个面一种颜色来区分朝向。本周改成法线和灯光决定明暗，并给表面贴一张图。第 1 周的点积和叉积在这里第一次进入画面。第 6 周会用 Three.js 重做同一类构图，所以本周要能讲清：法线从哪来，光照在哪一段 shader 里算，纹理怎样采样。

### 块 1 · 周二晚上，约 2 小时：方向光和法线

#### 正文

方向光只有方向、没有位置。单位法线 `n` 与指向光源的单位方向 `l` 点积，再夹到不小于 0，就是漫反射强度。环境项是一个小常数，避免背光面纯黑。本周不做高光。高光留到 Three.js 的材质里，用现成模型看。

第 1 周已经算过：两个单位向量的点积等于夹角余弦。`n·l` 为负时，光在背面，Lambert 把这一项当作 0。测验第 2 题会再问一次。

法线是方向，不是点。非均匀缩放后，不能把法线直接乘模型矩阵。正确的是乘模型矩阵左上 3×3 的逆转置。如果只用均匀缩放，可以先乘 3×3，并在注释里写明这个限制。本周立方体若只做旋转和平移，没有非均匀缩放，可以先用模型矩阵的左上 3×3 变换法线，再归一化。

旋转物体时，亮暗应随法线变化。整块一起变色，说明法线没有进 shader，或者光照仍在用第 4 周写死的面颜色。

#### 操作手册

1. 复制 `week-04` 为 `week-05`。保留相机拖拽、深度、resize 和像素比上限。
2. 先在 fragment shader 里写 Lambert，法线暂时由顶点传入。把第 4 周的颜色 varying 换成法线：

```glsl
#version 300 es
in vec3 a_position;
in vec3 a_normal;
uniform mat4 u_model;
uniform mat4 u_view;
uniform mat4 u_projection;
out vec3 v_normal;
void main() {
  v_normal = mat3(u_model) * a_normal;
  gl_Position = u_projection * u_view * u_model * vec4(a_position, 1.0);
}
```

```glsl
#version 300 es
precision highp float;
in vec3 v_normal;
uniform vec3 u_lightDir;
uniform vec3 u_lightColor;
uniform float u_ambient;
out vec4 outColor;
void main() {
  vec3 n = normalize(v_normal);
  vec3 l = normalize(u_lightDir);
  float diffuse = max(dot(n, l), 0.0);
  vec3 color = vec3(0.85, 0.55, 0.35) * (u_ambient + diffuse) * u_lightColor;
  outColor = vec4(color, 1.0);
}
```

3. 在 JavaScript 里上传三个 uniform。`u_lightDir` 是指向光源的方向，例如 `[0.4, 0.8, 0.5]`。`u_ambient` 先用 `0.15`。
4. 这一步若立方体还是 36 个顶点，每个面的四个角可以先共用该面的法线。块 2 再改成 24 顶点和索引。
5. 拖动相机或旋转物体。朝光的面应更亮，背光的面应更暗，但不是纯黑。若所有面一样亮，先检查 `a_normal` 有没有启用，再检查 `u_lightDir` 有没有传进去。

#### 要学习的地方

- [Directional Lighting](https://webgl2fundamentals.org/webgl/lessons/webgl-3d-lighting-directional.html) 的 **Introducing Normals**、**Alternatives to mat3(u_worldInverseTranspose) * a_normal**。带走：法线是方向，以及非均匀缩放时为什么要用逆转置。
- [LearnOpenGL：Basic Lighting](https://learnopengl.com/Lighting/Basic-Lighting) 的 **Ambient lighting**、**Diffuse lighting**、**Normal vectors**、**Calculating the diffuse color**。带走：环境项和漫反射怎样加在一起。**Specular Lighting** 本周不看。这一页是桌面 OpenGL，不要抄 C++。
- [MDN：Lighting in WebGL](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/Tutorial/Lighting_in_WebGL)。概念可以对照。shader 若仍是 WebGL1 写法，以本周的 `#version 300 es` 为准。

### 块 2 · 周四晚上，约 2 小时：24 个顶点和索引

#### 正文

立方体若要每个面一种法线，就不能 8 个顶点共用。三个面交于一角时，法线各不相同，所以光照立方体通常是 24 个顶点（6 面 × 4）。测验第 1 题问的就是这件事。一个角上的顶点若只存一个法线，三个面的光照会在角上被平均，面不再是平的明暗。

索引 buffer 使用 `ELEMENT_ARRAY_BUFFER`。两个三角形可以共用一条边的顶点。绘制用 `drawElements`，索引类型用 `UNSIGNED_SHORT`。每个面 4 个顶点、2 个三角形，六个面一共 12 个三角形，索引数量是 36。第 4 周用 36 个顶点重复写角点。本周用 24 个顶点和 36 个索引，画出同样的 12 个三角形。

`ELEMENT_ARRAY_BUFFER` 的绑定记在 VAO 上。设置索引时先绑定你的 VAO，再绑定索引 buffer。绘制时绑定 VAO，然后 `drawElements`。

#### 操作手册

1. 按面写出 24 个顶点。每个顶点 8 个 float：`x, y, z, nx, ny, nz, u, v`。`u, v` 留给块 3。

```js
function litCube() {
  const faces = [
    { n: [0, 0, 1], q: [[-0.5,-0.5, 0.5],[ 0.5,-0.5, 0.5],[ 0.5, 0.5, 0.5],[-0.5, 0.5, 0.5]] },
    { n: [0, 0,-1], q: [[ 0.5,-0.5,-0.5],[-0.5,-0.5,-0.5],[-0.5, 0.5,-0.5],[ 0.5, 0.5,-0.5]] },
    { n: [0, 1, 0], q: [[-0.5, 0.5, 0.5],[ 0.5, 0.5, 0.5],[ 0.5, 0.5,-0.5],[-0.5, 0.5,-0.5]] },
    { n: [0,-1, 0], q: [[-0.5,-0.5,-0.5],[ 0.5,-0.5,-0.5],[ 0.5,-0.5, 0.5],[-0.5,-0.5, 0.5]] },
    { n: [1, 0, 0], q: [[ 0.5,-0.5, 0.5],[ 0.5,-0.5,-0.5],[ 0.5, 0.5,-0.5],[ 0.5, 0.5, 0.5]] },
    { n: [-1,0, 0], q: [[-0.5,-0.5,-0.5],[-0.5,-0.5, 0.5],[-0.5, 0.5, 0.5],[-0.5, 0.5,-0.5]] },
  ];
  const uv = [[0, 0], [1, 0], [1, 1], [0, 1]];
  const vertices = [];
  const indices = [];
  faces.forEach((face, f) => {
    face.q.forEach((p, i) => {
      vertices.push(...p, ...face.n, ...uv[i]);
    });
    const o = f * 4;
    indices.push(o, o + 1, o + 2, o, o + 2, o + 3);
  });
  return {
    vertices: new Float32Array(vertices),
    indices: new Uint16Array(indices),
  };
}
```

2. 上传索引：

```js
const indexBuffer = gl.createBuffer();
gl.bindVertexArray(vao);
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
```

3. attribute 改为：位置 size 3、offset 0；法线 size 3、offset `3 * 4`；纹理坐标 size 2、offset `6 * 4`；stride 都是 `8 * 4`。
4. 绘制改成：

```js
gl.drawElements(gl.TRIANGLES, 36, gl.UNSIGNED_SHORT, 0);
```

5. 刷新页面。立方体仍应是六个面，旋转时明暗随法线变化。若某个面缺了一角，先打印 `indices.length`，确认是 36。

#### 要学习的地方

- [Indexed Vertices](https://webgl2fundamentals.org/webgl/lessons/webgl-indexed-vertices.html)。带走：索引怎样让两个三角形共用顶点，以及 `drawElements` 和 `drawArrays` 的差别。
- 回到第 1 周对叉积的笔记。带走：一个面的法线可以由两条边叉乘得到。本周立方体的法线已经按面写好，你应能说出它们和叉积方向一致。

### 块 3 · 周六，约 4 小时：纹理

#### 正文

纹理是一张采样图。图片原点在左上，WebGL 纹理原点在左下，所以常设置 `UNPACK_FLIP_Y_WEBGL`。不翻转时，贴图会上下颠倒。

纹理要等图片 `onload` 之后再上传。绑定纹理单元，并在 uniform 里传入单元编号。这两步缺一，采样结果会是黑或未定义。测验第 3 题问的是：图片加载完成前就绘制，贴图会怎样。

贴图用你自己画的一张小图，或一张本地 PNG，放在服务器能访问的路径。继续用本地静态服务器，不要用 `file://`。非 2 的幂的图片在 WebGL2 里可以采样，但仍要设置合适的过滤和包裹方式。本周用 `CLAMP_TO_EDGE` 和 `LINEAR` 即可。

颜色乘以光照。贴图提供表面颜色，Lambert 提供明暗。只贴图、不算光照时，旋转不会改变亮暗。只算光照、不贴图时，6–8 小时版本可以接受，完整版要能看清贴图。

#### 操作手册

1. 在 `week-05` 里放一张图，例如 `public/checker.png`，或与 `index.html` 同级的 `checker.png`。图上最好有能看出方向的图案，例如棋盘格加一个角标。
2. 在 fragment shader 里采样，并乘上光照：

```glsl
#version 300 es
precision highp float;
in vec3 v_normal;
in vec2 v_uv;
uniform vec3 u_lightDir;
uniform vec3 u_lightColor;
uniform float u_ambient;
uniform sampler2D u_texture;
out vec4 outColor;
void main() {
  vec3 n = normalize(v_normal);
  vec3 l = normalize(u_lightDir);
  float diffuse = max(dot(n, l), 0.0);
  vec3 albedo = texture(u_texture, v_uv).rgb;
  vec3 color = albedo * (u_ambient + diffuse) * u_lightColor;
  outColor = vec4(color, 1.0);
}
```

vertex shader 增加 `in vec2 a_uv` 和 `out vec2 v_uv`，并写 `v_uv = a_uv`。

3. 等图片加载后再创建纹理：

```js
const image = new Image();
image.onload = () => {
  const texture = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.useProgram(program);
  gl.uniform1i(gl.getUniformLocation(program, "u_texture"), 0);
  draw();
};
image.onerror = () => {
  msg.textContent = "贴图加载失败";
};
image.src = "./checker.png";
```

4. 用本地服务器打开页面。立方体表面应能看清图案，并且朝光面更亮。
5. 若贴图是黑的，按顺序查：图片有没有 `onload`，纹理单元有没有绑到 0，uniform 有没有写成 0，路径能不能在浏览器里直接打开这张图。
6. 若图案上下颠倒，确认设置了 `UNPACK_FLIP_Y_WEBGL`。

#### 要学习的地方

- [Textures](https://webgl2fundamentals.org/webgl/lessons/webgl-3d-textures.html) 的 **UVs vs. Texture Coordinates**、**Non Power of 2 Images**。带走：UV 怎样对应到图片，以及非 2 的幂图片要注意的过滤和包裹。
- [MDN：Using textures in WebGL](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/Tutorial/Using_textures_in_WebGL)。步骤可以对照。上传和采样的 WebGL2 写法以本周手册为准。
- [Shaders and GLSL](https://webgl2fundamentals.org/webgl/lessons/webgl-shaders-and-glsl.html) 的 **Textures in Fragment Shaders**。带走：`sampler2D` 是 uniform，采样发生在 fragment shader。

### 块 4 · 周日，约 2–3 小时：接到第 4 周的场景上

#### 正文

保留第 4 周的相机拖拽和 resize。旋转时，亮暗应随法线变化，而不是整块一起变色。贴图要能看清。第二个物体可以继续用纯色加光照，也可以同样贴图。页面仍不使用 Three.js。

加做才把方向光换成点光源。点光源有位置，光线方向随表面点变化。本周必做不要求这一步。

#### 操作手册

1. 拖动相机转一圈。确认每个面的明暗会变，贴图跟着面走，没有滑到别的面上。
2. 拉窄窗口。比例仍正确，贴图不发糊到看不清图案。像素比上限仍是 2。
3. 在代码里指出：法线在哪个 attribute，灯光方向在哪个 uniform，纹理在哪个纹理单元。
4. 做文末三道测验。
5. 若做加做，读 [Point Lighting](https://webgl2fundamentals.org/webgl/lessons/webgl-3d-lighting-point.html)，把方向光换成一个绕立方体转的点光源。衰减用一个简单的距离公式即可。6–8 小时版本不做贴图，也不做点光源。

#### 要学习的地方

- 回到 [Directional Lighting](https://webgl2fundamentals.org/webgl/lessons/webgl-3d-lighting-directional.html) 的 **Introducing Normals**，对照你页面上旋转时的明暗。带走：你能指出画面上哪一块是朝光面。
- 本周测验参考答案。带走：8 个顶点做不好逐面法线；`n·l` 为负时输出 0；图片没加载完就绘制时贴图是黑或未定义。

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
