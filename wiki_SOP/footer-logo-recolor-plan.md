# Footer logo 配色统一方案（调研结论 + 推荐操作）

日期：2026-09-27

## 问题

[fudan/wiki/.vitepress/components/CustomFooter.vue](../fudan/wiki/.vitepress/components/CustomFooter.vue) 底部 5 个 logo 直接用原始彩色图 + `opacity: 0.8`，各家颜色（橙、蓝、红等）在浅绿渐变底上互相打架。

## 往届怎么做的（都是改图片，不是 CSS）

- **2018 Fudan**：footer 用深灰底，上传了 logo 的**白色版**图片（如 `T--Fudan--teamLogoWhite.png`）。查证：2018.igem.org/Team:Fudan 源码 `#sponsor` 区块。
- **2023 Fudan**：保持浅色底，但上传了按站点主色统一重做的 `-accent` 版图片（如 `fudan-logo-accent-czy.svg`）。见 [wiki_before/fudan_2023_wiki/docs/src/.vuepress/theme/components/Footer.vue](../wiki_before/fudan_2023_wiki/docs/src/.vuepress/theme/components/Footer.vue)。
- CSS 滤镜方案（grayscale/hue-rotate）两届都没用：灰度统一出来是灰色不是品牌色；hue-rotate 对多色 logo 效果脏。

## 推荐：改图片，单色 garden 深绿

2026 wiki 的 garden tokens 是暖纸墨绿系（[tokens.css](../fudan/wiki/.vitepress/theme/garden/tokens.css)）：
ink `#173f35` / sage `#6f9270` / paper `#f6efdc`。footer 底是浅绿渐变（`#f0f9f4→#e0f0e8`），链接色 `#3A7D8C`。

**推荐方案：5 个 logo 全部重做成单一 `--garden-ink`（#173f35）**，hover 时可变 sage。理由：
- 浅底 + 深墨绿 = 2023 accent 思路的 garden 版，最贴合今年风格；
- 深色压浅底对比足够，比 2018 白字深底更轻，不用改 footer 背景；
- 单色化后 hover 再用 CSS 换色（`filter` 或换 src）都容易。

### 逐文件操作（源文件都在 [fudan/wiki/source-assets/uploaded-v1/](../fudan/wiki/source-assets/uploaded-v1/)）

| footer 现状 | 源文件 | 操作 |
|---|---|---|
| novoprotein-logo-v2.avif（橙色字，透明底） | novoprotein-logo.png (15443×3544 RGBA) | PIL：alpha 保留，RGB 统一刷成 #173f35，导出 avif/png |
| life-lyh-v1.svg（整图单一蓝色 #0e419c） | life-lyh.svg | 最简单：文本替换 `fill="#0e419c"` → `fill="#173f35"` |
| fudan-youth-logo-v1.avif（红色印章方图，白底 jpg） | fudan-youth-logo.jpg (600×600 RGB) | PIL：红色 → #173f35、白色 → 透明；印章风做单色没问题，也可考虑保留红色作为唯一跳色 |
| description-v1.svg（复杂多 path） | description.svg | SVG 内 fill 规则替换，或整体包一层 ink 填充 |
| glycogarden-logo-v1.avif（彩色，透明底） | glycogarden-logo-color.png (1024×864 RGBA) | PIL：同 novoprotein 处理 |

### 待用户拍板的点

1. 底色：深墨绿 `#173f35`（推荐）还是链接青 `#3A7D8C`？
2. 复旦青年印章：统一刷绿，还是保留红色当跳色？（5 个里唯一的暖色徽章）
3. 新文件命名：建议 `*-ink-v1.avif/svg`，上传 iGEM uploads tool 后替换 CustomFooter.vue 的 src。

## 环境备忘

- Python 3.13 + PIL 11.1 可用，raster 刷色脚本可直接跑。
- 上传走 [iGEM uploads tool](https://teams.igem.org/go/deliverables/wiki/uploads)（README 规定 static.igem.wiki 引用，1MB 上限对 logo 无压力）。
- 2018.igem.org 直接 curl 会被 CloudFront 拦，带浏览器 UA 可拿到 HTML，但 css.css 仍 403（不影响结论，footer 是内联的）。
