# 骊山初照 · 秦始皇帝陵园

[直接步行入陵](https://jflin19990707.github.io/lishan/#walk)　·　[展览首页、短片与图集](https://jflin19990707.github.io/lishan/)

从外东门朝西走，穿过三出阙和内东门，可以看到封土。沿封土北缘继续向西，到达寝殿前庭。退出前庭，绕过西侧外墙，便能进入内城北区。

[![秦始皇帝陵园与骊山](docs/media/06.jpg)](https://jflin19990707.github.io/lishan/)

## 怎么走

| 操作 | 用法 |
| --- | --- |
| 移动 | 用 WASD 或触屏左侧的摇杆行走。按住 Shift 或点「疾行」加速 |
| 环视 | 拖动视角，滚轮调整跟随距离。按 V 切换第一、第三人称 |
| 导览 | 点底部地名自动步行。按空格启停导览，用 WASD 或摇杆随时接管 |
| 全景 | 在东阙或寝殿前庭按 E 看 360° 全景，按 Esc 返回原处 |
| 自选起点 | 进入三维沙盘，选择地点，点「从这里起步」 |

建议使用支持 WebGL 2 和 DecompressionStream 的新版浏览器。首次进入步行场景会加载约 10 MB 的三维数据。影片、全景图和图集按需加载。

## 复原范围

场景以秦代陵园地表为题材。两重城垣及门址依公开考古材料概化，封土采用现存尺度。建筑形制、色彩、植被、人物服饰和导览路线含艺术推想。游览范围限于开放的室外地表，未复原地宫及兵马俑坑内部。具体依据可在展页右上角「复原考据」查看，链接见 [资料清单](src/sources.json)。

## 本地运行

仓库包含网页源代码和可直接托管的静态文件。预览时在仓库根目录运行以下命令，浏览器打开 [本地展页](http://127.0.0.1:8080/)。

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory docs
```

修改 `src/` 后运行 `npm ci` 和 `npm run build`，将生成的 `docs/app.js` 一同提交。GitHub Pages 使用 main 分支下的 `docs/`。HTML 和样式位于 `docs/index.html`，模型、图像、影片及通行网格位于 `docs/media/`。

- `src/journey.js`、`src/route.js` 处理行走、镜头、路线和通行检测。
- `src/traveler.js` 生成人物和动作。
- `src/walkscene.js`、`src/walksky.js`、`src/ranges.js`、`src/foliage.js` 绘制建筑、地形、天空和植被。
- `src/exhibit.js` 连接步行、沙盘、全景、图集和短片。

## 资料与致谢

建模流程参考 [Edinburgh Through the Lens](https://github.com/w1379/Edinburgh-Through-the-Lens)。场景以 Blender Python 建模，影片与全景使用 Cycles 渲染。实时展页使用 [Three.js](docs/THREE-LICENSE.txt)。

远山地形经裁切与重采样，取自 [Mapzen Terrain Tiles](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)。SRTM and GMTED2010 data courtesy of the U.S. Geological Survey.
