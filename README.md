# 骊山初照 · 秦始皇帝陵园

[地宫入口](https://jflin19990707.github.io/lishan/#tomb) · [俯瞰山河](https://jflin19990707.github.io/lishan/#tomb/overview) · [棺椁剖视](https://jflin19990707.github.io/lishan/#tomb/cutaway) · [一号俑坑](https://jflin19990707.github.io/lishan/#pit) · [二号铜车马](https://jflin19990707.github.io/lishan/#bronze) · [地表游览](https://jflin19990707.github.io/lishan/#walk) · [展览首页](https://jflin19990707.github.io/lishan/)

[![主墓室的文献推想，俯瞰棺椁与山川](docs/media/chamber.jpg)](https://jflin19990707.github.io/lishan/#tomb/overview)

主墓室尚未发掘。这里将《史记》里的天文、地理、宫观百官和随葬器物分成 12 个观察点。俯瞰与剖视采用虚拟机位，走动后回到地面。点「位置与尺度」可比较两种物探解释，详见[考据与差异](考据.md)。

[拖动查看六组同机位画面对照](https://jflin19990707.github.io/lishan/compare/) · [漆木外椁](https://jflin19990707.github.io/lishan/#tomb/4) · [水银江海](https://jflin19990707.github.io/lishan/#tomb/3) · [礼器](https://jflin19990707.github.io/lishan/#tomb/11)

## 材质与光照

地宫首次打开时加载约 6.4 MiB 的本地材质贴图。木纹和石面按米铺设。漆木、青铜、玉饰和陶俑分别设定粗糙度、凹凸和磨损。铜器表面的明暗取自粗糙金属纹理，铜绿、光泽和颜色由程序重建。漆椁的双凤、云气纹、铺首和织锦是设计推演。

程序在主室内采样一次环境反射。水银另用镜像相机渲染星顶、梁柱和灯火，停步时复用反射画面。灯光采用局部照明近似。支持浮点渲染的设备会增加接触阴影、光晕和高光压缩。地表步行也加入夯土层次、木纹、雨痕和建筑阴影。此次更新只涉及实时展页。

## 地下展区

键盘 WASD 或触屏摇杆移动，拖动环视。点观察点或按空格切换机位。滚轮调整视野，H 切换净览，双击复位。主室、一号坑东段与铜车马展台分别建模。展区切换不表示地理上的连通。

## 地表游览

| 操作 | 用法 |
| --- | --- |
| 移动 | 用 WASD 或触屏左侧的摇杆行走。按住 Shift 或点「疾行」加速 |
| 环视 | 拖动视角，滚轮调整跟随距离。按 V 切换第一、第三人称 |
| 导览 | 点底部地名自动步行。按空格启停导览，用 WASD 或摇杆随时接管 |
| 全景 | 在东阙或寝殿前庭按 E 看 360° 全景，按 Esc 返回原处 |
| 自选起点 | 进入三维沙盘，选择地点，点「从这里起步」 |

建议使用支持 WebGL 2 和 DecompressionStream 的新版浏览器。首次进入步行场景会加载约 10 MB 的三维数据。影片、全景图和图集按需加载。

## 复原范围

场景以秦代陵园地表为题材。两重城垣及门址依公开考古材料概化，封土采用现存尺度。建筑形制、色彩、植被、人物服饰和导览路线含艺术推想。北门位置和形制已按勘探资料修订，影片、静帧和两张全景沿用原版。地下场景采用独立的解释性模型。具体依据可在展页右上角「复原考据」查看，链接见 [资料清单](src/sources.json)。

## 本地运行

仓库包含网页源代码和可直接托管的静态文件。预览时在仓库根目录运行以下命令，浏览器打开 [本地展页](http://127.0.0.1:8080/)。

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory docs
```

修改 `src/` 后运行 `npm ci` 和 `npm run build`，将生成的 `docs/app.js` 一同提交。GitHub Pages 使用 main 分支下的 `docs/`。运行 `npm run offline` 可生成单文件离线版 Lishan.html。HTML 和样式位于 `docs/index.html`，模型、图像、影片及通行网格位于 `docs/media/`。

- `src/tomb.js` 构建主室，`src/casket.js` 和 `src/relief.js` 分别构建棺椁与水银山河，`src/officials.js` 和 `src/birds.js` 生成文官俑与水禽，`src/below.js` 负责地下漫游。
- `src/finishes.js` 和 `src/optics.js` 负责地宫表面和成像，`src/walkfinish.js` 负责步行场景的表面细节。
- `src/pit.js` 和 `src/pitSculpt.js` 生成一号坑局部，`src/bronze.js` 生成二号铜车马。
- `src/journey.js`、`src/route.js` 处理行走、镜头、路线和通行检测。
- `src/traveler.js` 生成人物和动作。
- `src/walkscene.js`、`src/walksky.js`、`src/ranges.js`、`src/foliage.js` 绘制建筑、地形、天空和植被。
- `src/exhibit.js` 连接步行、沙盘、全景、图集和短片。

## 资料与致谢

建模流程参考 [Edinburgh Through the Lens](https://github.com/w1379/Edinburgh-Through-the-Lens)。场景以 Blender Python 建模，影片与全景使用 Cycles 渲染。实时展页使用 [Three.js](docs/THREE-LICENSE.txt)。

远山地形经裁切与重采样，取自 [Mapzen Terrain Tiles](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)。SRTM and GMTED2010 data courtesy of the U.S. Geological Survey.

地宫的材质分层、环境光与镜面反射参考 [Afterlight · Piscine des Ormes](https://afterlight-piscine-des-ormes.openai.chatgpt.site/) 的公开实现。模型与着色程序为本项目独立制作。纹理采用 Poly Haven 的 [CC0 授权](https://polyhaven.com/license)，使用 1K 颜色、OpenGL 法线及 ARM 合并贴图。

- [Dark Wood](https://polyhaven.com/a/dark_wood) · Dario Barresi、Dimitrios Savva、Rico Cilliers
- [Slate Floor](https://polyhaven.com/a/slate_floor) · Dimitrios Savva
- [Rust Coarse 01](https://polyhaven.com/a/rust_coarse_01) · Dimitrios Savva、Rico Cilliers
