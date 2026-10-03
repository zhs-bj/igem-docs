# GlycoGarden Homepage 故事链 v2.1

> **v2.2 迭代（2026-09-26，首页上线后实测反馈，已实现）**：
> 1. 开场不再是"孤圆圈"——整个屏幕渲染 `glycans` 森林大图做模糊底景（景深效果），中央镜片内是清晰对焦区；对焦从 1.5s 自动改为**点击交互**（提示按钮带呼吸光圈），过渡放慢到 2.6s，6.5s 未操作才自动对焦兜底。
> 2. 01/02 幕背景连成一整块全屏森林带（fixed band，IO 控制显隐）：01 幕蒙版浅、02 幕蒙版更深；01 幕文字移到森林**中上方居中**，四张"糖基作用"小卡片放下方——卡片内不再是小花，而是四个纯 SVG/CSS 小动画：折叠（糖链沿线滑入）、运输（囊泡沿轨道进高尔基）、识别（配体落入受体叉）、信号（配体结合后胞内涟漪）。reduced-motion 下全部停在静态帧。
> 3. 首页三档字号整体放大 ~1.2x（只覆盖 `.home-story`，不动全局 tokens）；**所有内容改为逐行弹出**（`.rv` + `--d` 延迟队列，靠 `.scene-visible` 触发）：标题→正文→各插画组件依次升起，四张卡片一张张出、SNFG 图例最后出；重进视口会重播。
> 以下 v2.1 原文保留作底稿。

> 替代 v1 与 v2.0。v2.0 说"撤掉全部截图背景"作废：**六张渲染大图全部保留使用**，只是不再整片铺背景，改为画框插图或镜片内容物。
> 开场改为复刻 2024 Fudan wiki 的"推窗 zoom-through"机制（参考实现：[wiki_before/fudan_2024_wiki HomePage.vue](../../../wiki_before/fudan_2024_wiki/src/.vuepress/components/HomePage.vue)）。
> 本版只解决三件事：**每幕的文字、图画、排版定死；幕与幕怎么接；开场动画怎么做。**

## 〇、诊断与对策

**诊断**（现状 `HomeStory.vue` 的问题）：

1. 每幕一张全屏视频截图当背景（`forest / assembly / conservatory / roses / portal`）→ 视频本身是混合画风（灰白显微镜、写实校门、玻璃温室），色温、地平线全不同 → 幕与幕割裂。
2. 文字压在截图上 → 必须用 paper 渐变蒙版压暗背景 → 文字安全区被吃掉一半。
3. 幕间只有 mask 淡入淡出 → 硬切。

**对策**：

1. **截图不再整铺背景**，降级为右栏 58% 画框里的拱形窗式插图（带 brass 边框 + paper 卡纸边），与文字、互动组件严格分层。
2. **开场重做**：一个 fixed 显微镜舞台（2024 机制），滚动驱动镜片放大"跃出屏幕"，项目名从镜片里长出来并定格——这是全页唯一一次整屏图像，且是同一张图连续放大，不存在切换割裂。
3. 开场之后进入"42% 文字 / 58% 插图"分栏叙事，幕间靠元素交接衔接。

## 一、开场：显微镜 zoom-through（复刻 2024 推窗）

技术骨架照抄 2024：fixed 全屏舞台（`pointer-events: none`，z-index 在内容下）+ 顶部 300vh 滚动占位 + GSAP scrub 时间线。分三步：

### A. 调焦（0 滚动，1.5s 自动或点按触发）

- 屏幕中央一个圆形显微镜镜片，直径 ≈60vmin，1px brass 边框 + 内圈金环。
- **镜片内 = `glycans` 渲染大图**（灰白酵母群 + 糖链花），初始 `filter: blur(8px) + scale(1.08)`（失焦），调焦后清晰。
- **镜片正中叠加 HTML 文字 "GlycoGarden"**（`--garden-display`，heading 档；不是图片烘焙字），下方一行小字 "Fudan iGEM 2026"。
- 蝴蝶落在镜片右上缘。
- reduced motion：直接显示调焦后的清晰帧。

### B. 放大（滚动驱动，约 2 屏的滚动距离）

- 镜片整体 `scale` 从 1 → 4（transform-origin 居中），镜内 `glycans` 图 scale 1 → 2.6（**倍率低于外圈**，形成纵深感，对应 2024 的 frame0 ×18 / frame1 ×15 分层倍率）。
- 镜片边框圆环在 scale ≈2.5 时开始淡出——圆"破框"向四边扩展，图从圆形裁切（`clip-path: circle()`）逐渐扩展为全屏矩形。
- **"GlycoGarden" 文字随镜片同步放大**；当图接近充满全屏时，文字停止放大，脱离舞台变为 `position: fixed` 顶部项目名（最终定在页首居中或左上角，heading 档大小），**此后全程保留**——替代现有 `chapter-index` 的位置，章节点改为 `01 / GlycoGarden` 样式。
- 蝴蝶在放大过程中先飞出画面。

### C. 入场（再滚动 1 屏）

- 全屏的 `glycans` 图与剩余镜片元素集体向上飞出（对应 2024 的 afterScaling：各层 `y: -600 ~ -950`），纸张底色从底下露出。
- 第一幕（Vital roles）从底下浮上来。**整个开场到这一幕之间没有任何硬切**。

**移动端**：不做多层缩放（2024 在小屏直接隐藏 frame 层），简化为"静态清晰镜片 + 项目名 → 滚动直接滑走进入第一幕"，scrollDist 缩到 50vh。

## 二、全局版式规范（开场之后）

| 项 | 规定 |
| --- | --- |
| 网格 | 桌面 1240px，左 42% 文字栏 / 右 58% 插图画布，垂直居中；移动端上下排（文字在上） |
| 文字栏 | 纯 `--garden-paper` 底，**永远不压图**；每屏只放：一个标题 + 一句 ≤28 词的解释 +（可选）一行状态/提示 |
| 页面背景 | 一条全页固定渐变（paper → 微蓝 → 微金 → 微紫罗兰 → paper），无图；scroll 驱动 `--scene-tint` 缓慢色温漂移 |
| 地平线 | 每幕插图画布底部一条 1px `--garden-sage` 线，全页同一高度 |
| 章节标记 | 页首固定的 "GlycoGarden" 项目名（开场 C 步产物）+ 当前章节号 `01 / 07` |
| 蝴蝶 | 全页仅一个 fixed 实例，上一幕停靠点 = 下一幕起点 |
| 字号 | 沿用三档 token（H1 / heading / body），不加新层级，不用大写 |
| 插图形式 | 渲染大图一律装进"拱形窗画框"（沿用现有 `.film-detail` 样式：brass 细边 + paper 卡纸 + 圆拱顶）；互动组件放在画框下方或旁边，不与图叠印 |

## 三、七幕明细（开场之后）

### 01 · Small structures. Vital roles.

- **文字**：
  > ## Small structures. Vital roles.
  > Glycans guide folding, transport, recognition and signaling — the same protein can meet a different fate.
- **图画**：`forest` 渲染大图装进拱形窗画框（画框占右栏上半）；画框下方 = 现有 `role-blooms` 四朵花互动按钮（hover/tap 点亮，滚动自动依次演示）+ 可收起的 SNFG 图例小卡（见第九节 ref-20），底部地平线。
- **进场**：开场 C 步飞走的糖链花从上方落回画框。
- **出场**：蝴蝶从第四朵花心钻入，花心纹理放大变成 02 的温室。

### 02 · Assembled, not copied.

- **文字**：
  > ## Assembled, not copied.
  > No template spells out a glycan. Enzymes, their position, and the cell state shape each one.
  > *What if every state could keep its story?*（独立一行，brass 左边线）
- **图画**：`assembly` 渲染大图装进拱形窗画框；画框旁（下方）= 现有温室四区室 + enzyme slider + output bars（拖动酶看输出变化，不操作自动演示一次）。
- **进场**：四朵花的花茎向上收拢变成温室骨架；蝴蝶退到温室左侧（沿用 `retreat` 动作）。
- **出场**：蝴蝶在纠缠藤蔓里受阻，藤蔓沿一条亮线开始重排 → 03。

### 03 · Enter GlycoGarden.

- **文字**：
  > ## Enter GlycoGarden.
  > A living platform to build, trace, retain, and learn from glycan states.
  > *From complexity to control.*（斜体一行，不与标题抢层级）
- **图画**：`conservatory` 渲染大图装进拱形窗画框，这是全页视觉重心最重的一张；**优先用 ref-55 那一帧的渲染图**（门楣刻着 GlycoGarden 的大门，见第九节）。画框下方一行 caption "From our promotion film · tap to watch"，点击去 `/promotion-video/`。
- **进场**：02 的藤蔓沿亮线重排成画框的拱形边框——温室不是突然出现，是从纠缠里"长"出来的。
- **出场**：画框里的玫瑰开始生长、越出边框 → 04。

### 04 · Grow diversity. Keep identity.

- **文字**：
  > ## Grow diversity. Keep identity.
  > Clear the background, program variation, record each identity, retain the living clone.
- **图画**：`roses` 渲染大图装进拱形窗画框（玫瑰花床正好对应"多样性"）；画框下方 = 现有 `identity-bed` 五朵花 + `Clear → Program → Record → Retain` 步骤条 + `GG–042` 发光身份牌（点牌子跟随），整体外包一层"打开的笔记本跨页"纸卡（见第九节 ref-75/90）。
- **出场**：身份牌的光点向下流动，地面出现一条水渠 → 05。

### 05 · Give each state an address.

- **文字**：
  > ## Give each state an address.
  > From one cell, to one droplet, to a confirmed well — a traceable living array.
  > `Droplet-tracking and printing MVP`（状态行）
- **图画**：视频没有对应静帧，此幕用纯 SVG 组件：现有流道 droplets + 孔板（目标液滴流动、孔位点亮）；配色按第九节 ref-32/40 改成金 + 蓝水珠质感，光点轨迹做"水面浮光"。
- **进场**：水渠收窄成微流道，光点随液滴走完全程。
- **出场**：已点亮孔位向下"倒影"，倒影长成 06 的虚拟温室。

### 06 · Let the garden learn.

- **文字**：
  > ## Let the garden learn.
  > A living cell and a virtual cell, growing together: prediction guides the next experiment, evidence reshapes the next prediction.
  > `Mechanistic prediction model · a learning workflow in development`（状态行）
- **图画**：纯 SVG 组件：现有 real-bed ⇄ virtual-bed 一轮光交换；virtual-bed 容器改成磨砂玻璃拟态卡片 + 白色线稿（见第九节 ref-96/104），与 real-bed 的纸质材质形成"虚拟 vs 真实"对比。
- **出场**：⇄ 的光向上飘，蝴蝶跟着上升 → 07。

### 07 · From hidden variation to a living atlas.（终幕）

- **文字**：
  > ## From hidden variation to a living atlas.
  > One garden. Many glycan states. More questions we can finally begin to ask.
  > 四行应用方向，统一标注 *potential research directions*：Cancer research / Therapeutic protein engineering / Viral-antigen screening / CDG research
- **图画**：`portal` 渲染大图（彩色玻璃花窗）装进拱形窗画框，作为全页视觉收尾；画框下方四个应用方向做成**四块 stained-glass 色块**（garden 五色 token 取四，见第九节 ref-110），各自链接对应子页。
- **进场**：06 的光落进花窗，花窗点亮。
- **出口**：沿用现有 `story-exits` 八宫格导航 + "The garden is still growing."

## 四、幕间衔接规则

1. **元素交接**：每一幕的退场元素必须变成下一幕的进场元素（花 → 温室 → 画框拱 → 玫瑰 → 光点/流道 → 倒影/虚拟温室 → 花窗）。逐幕交接已写进上面每幕的"出场"。
2. **蝴蝶连续**：停靠点坐标跨幕衔接，禁止瞬移；正文阅读时蝴蝶停在插图边缘，不遮字。
3. **地平线连续**：各幕插图画框底部同一条 sage 线、同一高度。
4. **色温连续**：全页一条渐变 + scroll 驱动 tint，禁用整屏闪白、硬切、每幕换色板。
5. **风格连续**：六张截图统一装进同一款拱形窗画框，画框就是全页的"视觉锚"——截图画风不一的问题由画框收编，观众感知到的是"六扇窗"，不是六种背景。

## 五、渲染大图处置表（全部保留）

| 图 | 位置 | 形式 | 预算 |
| --- | --- | --- | --- |
| `glycans` | 开场镜片内 | 圆形裁切，随 zoom 变全屏（唯一一次全屏） | 1440w ≤250 KB |
| `forest` | 01 右栏 | 拱形窗画框 | 1440w ≤200 KB |
| `assembly` | 02 右栏 | 拱形窗画框 | 1440w ≤200 KB |
| `conservatory` | 03 右栏 | 拱形窗画框 + promotion-video 链接 | 1440w ≤200 KB |
| `roses` | 04 右栏 | 拱形窗画框 | 1440w ≤200 KB |
| —（无对应静帧） | 05 | 纯 SVG 流道 + 孔板 | 已有组件 |
| —（无对应静帧） | 06 | 纯 SVG learning loop | 已有组件 |
| `portal` | 07 右栏 | 拱形窗画框 | 1440w ≤200 KB |

`film-landscape` 全屏背景层及其 paper scrim **全部删除**。

## 六、对现有代码的改造清单（HomeStory.vue）

- [ ] 新增 fixed 开场舞台组件（`pointer-events: none`，z-index 低于内容）：圆形镜片 + `glycans` 图 + HTML 项目名 + 蝴蝶
- [ ] 新增顶部 300vh `scrollDist` 占位 + GSAP scrub 时间线：镜片 scale 1→4、图 scale 1→2.6、`clip-path: circle()` 扩成全屏、项目名放大后 detach 为 fixed 页首、图层集体上飞（照搬 2024 的 tl 结构）
- [ ] 删 `filmScenes` / `film-landscape` 背景层与 `::after` paper 蒙版
- [ ] 背景改一条全页渐变 + scroll 驱动 `--scene-tint`
- [ ] `scenes` 数组按第三节 final copy 重写（8 项 → 开场 + 7 幕）
- [ ] 各幕 art 模板：01–04、07 套 `.film-detail` 拱形窗画框装对应 webp；05、06 保留现有 SVG 组件
- [ ] `story-guide` 保留；`chapter-index` 改为页首固定项目名 + 章节号
- [ ] 移动端：开场简化为静态镜片 + 滑走，scrollDist 缩至 50vh（照 2024 的 mobile 处理）
- [ ] `story/acts/*` + `homeStoryManifest.ts`（9 幕旧系统，未被引用）：删除或同步，不要两套并存

## 七、保留不变的规则

- 全页仅蝴蝶一个引导角色；三档字号、两套字体角色；所有文字由网页渲染，不烘焙进图。
- 科学表述边界：Hardware = droplet-tracking and printing MVP；模型 = mechanistic prediction model，不称 digital twin；四类应用 = potential research directions。
- 性能预算：首屏 ≤700 KB（开场镜片 + glycans 图是首屏大头），整页视觉资源 ≤2.5 MB，首页增量 JS gzip ≤120 KB；无 WebGL / 自动播放视频 / 粒子系统。
- `prefers-reduced-motion`：开场直出清晰静态帧 + 项目名，跳过 zoom；七幕用静态关键帧。
- 每屏一个标题 + 一句解释；终幕前无大型 CTA。

## 八、往届 iGEM 首页共性（2026-09-26 调研）

样本：EPFL 2025（Best Wiki）、iZJU-China 2025、XMU-China 2024、Freiburg 2024、NUS 2025。

1. **首页只做故事梗概**：Problem → Approach → Application 三段链，细节全部链到子页；每屏 1 个信息点。XMU 式堆叠长文是反面教材。
2. **主流版式 = 左右分栏、图文分离、不叠字**（iZJU、NUS）；叠字只允许 hero 大标题。→ 本方案 42/58 分栏即按此。
3. **首屏必为整屏视觉 + 团队名 + 一句标语**。→ 本方案开场 zoom-through 即按此，且更进一步：项目名从首屏一路定格到页首。
4. **衔接用 sticky/pin 滚动、锚点编号、共享背景**，极少硬切。→ 对应第四节规则。
5. **EPFL / Freiburg 的整屏背景能成立，是因为一条连续视频或一张共享插画贯穿**；我们的开场 zoom 是单张图连续放大，同理成立；但 01–07 各幕之间若整铺互不相关的截图就是硬切——所以截图必须收进画框。
6. **每节一张定制插图、全站风格统一**，胜过每节换风格的"大背景图"。→ 画框是统一风格的手腕。
7. **动画只服务于叙事节奏**（appear、计数器、SVG 描边）；装饰性动画 + 长文是旧范式。
8. **2024 Fudan 自家先例**：fixed 分层舞台 + scrub 缩放 + 图层飞散揭示内容，同队评委熟、实现风险低——本方案开场直接复刻该机制，只换内容（矿洞窗 → 显微镜）。

## 九、宣传片参考帧灵感落点（2026-09-26 逐帧看过）

`art/promotion video/reference-*.jpg` 共 16 帧，可用的视觉资产比预想多：

| 参考帧 | 画面 | 首页落点 |
| --- | --- | --- |
| ref-5 | 灰白酵母群里一只发光蝴蝶 | 开场镜片内的唯一高亮元素——调焦清晰时蝴蝶先亮起来，再开糖链花 |
| ref-10 / ref-28 | 阳光草坪上的光蝶；水晶花长成真花、光蝶穿过 | 确认"发光蝴蝶"是品牌母题：`story-guide` 保持金辉光晕；01 幕四朵花 hover 时有微微点亮的"水晶→真花"过渡即可，不做复杂 morph |
| ref-20 | SNFG 图例卡（Fucose/Galactose/GalNAc/GlcNAc/Mannose/Sialic Acid 六种符号）+ 水晶糖链花标注 O-glycan / N-glycans | 01 幕画框下方加一个可收起的 **SNFG 图例小卡**（`<details>` 或 hover 展开，body 字号）——评委看四朵花时顺手学会符号语言，是零成本的科普加分项 |
| ref-32 / ref-40 | 金色草甸、悬浮水珠、远山；水珠组成字母 | 05 幕（address）现有 SVG 流道的配色基准：**金 + 蓝的水珠质感**替代现在的灰绿；光点轨迹做成"水面浮光"而不是机械移动 |
| ref-55 | 门楣上刻着 "GlycoGarden" 的温室大门，门前光蝶 | 03 幕 `conservatory` 画框的最佳裁切版本——如果有这一帧的 2560 渲染图，优先用它做 `conservatory-*.webp`；这帧本身就是"进入 GlycoGarden"的定妆照 |
| ref-75 / ref-90 | 手绘笔记本跨页：启动子/catalytic domain 水彩示意图、酵母克隆群 | 04 幕（program / record）的**装帧语言**：现有 identity-bed 和步骤条外包一层"打开的笔记本跨页"纸卡（CSS 双栏 + 手绘风边框 SVG），呼应"record identity"的田野笔记叙事，也呼应团队真实设计文档 |
| ref-96 / ref-104 | 温室木桌上悬浮的磨砂玻璃 HUD 面板：紫色霓虹线稿（发酵罐、齿轮、曲线图） | 06 幕 virtual-bed 的容器样式：**磨砂玻璃拟态卡片**（`backdrop-filter` 一处即可，半透明紫 + 白线稿 mini-golgi 与预测曲线），与左侧 real-bed 的纸质花园形成"虚拟 vs 真实"的材质对比 |
| ref-110 | 彩色玻璃鸢尾花双开门打开，门外发光花园与光蝶 | 07 幕终景：`portal` 画框 + **四个应用方向做成四块小 stained-glass 色块**（复用 garden 五色 token，不用真玻璃质感），点击去对应子页——"花园的门通往四个方向" |
| ref-115 | 紫色花田与绿树的宽幅全景 | 终景画框的裁切方向：`portal` 偏建筑、ref-115 偏田野，若两张都有渲染图，07 用 portal（门）、出口导航区背景可用 ref-115 风格做一条窄横幅 |

**色温旅程**（帧序列证实）：灰白显微镜（冷）→ 绿色草坪 / 金色草甸（暖）→ 粉色温室（玫瑰金）→ 紫色花田（蓝紫）。与第一节 `--scene-tint` 的"蓝 → 金 → 紫罗兰"漂移一一对应，写死进 tint  stops，不需要重新调色。

**一个判断**：宣传片是写实 AI 渲染 + 玻璃拟态 HUD 的混合体，首页画布是纸张底 + 水彩 garden tokens——两者画风不同但由"画框 + 色温旅程"统摄（第四节规则 5 已覆盖）。ref-75/90 的手绘笔记本是两种画风之间的天然桥梁，所以把它放在 04 幕做过渡点。

## 十、v2.4 文案借鉴宣传片叙事逻辑（2026-09-26）

参照 `art/promotion video/GlycoGarden_Promotional_Video(1).vtt` 的叙事顺序组织七幕，
**只借逻辑线，不搬字幕原句**——所有文案按网页口吻重写（短句、花园隐喻、逐行弹出节奏）：

1. 显微镜 → 细胞表面的未知森林（开场 tagline："Every living cell hides an undiscovered forest."）
2. 背景：DNA/蛋白质之外还有第三种语言；花开各异、功能不同；抗体识别与免疫靶向（01 幕）
3. 为什么难：保留 v2.3 用户指定的"密码子 vs 未解码"对比，吸收"高尔基体内酶随机碰撞"
   与"一次试一个基因、命中靠运气"两个论点（02 幕）
4. 怎么办·总起：可编程酵母合成糖基化平台，为突破这道 barrier 而生（03 幕）；
   motto 沿用片尾 "From complexity to control"
5. 第一步：敲 OCH1 清背景 → 启动子梯度 / 定位信号 / 随机重组长成活体文库 → 每个状态带标签（04 幕）
6. 展望：一座花园多种糖链状态，从癌症模型到定制糖蛋白（07 幕）
7. 05/06 幕宣传片无对应段（hardware / model 为网页独有叙事），保持不动

教训记录：**借鉴 = 取故事线与信息点，表述必须重写为网页风格**；
评委若对照视频，应看到"同源不同文"，而非字幕摘抄。
