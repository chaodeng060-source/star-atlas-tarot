# 素材出处与授权说明

页面里的图片和字体全部随仓库附带，不加载外部资源。

## 图像资产

东多夫雷诺曼 [Petit Lenormand Dondorf Wahrsage-Karten（1910）](https://new.etteilla.org/en/decks/wahrsage-karten/) 由 [Etteilla Foundation](https://etteilla.org/en/collection-tos) 扫描，© 2023。仅限非商业使用，采用 [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)，不属于 MIT 许可。[牌图目录许可](./lenormand-img/LICENSE.md) 须与 36 张牌一起保留。原图未裁边，等比缩小后压缩为 WebP，版权字样完整保留。

| 文件 | 尺寸与格式 | 来源与制作方式 | 授权 / 声明 |
| :--- | :--- | :--- | :--- |
| `img/day-theatre-bg.webp` | 722 × 1284 WebP | 天使与大理石拱廊，生成图像，经裁切与提亮 | 本项目用图像模型生成的白天底图 |
| `img/day-table-bg.webp` | 756 × 1344 WebP | 象牙白桌面与百合烛台，生成图像 | 本项目用图像模型生成的白天底图 |
| `img/day-card-back.webp` | 344 × 636 WebP | 日月白金纹样，生成图像 | 本项目用图像模型生成的白天牌背 |
| `img/theatre-bg.webp` | 722 × 1284 WebP | 基于本项目用图像模型生成原画（古鎏金拱框、酒红幕布、旧木板星空与两侧烛台枯花），经重采样至二倍手机分辨率并清除图像元数据 | 本项目用图像模型生成的数字绘画底图 |
| `img/off1.webp` … `off7.webp` | 透明 WebP | 由 `theatre-bg.webp` 局部修补得到的熄灭烛芯 | 本项目用图像模型生成 |
| `img/table-bg.webp` | 756 × 1344 WebP | 俯视桌面底图为生成图像 | 本项目用图像模型生成的数字绘画底图 |
| `img/card-back.webp` | 344 × 636 WebP | 基于本项目用图像模型生成牌背原画，沿金框外沿裁剪后取上半张旋转 180° 拼合下半张，保证正逆倒置不可辨，调暗金色饱和度并转为二倍分辨率无元数据 WebP | 本项目用图像模型生成并经程序对称拼接处理 |
| `tarot-img/00.webp` – `77.webp` | 78 张正面牌画 | 公有领域经典 1909 韦特塔罗牌图扫描与裁切整理 | 公有领域（Public Domain），原始发表于 1909 年 |

## 字体资产

- `fonts/Cinzel-Medium.woff2` — SIL Open Font License (OFL 1.1)
- `fonts/IMFellEnglish-Regular.woff2` — SIL Open Font License (OFL 1.1)
- `fonts/NotoSerifSC-Regular.woff2` — SIL Open Font License (OFL 1.1)
- `fonts/NotoSerifSC-Play.woff2` 来自 [Noto Serif CJK SC](https://github.com/notofonts/noto-cjk)，按页面文字裁出子集。[SIL OFL 1.1](./fonts/OFL.txt)。

## 中文牌意和选牌手感

牌意词典与选牌手感，来自海盐（Seith）的开源项目《星隐录 · Veiled Stars》，链接 [SeithAsync/veiled-stars](https://github.com/SeithAsync/veiled-stars)。

Copyright (c) 2026 Seith。随附的 [上游许可](./licenses/veiled-stars-MIT.txt) 完整保留上游 MIT 声明和素材说明，适用于上游贡献。图片和字体的出处见上表。

词典取自 [a0856aa 的生产版 JSON](https://github.com/SeithAsync/veiled-stars/blob/a0856aa336dd9a540543d9666c7113a3a2ea1f4a/src/veiled_stars/data/base_meanings.production-v2.json)。在本目录执行 `node build-meanings.mjs "$SOURCE_JSON" > tarot-meanings.js` 可按本地牌号重排。主题、两面关键词及牌意保留原文。牌阵关联与牌位提示单列，均不属于海盐的词典。

### 读取方式

已翻牌用 `TarotEngine.meaningFor({cardId, reversed})` 取得该朝向的 `keywords` 和 `meaning`。

整阵用 `TarotEngine.readSpread(spread, draws)`，每张传入 `{positionId, cardId, reversed}`。按牌位顺序传入时可省略 `positionId`。只传已经翻开的牌。

- `facts` 先列同花色、同数字、大牌张数、正逆位数量与比例、已完整翻出的牌位关联。数字按牌面读，大牌罗马数字与小牌对应，王牌记作 1，宫廷牌没有点数。关联沿用牌阵中的顺序，解说留在牌阵目录里。
- `readings` 按牌位顺序返回词典原文。雷诺曼使用自己的牌意，不套用这份词典。

## 程序脚本

- `tarot-engine.js` 负责洗切和正逆位。`tarot-cards.js` 提供韦特牌号与牌名，翻牌时通过 `tarot-reading.js` 读取 `tarot-meanings.js` 中的海盐原文。
- `tarot-decks.js` 区分牌组，`tarot-spreads.js` 提供韦特牌阵，`custom-spreads.js` 按牌组分开保存自定义牌阵。雷诺曼使用 `lenormand.js` 中独立编写的文字，取 `TarotEngine.getDeck('lenormand').cards[cardId]`。非韦特翻牌结果保留 `deckId`，取牌意时请保留这个字段。
- `light.js`、`day.css` — 按设备本地时间在 6 时进入白天、18 时进入夜里。点左上角切换并记住选择，长按恢复自动，键盘可在切换按钮按 Home。
- `scene-fx.js`、`app.js`、`style.css`、`index.html` — 剧场夜光质感界面、开场可拨牌弧、独立背景互动叠层（烛火、活雾、幕布流苏、月晕与星兽、落瓣落籽）、天光渐明时序、画布旧纸牌边、三维围绕旋转选牌与无外部依赖离线实现

`fonts/NotoSerifSC-Play.woff2` 是同一份 Noto Serif SC 按页面用字裁出的子集，许可与原字体相同（SIL OFL 1.1）。

## 白天飘的羽毛

`img/feather-*.webp` 由图像模型生成的羽毛图处理成半透明而成，没有使用他人图片。
