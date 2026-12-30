# 星图塔罗

一张会随昼夜变样的塔罗桌。白天是白金圣堂，羽毛贴着石柱往下落；入夜是古鎏金剧场，烛火、薄雾和旧木桌。

**[点开就能抽牌 →](https://chaodeng060-source.github.io/star-atlas-tarot/)**

纯网页，没有后端，不收集任何东西。抽牌记录只存在你自己的浏览器里。

| 白天 | 夜里 |
| :---: | :---: |
| ![白天](docs/day.webp) | ![夜里](docs/night.webp) |

## 能做什么

- **像真的抽牌**：自己洗牌、切牌、报数字，再从牌弧里长按拎起一张
- **两副牌**：韦特塔罗 78 张、东多夫雷诺曼 36 张
- **牌阵**：韦特有常见 9 种和分类目录；雷诺曼有三张、五张、九宫格和 36 张大桌
- **自定义牌阵**：自己摆位置、写牌位提问，存在本机
- **先看牌之间怎么牵着，再看单张**：同花色、同数字、正逆位比例和牌位关联会先列出来
- **抽完转给 AI 解**：嵌进自己的前端，选好名字点确认，牌面直接进聊天。单独打开就一键复制
- **日夜两套场景**：6 点入白天，18 点入夜。点左上角切换，长按恢复自动

## 怎么打开

直接用[在线版](https://chaodeng060-source.github.io/star-atlas-tarot/)就行。想自己留一份，下载后双击 `index.html`，或者放到任意静态网站上。用 GitHub Pages 的话，在仓库 Settings → Pages 里选 `main` 分支根目录。

本地起一个也行：

```sh
python3 -m http.server 8000
```

然后打开 `http://localhost:8000`。推荐手机竖屏。

## 接进自己的前端

有自己的聊天页面，就把塔罗嵌进去，抽完的牌直接进你的聊天框。不用改塔罗的代码，也不用部署，把下面这段放进你的页面：

```html
<iframe id="tarot" allow="clipboard-write"
  src="https://chaodeng060-source.github.io/star-atlas-tarot/?ai=小星,小月"
  style="width:100%;height:100dvh;border:0"></iframe>

<script>
  addEventListener('message', e => {
    if (e.source !== document.getElementById('tarot').contentWindow || e.data?.type !== 'tarot:ask') return;
    // to 是选中的名字，text 是整理好的问题和牌面
    sendMessage(e.data.to, e.data.text); // 换成你自己发消息的函数
  });
</script>
```

`?ai=` 后面写你家 AI 的名字，几个就用逗号隔开，抽完会列出来让你选。不写就只有一个「发到聊天」。

发之前会先给你看一遍要发的字，点「确认发送」才走。单独打开塔罗时，「转给 AI 解」是一键复制。

## 致谢

- 中文牌意和选牌手感来自海盐（Seith）的 [《星隐录 · Veiled Stars》](https://github.com/SeithAsync/veiled-stars)，MIT
- 韦特牌名、花色主题和基础牌阵改编自 tarot-skill，MIT，声明保留在 `tarot-cards.js` 文件头
- 雷诺曼牌面由 [Etteilla Foundation](https://etteilla.org/en/collection-tos) 扫描

## 许可

代码采用 [MIT](LICENSE)。图片和字体各有各的许可，**雷诺曼牌面（`lenormand-img/`）是 CC BY-NC 4.0，不能商用**。要商用请先换掉那个目录。完整清单见 [CREDITS.md](CREDITS.md)。

---

抽牌是拿来陪你想事情的，不替你做决定。

要是哪天它刚好陪你想通了一件事，欢迎回来点颗 ⭐。没想通也没关系，牌一直在这儿。
