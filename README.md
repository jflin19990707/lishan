# 骊山初照 · 秦始皇帝陵园

[地宫入口](https://jflin19990707.github.io/lishan/#tomb) · [俯瞰山河](https://jflin19990707.github.io/lishan/#tomb/overview) · [棺椁剖视](https://jflin19990707.github.io/lishan/#tomb/cutaway) · [一号俑坑](https://jflin19990707.github.io/lishan/#pit) · [二号铜车马](https://jflin19990707.github.io/lishan/#bronze) · [地表游览](https://jflin19990707.github.io/lishan/#walk) · [展览首页](https://jflin19990707.github.io/lishan/)

[![主墓室的文献推想，俯瞰棺椁与山川](docs/media/chamber.jpg)](https://jflin19990707.github.io/lishan/#tomb/overview)

主墓室尚未发掘。这里将《史记》里的天文、地理、宫观百官和随葬器物分成 12 个观察点。俯瞰与剖视采用虚拟机位，走动后回到地面。点「位置与尺度」可比较两种物探解释，详见[考据与差异](考据.md)。

[拖动查看 12 组同机位画面对照](https://jflin19990707.github.io/lishan/compare/) · [星象藻井](https://jflin19990707.github.io/lishan/#tomb/6) · [漆木外椁](https://jflin19990707.github.io/lishan/#tomb/4) · [水银江海](https://jflin19990707.github.io/lishan/#tomb/3) · [礼器](https://jflin19990707.github.io/lishan/#tomb/11)

## 材质与光照

地宫首次打开时加载约 6.4 MiB 的本地材质贴图。木纹和石面按米铺设。漆木、青铜、玉饰和陶俑分别设定粗糙度、凹凸和磨损。铜器表面的明暗取自粗糙金属纹理，铜绿、光泽和颜色由程序重建。漆椁的双凤、云气纹、铺首和织锦是设计推演。

地宫另加载约 2.5 MiB 的预计算光照。程序将室内几何按 20 厘米划分成体素，按灯位估算受光和遮挡，再从 128,000 个空间采样点分别投出 256 条射线，把一次漫反射近似和空间遮挡写入六个方向。运行时根据表面的位置和朝向取样。另一路数据用于估算光穿过薄雾时的散射。

环境反射采用经过位置校正的主室立方体贴图，并在漆面和石面叠加屏幕空间反射。画面外的物体无法被屏幕空间射线直接采样。水银使用独立的镜像相机，停步时复用倒影。支持浮点渲染的设备会增加深度遮蔽、散射、光晕和高光压缩。停稳后合成多个亚像素偏移的画面，移动或切换机位时重置，防止拖影。

八角藻井、星位、日中鸟、具体面貌、殿阁瓦作、灯光与汞珠形态均为艺术推演。随身提灯只用于照看细节。这次修改只涉及实时展页和对照图。

## 地下展区

键盘 WASD 或触屏摇杆移动，拖动环视。点观察点或按空格切换机位。滚轮调整视野，H 切换净览，双击复位。主室、一号坑东段与铜车马展台分别建模。展区切换不表示地理上的连通。

### 地宫光影

- 点右上角「光影」或按 L 调整曝光和画质。按 F 或点「随身提灯」照亮眼前的细节，移动时会改变投影方向。
- 「间接光」控制预计算的反弹光。「灯火散射」控制薄雾中的光。「漆面倒影」控制漆木与石面的屏幕空间反射，水银倒影独立渲染。
- 默认为均衡画质。流畅模式降低分辨率，停用屏幕空间反射和静止画面多帧合成。精细模式提高采样分辨率上限。设备不支持相应渲染功能时，面板会隐藏或停用对应选项。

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

首次开发运行 `npm ci`。修改地宫几何或灯位后先运行 `npm run bake`，更新 `docs/media/irradiance.bin`。只修改面板、成像或其他展区可跳过烘焙。运行 `npm run build`，将生成的 `docs/app.js` 一同提交。GitHub Pages 使用 main 分支下的 `docs/`。运行 `npm run offline` 可生成单文件离线版 Lishan.html。HTML 和样式位于 `docs/index.html`，模型、图像、影片及通行网格位于 `docs/media/`。

- `src/tomb.js` 构建主室，`src/casket.js` 和 `src/relief.js` 分别构建棺椁与水银山河，`src/officials.js` 和 `src/birds.js` 生成文官俑与水禽，`src/below.js` 负责地下漫游。
- `src/firmament.js` 和 `src/roofs.js` 生成藻井、星象与殿阁瓦作。`tools/bake.mjs` 根据主室几何和灯位生成光照数据。
- `src/finishes.js`、`src/radiance.js` 负责表面与间接光。`src/scattering.js`、`src/optics.js` 处理倒影、薄雾、深度遮蔽和成像。`src/lightControls.js` 控制光影面板和提灯。
- `src/walkfinish.js` 负责地表漫游的材质细节。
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
