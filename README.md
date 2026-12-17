# 骊山初照 · 秦始皇帝陵园

[地宫入口](https://jflin19990707.github.io/lishan/#tomb) · [俯瞰山河](https://jflin19990707.github.io/lishan/#tomb/overview) · [棺椁剖视](https://jflin19990707.github.io/lishan/#tomb/cutaway) · [一号俑坑](https://jflin19990707.github.io/lishan/#pit) · [二号铜车马](https://jflin19990707.github.io/lishan/#bronze) · [地表游览](https://jflin19990707.github.io/lishan/#walk) · [展览首页](https://jflin19990707.github.io/lishan/)

[![主墓室的文献推想，俯瞰棺椁与山川](docs/media/chamber.jpg)](https://jflin19990707.github.io/lishan/#tomb/overview)

主墓室尚未发掘。这里将《史记》里的天文、地理、宫观百官和随葬器物分成 12 个观察点。俯瞰与剖视采用虚拟机位，走动后回到地面。点「位置与尺度」可比较两种物探解释，详见[考据与差异](考据.md)。

[12 个机位的全景与近景对照](https://jflin19990707.github.io/lishan/compare/) · [星象藻井](https://jflin19990707.github.io/lishan/#tomb/6) · [漆木外椁](https://jflin19990707.github.io/lishan/#tomb/4) · [水银江海](https://jflin19990707.github.io/lishan/#tomb/3) · [礼器](https://jflin19990707.github.io/lishan/#tomb/11)

## 雕塑与建筑

[![百官近景，冠下发丝与交领上的残彩](docs/compare/study6.jpg)](https://jflin19990707.github.io/lishan/compare/#7/detail)

[百官](https://jflin19990707.github.io/lishan/compare/#7/detail) · [铜鹤](https://jflin19990707.github.io/lishan/compare/#8/detail) · [宫观](https://jflin19990707.github.io/lishan/compare/#9/detail) · [门扇铺首](https://jflin19990707.github.io/lishan/compare/#10/detail) · [铜鼎](https://jflin19990707.github.io/lishan/compare/#11/detail)

对照页用相同的摄像机位置、视野和分辨率拍摄两个版本。在「近看」下拖动分隔线，可以逐处比较眼睑、翼羽、瓦当和金属浮雕。

- 32 尊文官俑采用四组面貌，眼睑、唇线、须眉、耳廓、冠带和交领随曲面起伏。百官机位附近四尊各约 5.1 万个三角面，其余各约 1.7 万个。比例与面貌由程序塑形。
- 殿阁和门阙共 40 处屋顶，复用三种屋面网格。筒瓦、板瓦、卷云纹瓦当、檐椽与梁下承托分别成形。桥面接在椁台两侧的石阶上，低栏在四处桥头断开。
- 铜鹤的羽片、羽轴、爪趾和云纹踏板取意于[秦铜鹤](https://www.bmy.com.cn/impor_collections/421.html)。[秦陵大鼎](https://www.bmy.com.cn/impor_collections/407.html)在展台上放大展示，双耳、腹壁纹带和三足纹饰含艺术推演。羡门的兽面铺首、衔环和扣钮为创作。

## 材质与光照

首次进入时，左上角会显示材质与光影的加载进度。此时可以自由走动，进度消失后再比较细节。网络中断时，未加载的资源会自动重试两次。

每个观察点都有一个「近看」机位。可以直接看 [漆椁上的铜铺首和玉环](https://jflin19990707.github.io/lishan/#tomb/4/detail)、[文官俑的陶胎与残彩](https://jflin19990707.github.io/lishan/#tomb/7/detail)、[铜鹤的羽片](https://jflin19990707.github.io/lishan/#tomb/8/detail) 和 [灯盘内的油面](https://jflin19990707.github.io/lishan/#tomb/12/detail)。点「返回」或按 V 回到原机位，移动会回到可行走的位置。

- **表面**　地宫使用 9 组贴图表现 10 种材质，首次进入加载约 12.6 MiB。漆层下的木纹、金属的磨损与氧化、织锦的经纬和陶俑上的颜料分别着色。铺地逐块建模，接缝、倒角和缺口会打断反光。见[贴图来源与制作](MATERIALS.md)。
- **灯火**　84 盏固定油灯按灯芯位置计算阴影，靠近外椁的 10 盏另有开盖时的阴影数据。运行时按位置选取附近的灯，以表面朝向和粗糙度计算反光。随身提灯可移动并实时投影。
- **漫反射**　把主室和藻井划分为边长约 20 厘米的体素，分别计算朝向不同的外露面。每个面沿半球投出 32 条射线求出可见的相邻表面，利用这些路径计算三次漫反射。将颜色和遮挡写入 64 × 24 × 100 的空间网格，每个有效位置取样 256 个方向，近地面布点更密集。
- **雕塑遮挡**　另外对 15 个共享网格的 270,198 个顶点做三角面求交，记录周围 17 厘米内的遮挡和受光方向。眼睑、羽片与瓦垄等小于体素的凹处也能得到与形状相符的暗部。压缩后的全室间接光、顶点数据和灯影共约 6.3 MiB。
- **动态补光**　桌面均衡、精细模式和移动端精细模式按画面深度及表面朝向估算近距离反光。可看见随身提灯照亮的器物把颜色带到相邻表面。离开视野的细节无法参与这一步。开盖和提灯不会改变预计算的全室反弹光。人物和檐下有辅助展陈光，便于观察。
- **倒影**　主室有 22 个局部环境采样位置，靠近时才分帧生成反射贴图，与全室反射混合。漆木和石面叠加屏幕空间反射，画面外的物体只能由环境贴图近似。水银用镜像相机单独渲染，按深度修正岸边的倒影。
- **成像**　在支持浮点渲染的设备上，移动时将上一帧的像素投到当前画面，检查深度与邻域颜色，减少细线闪烁。跳转机位时清空历史。六处器物与人物近景按焦距柔化远景，常规行走保留全景清晰度。

主室尚未发掘。八角藻井、星位、日中鸟、文官面貌、双凤纹漆椁、织锦、汞珠形态及灯具陈列均为艺术推演。随身提灯只用于观察。地表影片和全景沿用原版。

## 地下展区

键盘 WASD 或触屏摇杆移动，拖动环视。点观察点或按空格切换机位。滚轮调整视野，H 切换净览，双击复位。主室、一号坑东段与铜车马展台分别建模。展区切换不表示地理上的连通。

### 地宫光影

- 点右上角「光影」或按 L 调整曝光和画质。按 F 或点「随身提灯」照亮眼前的细节，移动时会改变投影方向。
- 「间接光」控制预计算的反弹光及近处的动态补光。「灯火散射」控制薄雾中的光。「漆面倒影」控制漆木与石面的屏幕空间反射，水银倒影独立渲染。
- 默认为均衡画质。流畅模式降低分辨率，停用局部环境采样、屏幕空间反射、时域抗锯齿及景深。精细模式提高采样分辨率上限和近处灯影的采样数。设备不支持相应渲染功能时，面板会隐藏或停用对应选项。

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

首次开发运行 `npm ci`。修改地宫几何或灯位后先运行 `npm run bake`，更新 `docs/media/irradiance.bin` 和 `docs/media/lamps.bin`。只修改面板、成像或其他展区可跳过烘焙。用 `npm run check` 检查模型与光照数据的匹配、机位和通行路径。运行 `npm run build`，将生成的 `docs/app.js` 一同提交。GitHub Pages 使用 main 分支下的 `docs/`。运行 `npm run offline` 可生成单文件离线版 Lishan.html。HTML 和样式位于 `docs/index.html`，模型、图像、影片及通行网格位于 `docs/media/`。

- `src/tomb.js` 构建主室，`src/casket.js` 和 `src/relief.js` 分别构建棺椁与水银山河，`src/officials.js` 和 `src/birds.js` 生成文官俑与水禽。`src/stonework.js` 和 `src/oilStand.js` 构建石作与铜灯。`src/threshold.js` 和 `src/ding.js` 生成门饰、石阶侧栏和铜鼎。`src/below.js` 和 `src/closeups.js` 负责地下漫游和近看。
- `src/firmament.js` 和 `src/roofs.js` 生成藻井、星象与殿阁瓦作。`tools/bake.mjs` 通过 `tools/lamps.mjs`、`tools/transport.mjs`、`tools/aperture.mjs` 分别处理灯影、漫反射和局部遮挡。
- `src/surfaces.js`、`src/finishes.js` 定义材质。`src/lamps.js`、`src/radiance.js` 和 `src/reflectionBays.js` 处理灯影、间接光和局部反射。`src/scattering.js`、`src/optics.js` 处理倒影、薄雾、深度遮蔽和成像。`src/lightControls.js` 控制光影面板和提灯。
- `src/walkfinish.js` 负责地表漫游的材质细节。
- `src/pit.js` 和 `src/pitSculpt.js` 生成一号坑局部，`src/bronze.js` 生成二号铜车马。
- `src/journey.js`、`src/route.js` 处理行走、镜头、路线和通行检测。
- `src/traveler.js` 生成人物和动作。
- `src/walkscene.js`、`src/walksky.js`、`src/ranges.js`、`src/foliage.js` 绘制建筑、地形、天空和植被。
- `src/exhibit.js` 连接步行、沙盘、全景、图集和短片。

## 资料与致谢

建模流程参考 [Edinburgh Through the Lens](https://github.com/w1379/Edinburgh-Through-the-Lens)。场景以 Blender Python 建模，影片与全景使用 Cycles 渲染。实时展页使用 [Three.js](docs/THREE-LICENSE.txt)。

远山地形经裁切与重采样，取自 [Mapzen Terrain Tiles](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)。SRTM and GMTED2010 data courtesy of the U.S. Geological Survey.

地宫的材质分层、环境光与镜面反射参考 [Afterlight · Piscine des Ormes](https://afterlight-piscine-des-ormes.openai.chatgpt.site/) 的公开实现。模型与着色程序为本项目独立制作。五组实物表面贴图来自 Poly Haven，四组工艺纹理由本项目生成，详见[材质来源与作者](MATERIALS.md)。
