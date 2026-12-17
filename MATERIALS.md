# 地宫实时材质与贴图来源

这些材质用于秦陵地宫的艺术复原，表面的颜色、风化和氧化程度均为视觉推演。建筑与器物的底色来自模型参数和绘制纹样，贴图提供颗粒、起伏和磨损。所有纹理随页面一起提供，游览时无需访问素材网站。

## 实物表面的参考纹理

以下五组纹理来自 [Poly Haven](https://polyhaven.com/license)，按 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) 发布。每组包含三张 1024 × 1024 JPEG 文件，保留原始数据。文件名以资源标识开头，后接 `_Diffuse.jpg`、`_arm.jpg` 和 `_nor_gl.jpg`。彩色图按 sRGB 解码，遮蔽、粗糙度和 OpenGL 切线法线按线性数据读取。文件存放在 [docs/media](docs/media)。

| 资源 | 作者 | 地宫中的用途 |
| --- | --- | --- |
| [clay_plaster](https://polyhaven.com/a/clay_plaster) | Amal Kumar | 以黏土颗粒模拟陶胎，叠加颜料、底漆及局部剥落 |
| [dark_wood](https://polyhaven.com/a/dark_wood) | Dimitrios Savva 拍摄，Rico Cilliers 拼接，Dario Barresi 烘焙 | 裸木和漆木的木理。漆层削弱纹理起伏，边缘磨损处显露木胎 |
| [sandstone_cracks](https://polyhaven.com/a/sandstone_cracks) | Rob Tuytel | 柱础和台座的裂隙、砂粒及明暗起伏 |
| [smooth_concrete_floor](https://polyhaven.com/a/smooth_concrete_floor) | Dimitrios Savva | 取磨光表面的擦痕、颗粒及粗糙度，模拟青灰铺地磨耗。原素材为现代地坪，未据此判断秦代建材 |
| [red_plaster_weathered](https://polyhaven.com/a/red_plaster_weathered) | Amal Kumar | 彩绘墙面和星象画底的灰泥颗粒与缺损 |

## 项目内生成的纹理

[生成脚本](src/craftMaps.mjs) 使用固定种子生成四组可平铺的程序纹理。每组有两张 512 × 512 PNG。文件名分别以 `_surface.png` 和 `_nor_gl.png` 结尾。第一张图的红色通道保存相对反射率，绿色通道保存粗糙度，蓝色通道保存该工艺的分布信息。第二张图根据同一表面的高度变化生成切线法线。运行展页时直接读取文件。

| 文件前缀 | 对应表面 | 表面特征 |
| --- | --- | --- |
| qin_cast | 铸铜 | 铸孔、修整痕、青绿色氧化层，凹处更容易堆积，凸处较亮 |
| qin_foil | 金饰 | 较浅的锤痕和摩擦亮斑，局部露出下层铜色 |
| qin_jade | 玉饰 | 云絮状纹理、细脉和抛光表面 |
| qin_silk | 棺内织锦 | 经纱和纬纱交错产生的起伏与不同宽度的反光 |

开发者可在项目根目录运行 `node src/craftMaps.mjs` 重新生成这八张 PNG，建议使用 Node.js 22.2 或更高版本。该命令会覆盖同名纹理，常规构建无需执行。

[材质定义](src/surfaces.js) 将曲面上的三组投影按未扰动的平滑法线加权，先把各方向的法线变换到相同空间再融合，以减轻圆弧表面的纹理接缝。漆画与陶俑沿用各自的绘制纹样和颜色。表面凹凸决定摩擦和积尘的分布，随后同步改变底色、粗糙度、金属度和法线细节。光照与材质通过 [Three.js 材质扩展](src/finishes.js) 组合。
