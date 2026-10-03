# GlycoGarden Homepage 故事链设计

> 文档用途：指导首页叙事、文案、交互、动画和美术制作；本文件不直接修改 `fudan/wiki` 代码。
>
> 本版核心：先讲清糖链为什么重要，再讲为什么难，最后让 GlycoGarden 作为答案自然出现。首页只负责让人记住项目的意义、核心价值和完整逻辑，不承担技术说明书的职责。

## 一、本轮结论

综合此前 `dry wiki`、`homepage设计` 对话及当前反馈，首页必须满足：

1. **故事先于功能**：先交代背景、现实意义和科学困境，再出现项目名与工程方案。
2. **花园隐喻贯穿全页**：不是把技术模块画成几张花园卡片，而是让观众亲眼看见一座花园被建立起来。
3. **互动必须有推广价值**：互动帮助理解因果，不把阅读变成操作任务；只滚动也能看懂全部故事。
4. **蝴蝶是唯一引导角色**：不使用园丁的手或酵母作为叙事主角；蝴蝶负责带领视线、触发变化并连接每一幕。
5. **字体严格收敛**：全首页只有三档字号，不额外制造标签字号、按钮字号和数字大字。
6. **文字少而准**：每屏只保留一个标题和一句解释，技术名词、参数、状态表与完整证据进入内容页。
7. **开场必须重做**：现有开窗动画含义弱、视觉不明显、窗框遮字，不能再作为首页第一事件。

因此，本版不再以“打开庄园窗户”为序章，而沿用 promotion video 最清楚的进入方式：

**穿过显微镜，看见细胞表面的糖链森林。**

## 二、首页要让评委记住什么

评委离开首页时，只需要准确记住四件事：

- 糖链是细胞表面重要却难读的生物信息，会改变蛋白质和细胞的命运。
- 糖链不是照着固定模板复制出来的，传统逐个构建是一场缓慢的 hit-or-miss struggle。
- GlycoGarden 是一个基于酵母底盘、用于**构建、追踪、保留并学习糖链状态**的活体平台；但首页视觉不把酵母画成故事角色。
- 它把多样性变成带身份、带地址、能被模型与实验共同理解的 living atlas。

### 一句话主线

**在每个活细胞表面，都生长着一座尚未读懂的糖链森林；GlycoGarden 让这些隐藏而混乱的变化，成为能够被构建、追踪、找回和学习的活体花园。**

### 情绪曲线

```text
惊奇：细胞表面还有一层未被读懂的森林
  ↓
在意：糖链参与折叠、运输、信号与分子识别等重要过程
  ↓
困惑：糖链没有固定图纸，只能在复杂过程中被组装
  ↓
期待：如果能让每一种变化都留下身份呢？
  ↓
建立：蝴蝶穿过纠缠，带观众进入 GlycoGarden
  ↓
掌控：状态被构建、记录、保留并放入地址
  ↓
开放：真实细胞与虚拟细胞共同学习，花园成为活体图谱
```

## 三、八段连续故事（序幕 + 六幕 + 终幕）

全页只保留蝴蝶这一个引导角色。它不是装饰性悬浮物，而是连续叙事中的“视线指针”：从显微镜进入糖链森林，在重要作用之间停靠，在纠缠温室中寻找路径，最后落到 GlycoGarden 标志并带观众看完整座花园。不得再加入园丁的手或卡通酵母与它争夺叙事中心。

### 序幕：The unseen forest

**这一幕只回答：糖链是什么，为什么值得看。**

开场直接是一块正在调焦的显微镜视野。模糊的细胞边缘逐渐清晰，细胞表面的 SNFG 糖链继续生长为五色花。镜头不是穿过窗户，而是穿过镜片进入微观森林。

首屏构图采用“文字安全区 + 显微镜主视觉区”，窗框、枝叶和镜片都不得盖住文字。桌面端文字放在左侧约 40% 安全区，显微镜主体在右侧；移动端文字在上、镜片在下。

**首页文案**

> On every living cell grows a forest we are only beginning to read.
>
> Beyond DNA and proteins, glycans form another language of life.

**动画**

- 进入页面即可看到标题，不能先黑屏、先等动画或先被遮挡。
- 首次滚动只完成一次“失焦 → 清晰 → 糖链开花”。
- 不滚动时 1.5 秒后自动完成调焦，不能把用户困在首屏。
- reduced motion 直接显示调焦后的关键帧。

**明确删除**

- 删除左右窗扇打开、厚重石拱、黄铜窗扣和遮住中间文字的前景窗框。
- 不再出现 `Scroll to open the window`；引导语只保留简短的 `Scroll to focus`，并在调焦完成后消失。

---

### 第一幕：Small structures, vital roles

**这一幕只回答：糖链为什么重要。**

显微镜中的糖链森林向外展开，变成一张简洁的生命活动网络。蝴蝶依次停在四朵糖链花上，每次停靠只点亮一个作用：帮助蛋白折叠与质量控制、参与细胞内运输、介导分子识别、影响细胞信号。画面强调糖链广泛参与生命过程，不建立“某种糖链直接造成某类疾病”的因果关系。

这一幕不展示 Cancer、therapeutic protein、viral antigen、CDG 四个疾病或应用卡片。它们只在终幕以 research direction / potential application 出现，与“糖链的重要作用”明确分开。

**首页文案**

> Glycans help proteins fold and move, and help cells signal and recognize.
>
> Small structures on cells and proteins take part in vital biological decisions.

**主动互动**

蝴蝶停靠后，花朵旁出现正文同字号提示：

> Hover or tap a bloom to reveal its role.

桌面端 hover、移动端 tap 会依次点亮 `fold / traffic / recognize / signal`。若用户不操作，滚动会自动依次演示，任何选项都不是继续阅读的门槛。

**价值落点**：糖链不是表面的装饰，而是生命过程中的重要参与者。

---

### 第二幕：A garden with no blueprint

**这一幕回答：既然重要，为什么仍然难以工程化。**

左侧是一条清楚的 `DNA → protein` 图纸；右侧是一座没有固定图纸的 Golgi 温室。酶、供体、运输和细胞状态共同塑造输出，不同糖链从复杂的时空过程里长出，路线逐渐纠缠。蝴蝶从图纸一侧飞入温室，尝试沿着反应路线前进，却被不断变化的路径挡住。

视觉重点不是“知识点很多”，而是“我们无法像复制 DNA 那样直接抄出目标糖链”。promotion video 中的 random enzyme collisions 与 slow hit-or-miss struggle 在这里转化成一个可见冲突：蝴蝶每触碰一个酶的位置，输出花型都会改变，但仍很难直接抵达目标。

**首页文案**

> Glycans are assembled, not copied.
>
> One change at a time turns design into a slow, hit-or-miss search.

随后全屏短暂停顿，只留下一个科学问题：

> What if every glycan state could be built, remembered, and found again?

温室右侧出现正文同字号的轻提示：

> Drag one enzyme and watch the garden change.

这是一次可选的单步互动。拖动后只展示一次清楚的输入—输出变化，不运行真实模型；不操作时由滚动自动演示。科学问题出现后，背景中的纠缠温室变暗，只留下蝴蝶与一条逐渐亮起的路径，为下一幕转场。

**价值落点**：问题不只是“做出某个糖链”，而是如何系统地探索并理解一整片状态空间。

---

### 第三幕：We are GlycoGarden

**这一幕让项目作为答案正式出现。**

蝴蝶沿第二幕末尾亮起的路径穿过藤蔓。纠缠的枝条不是突然消失，而是在它飞过的位置逐渐重新排列成 Logo 的花瓣与规则花床；项目名和一句平台定义第一次完整出现。这里要有一次真正的视觉停顿，不急着罗列实验步骤。

**首页文案**

> We are GlycoGarden.
>
> A living platform to build, trace, retain, and learn from glycan states.

随后只保留一句价值承诺：

> Not one final glycan, but a garden of states that keep their stories.

promotion video 的结句 **From complexity to control** 可以作为非常轻的场景题记出现一次，不与主标题争夺层级。

**价值落点**：GlycoGarden 的创新对象不是一个终产物，而是“可解释、可追踪、可继续学习的多状态平台”。

---

### 第四幕：Grow diversity. Keep identity.

**这一幕把实验设计压缩成一个连续、可见的生长过程。**

蝴蝶沿同一条花园路径经过四个连续区域：

```text
Clear the background
  → Program variation
  → Record identity
  → Retain the living clone
```

画面中，过度蔓生的糖链背景先变得清楚；不同颜色的设计模块在花床中组合；不同花型从同一规则底盘生长；一枚身份植物牌始终与对应花型相连；最后形成一组带身份、可区分的活体状态。这里不出现卡通酵母形象，酵母底盘的信息由简洁文字或进入 Design 页面后再说明。

首页不出现 `ΔOCH1`、具体 promoter、CTS、catalytic domain、barcode 序列、ACE2 等名词。它们属于 Design、Engineering 和 Parts。这里让动作承担技术信息。

**首页文案**

> Grow diversity without losing identity.
>
> Each living state is programmed, recorded, and kept retrievable.

**价值落点**：多样性不再等于混乱；每一种状态都有身份，也能被保留下来。

---

### 第五幕：Give every state an address

**这一幕让 Hardware 成为故事的必然下一步。**

前一幕形成了许多带身份的活体状态，问题自然变成：怎样把单个状态分开、放好，并在之后找到它？蝴蝶沿着身份标签的光线飞向流道，镜头连续完成：

```text
one cell → one droplet → one confirmed well → one address
```

目标单细胞液滴被识别并引导到打印口；只有收到喷口确认后，对应孔位才点亮。细胞只画成液滴内部的简洁光点或轮廓，不塑造成角色。蝴蝶跟随同一束身份光落到孔位，镜头拉远后，孔板自然延展为规则花圃，一块 living array 开始形成。

**首页文案**

> Diversity becomes useful when every state has an address.
>
> From one cell, to one droplet, to a traceable living array.

**状态边界**

角落仅用正文同字号标注 `Droplet-tracking and printing MVP`。不能通过动画暗示整套真实硬件已经完成自动化验证。

**价值落点**：状态不仅能被制造，还能被分离、定位和找回。

---

### 第六幕：Let the garden learn

**这一幕把 Model 放回工程闭环，而不是当作附加工具。**

左侧保留上一幕的真实阵列，右侧从同一孔位的倒影中生长出半透明 virtual greenhouse，内部只有四个简洁 Golgi 区室。蝴蝶把预测的光点带向实验侧，再把测量结果带回模型侧。循环只演示一轮，清楚表达双向关系：

```text
Design → Predict → Build → Measure → Learn
```

**首页文案**

> A living cell and a virtual cell, growing together.
>
> Prediction guides the next experiment. Evidence reshapes the next prediction.

首页不放四区室百分比、求解参数或完整控制台。`virtual cell` 是叙事名称；科学上应表述为 mechanistic prediction model / virtual counterpart，不称 validated digital twin。

**价值落点**：GlycoGarden 不只是保存结果，也能让每轮实验为下一轮提供方向。

---

### 终幕：The living atlas

蝴蝶从模型闭环向上飞，镜头随之抬高。前六幕中的元素第一次同时出现在同一座花园：显微镜入口、糖链花床、身份植物牌、液滴流道、规则阵列和虚拟温室。此时观众才看见一路走过的完整 GlycoGarden。

四条小径从花园延伸到潜在研究方向：

- Cancer research
- Therapeutic protein engineering
- Viral-antigen screening
- CDG research

它们必须标注为 research direction / potential application，不能表现成已完成的医疗或产业成果。

**首页文案**

> From hidden variation to a living atlas.
>
> One garden. Many glycan states. More questions we can finally begin to ask.

最后以一张很短的团队带收尾：2—3 张真实工作照片或草图、当前阶段和一句人话。

> The garden is still growing. See what we built, what we learned, and what comes next.

## 四、跨幕连续性：整页是一镜到底的花园

现有首页割裂的根因，是每一幕都像一张独立背景图：色温、地平线、纹理密度和主视觉位置同时改变。新版不再为八段各画一张互不相关的“大背景”，而使用一个共享世界底图和少量按需变化的场景层。

### 共享的视觉锚点

- **同一条蝴蝶路径**：上一幕的离场位置必须等于下一幕的入场位置，不能瞬移。
- **同一条地平线**：花园地面和温室基线保持连续，只随镜头推进缓慢升降。
- **同一组五色糖链花**：颜色含义保持一致，不在不同幕随意换色。
- **同一束光**：从显微镜的冷蓝光逐渐过渡到花园暖光，再变为模型的蓝紫光，不突然切换色板。
- **同一个身份光点**：第四幕的植物牌光点进入流道、点亮孔位，再成为模型反馈信号。

### 八段转场表

| 从哪里到哪里 | 连续动作 | 背景如何变化 |
| --- | --- | --- |
| 序幕 → 第一幕 | 蝴蝶飞出显微镜圆形视野 | 镜片边缘扩展成花园拱形构图，细胞表面糖链变成近景花朵 |
| 第一幕 → 第二幕 | 蝴蝶从最后一朵花飞入花心 | 花心纹理放大并变成 Golgi 温室结构，不能直接换一张图 |
| 第二幕 → 第三幕 | 纠缠路径中出现一条亮线 | 藤蔓沿亮线重排为 Logo 与规则花床 |
| 第三幕 → 第四幕 | Logo 中的五色花向两侧展开 | 花瓣落到同一地面，形成 clear / program / record / retain 四段路径 |
| 第四幕 → 第五幕 | 身份光点从植物牌向下流动 | 花园水渠逐渐收窄为微流控流道 |
| 第五幕 → 第六幕 | 点亮孔位产生倒影 | 孔板倒影延展成 virtual greenhouse，实体阵列始终留在左侧 |
| 第六幕 → 终幕 | 蝴蝶沿闭环向上飞 | 镜头连续拉远，前述场景在同一地图中汇合 |

### 背景减法规则

- 每个视口最多只有一个主视觉、一个环境层和一个轻前景层。
- 文案背后保持低纹理安全区；藤蔓、花朵、玻璃框架不得穿过文字。
- 不使用每幕不同的大面积复杂插画；优先复用天空、地面、温室骨架、光线与花床。
- 转场用形态延续、遮罩和位移完成，不用整屏闪白、硬切或突然改变纸张底色。
- promotion video 的参考重点是镜头推进、形态变换和清楚的视觉隐喻，不是把视频逐帧搬到网页。

### Promotion video 的网页化风格

- 保留显微镜冷蓝光、柔和水彩晕染、SNFG 五色结构开花和由微观向花园推进的镜头感。
- 用干净的扁平分层与少量纸张纹理表达，不堆叠庄园建筑、书架、厚重窗框和大量装饰植物。
- 每一幕的中心只留一个清楚的形态变化，例如“花心变温室”“水渠变流道”，让动画像 promotion video 一样一眼可读。
- 科学对象使用清晰轮廓，环境使用低对比柔边；蝴蝶和当前互动对象是画面中对比度最高的元素。
- 全页维持由蓝绿到暖金、再到蓝紫的单一色温旅程，不为每幕重新配一套颜色。

## 五、文字密度与字体规则

### 只使用三档字号

严格复用全站 token：

| 层级 | Token | 用途 |
| --- | --- | --- |
| 页面主标题 | `--garden-text-h1` | 全首页仅首屏主标题使用一次 |
| 章节标题 | `--garden-text-heading` | 各段标题与 `GlycoGarden` 项目名 |
| 正文 | `--garden-text-body` | 解释句、按钮、标签、状态、图注、导航和所有其他文字 |

- 不用新的 `px`、`rem`、`clamp()` 字号。
- 不允许 eyebrow、kicker、label、button、caption 再各自形成字号层级。
- 兼容别名最终也必须落回以上三档。
- 不使用全大写和 `text-transform: uppercase`。

### 只使用两套字体角色

- `--garden-display`：首屏标题、章节标题、项目名。
- `--garden-body`：正文、标签、按钮、导航、状态与图注。

三档是字号，不是三套字体。不要用第三种装饰字体制造“高级感”；高级感来自构图、留白和节奏。

### 每屏字数预算

- 首屏：主标题不超过 16 个英文词，解释句不超过 14 个英文词。
- 普通场景：一个标题 + 一句解释，总计控制在 24—32 个英文词。
- 状态说明：最多一行，不单独使用更小字号。
- 任一桌面视口中不得同时出现四张长文本卡片。
- 手机首屏必须无需滚动即可看见完整主标题，主视觉不能压住文字。

## 六、交互与动画规则

### 四个轻互动

| 场景 | 用户动作 | 屏幕提示 | 不操作时 |
| --- | --- | --- | --- |
| 序幕 | 滚动或轻拖调焦 | `Scroll to focus` / 手机端 `Swipe to focus` | 1.5 秒后自动调焦 |
| 第一幕 | hover / tap 糖链花 | `Hover or tap a bloom to reveal its role` | 随滚动依次点亮四种作用 |
| 第二幕 | 拖动一个酶到相邻区室 | `Drag one enzyme and watch the garden change` | 自动演示一次输入—输出变化 |
| 第四幕 | 跟随发光身份牌 | `Follow the glowing tag` / 手机端 `Tap the tag to trace it` | 身份光点自动进入下一幕 |

终幕的路线选择属于导航，不计入科学互动。互动只用于让观众理解“作用、非模板组装、身份追踪”三个关键概念，不添加小游戏式计分、通关和重复操作。

### 互动提示的字体与状态

- 所有操作提示使用 `--garden-text-body` 和 `--garden-body`，不新增更小的提示字号。
- 提示放在互动对象附近但不覆盖对象；使用半透明浅纸底和足够对比度。
- 只有组件进入可操作状态后才淡入提示，完成一次操作或离开视口后淡出。
- 桌面端使用 `hover / drag / scroll`，触屏端自动替换为 `tap / swipe`，不能在手机上显示错误操作词。
- 提示必须能被键盘 focus 触发；可拖动元素同时提供点击或方向键替代。
- 每个互动只出现一次简短动词指令，不附带第二段解释。

### 动画必须遵守

- 先显示关键信息，再播放装饰动画；任何动画都不能挡字。
- 一个视口只发生一个主要事件。
- 所有关键动作都能停在有意义的静态关键帧。
- 手机端减少景深层和横向移动，不缩小文字换空间。
- `prefers-reduced-motion` 下用八张关键帧静态图串起同一故事。
- 蝴蝶负责跨幕衔接与互动指向；在正文阅读区停到边缘或落到花朵上，不悬浮遮字。

## 七、轻量组件与性能预算

首页参考 promotion video 的叙事与镜头语言，但不把整段视频或逐帧序列作为背景。视觉应由可复用 SVG、CSS、少量压缩图片和 transform 动画构成。

### 资源预算

- 首屏关键资源（图片、SVG、首页专属脚本）压缩后目标不超过 **700 KB**。
- 首屏之后的单个场景新增资源目标不超过 **200 KB**，整页专属视觉资源目标不超过 **2.5 MB**。
- 首页增量 JavaScript gzip 后目标不超过 **120 KB**；复用现有 Vue、GSAP 和 ScrollTrigger，不引入第二套动画库。
- 单个 SVG 尽量低于 **50 KB**；复杂水彩纹理输出 AVIF / WebP，不使用未经压缩的 PNG 大背景。
- 不使用 WebGL、重型 3D、持续粒子系统、自动播放背景视频或高帧数 sprite sequence。

### 加载策略

- 首屏只预加载显微镜、首屏糖链和蝴蝶；第二幕之后的素材在接近视口时再加载。
- 所有图片声明固定宽高或 `aspect-ratio`，避免加载后页面跳动。
- 八段共用天空、地面、温室骨架和蝴蝶素材，不为每幕下载一套近似背景。
- 非首屏图片使用 `loading="lazy"` 与 `decoding="async"`；重要 SVG 可内联，装饰 SVG 使用外部缓存文件。
- 字体沿用站内已有自托管字体，不新增远程字体和额外字重。

### 动画实现

- 首页只建立一套主时间线和必要的 ScrollTrigger；组件卸载时统一销毁时间线、observer 和事件监听。
- 高频动画只改变 `transform` 与 `opacity`，避免连续修改布局属性、大片 `filter`、`backdrop-filter` 和阴影。
- pointer / scroll 回调节流；监听器使用 passive 选项；不可在每帧创建 DOM 或 Vue 响应式对象。
- 蝴蝶使用同一个 SVG 实例沿路径移动，不在每一幕复制一个组件。
- 移动端减少前景层、模糊和视差幅度；低性能设备与 reduced-motion 直接使用静态关键帧。

### 性能验收目标

- 中档手机与普通校园网络下，首页主要内容应立即可读，不能等待动画资源加载后才显示文字。
- 目标：LCP < 2.5 s、CLS < 0.1、INP < 200 ms；以本地 production build 和移动端节流测试为准。
- 页面滚动过程中不出现持续掉帧；互动响应不依赖完整场景全部下载完成。
- 任一素材加载失败时显示简洁静态背景，正文、蝴蝶路径和导航仍可使用。

## 八、首页出口设计

故事没有讲完之前，不放大型 CTA，不在每一幕把评委带走。顶部导航保持可用，正文只在必要处保留低权重文字链接。

终幕之后一次性给出四个阅读方向：

| 观众想继续了解 | 主入口 | 辅助入口 |
| --- | --- | --- |
| Why does this matter? | Description | Human Practices |
| How did you build the garden? | Design / Engineering | Parts / Experiments |
| How does the living array work? | Hardware | Measurement |
| How does the garden learn? | Model / Software | Results |

再补充 Team、Attributions、Notebook、Visual Design 等完整站点入口。Garden Passport / Estate Map 可以记录访问，但不能在首页故事中途打断观看。

## 九、现有首页组件的改造映射

| 当前结构 | 新设计处理 |
| --- | --- |
| `home-prologue` 的开窗场景 | 删除窗扇、石拱和黄铜锁；改为显微镜调焦与细胞表面森林 |
| `ProblemAct` 的四张 evidence cards | 删除疾病卡片；改为蝴蝶依次点亮 fold / traffic / recognize / signal 四种作用 |
| `TangledGardenAct` | 保留纠缠感，加入 DNA/protein 图纸对照、一次拖动提示和全屏科学问题 |
| `WeAreGardenAct` | 蝴蝶沿亮线进入，藤蔓连续重排为 Logo；减少重复价值句 |
| `PrepareGroundAct` + `DefineRecordAct` | 合并成一幕连续生长：clear → program → record → retain |
| `DropletArrayAct` | 强化 one cell → one droplet → confirmed well → address |
| `LearningLoopAct` | 简化为 living cell ↔ virtual cell 的一轮学习闭环 |
| `LivingAtlasAct` | 保留终景，应用路线与全站导航只在这里展开 |
| `ButterflyGuide` | 全页只保留一个实例，停靠点同时承担转场与互动指向，不遮挡正文 |
| `working-notes` | 改为真实团队照片/草图 + 一句当前问题，减少三栏文字 |

新版应从当前九个 manifest 节点收敛为八个视觉场景：序幕、意义、困境、项目亮相、构建与身份、地址、学习、终景。代码可以继续拆组件，但观众感知到的章节不能重新膨胀。

## 十、美工任务单

### 八张关键帧

1. 蝴蝶进入显微镜，调焦后出现细胞表面的糖链森林。
2. 蝴蝶停靠四朵糖链花，点亮 fold / traffic / recognize / signal。
3. 蝴蝶在 DNA 图纸与无模板 Golgi 温室之间寻找路径。
4. 藤蔓沿蝴蝶的亮线重排为 GlycoGarden Logo 与规则花床。
5. 蝴蝶沿 clear / program / record / retain 路径追踪一个身份光点。
6. 身份光点随液滴落入确认孔位，孔板成为 living array。
7. 蝴蝶在真实阵列与 virtual greenhouse 之间带回预测和证据。
8. 蝴蝶向上飞，镜头拉远为完整 living atlas。

### 分层素材

- 显微镜：镜片遮罩、失焦细胞、清晰细胞、糖链、五色花分别分层。
- 重要作用场景：四朵糖链花、fold / traffic / recognize / signal 四组轻量图形分别分层。
- 温室：DNA 图纸、CGC/MGC/TGC/TGN、酶、供体、纠缠藤蔓分别分层。
- 蝴蝶：复用现有品牌蝴蝶，提供飞行、停靠、后退、轻触四种状态，不再设计其他角色。
- 平台路径：clean / program / record / retain 花床、身份牌和身份光点分别分层。
- 液滴：空、单细胞光点、多细胞光点、分流、喷口确认、孔位点亮。
- virtual greenhouse：半透明温室、四区室、预测花型、实验反馈光点。
- 终景：显微镜入口、花床、流道、阵列、虚拟温室、四条应用路径独立分层。

### 交付要求

- 原始分层文件 + 1920×1080 WebP 预览；可动画元素优先透明 PNG / SVG。
- 每张图标注桌面和手机安全裁切区，文字区域必须留空。
- 文案不烘焙进图片，由网页统一渲染。
- 每个场景提供 reduced-motion 静态关键帧。
- 保存草图、版本、作者与日期，用于 Visual Design 和 Attributions，体现真实团队创作过程。

## 十一、科学表述边界

- Hardware 当前称为 **droplet-tracking and printing MVP**。
- virtual cell 是叙事名称，科学本体是 mechanistic prediction model / virtual counterpart。
- 当前模型能力是由 promoter strength 与四区室 enzyme distribution 正向预测 N-glycoform profile；未验证前不称 digital twin。
- reverse design 未完成验证前属于 future direction。
- Cancer、therapeutic protein、viral antigen、CDG 均属于 potential application / research direction。
- `ΔOCH1`、随机化、barcode、clonal retention 等必须按最终实验状态使用 Validated / Built / In progress / Proposed，不把设计写成结果。

## 十二、验收标准

- 打开首页 5 秒内能看见完整标题，并知道主题与细胞表面糖链有关。
- 开场没有窗框遮字，没有必须完成的推窗操作。
- 前 30 秒能讲清“糖链重要”与“糖链无固定模板”两件事。
- GlycoGarden 出场前，问题和科学问题已经成立；出场后一句话说清平台价值。
- 只滚动、不点击，也能复述：隐藏森林 → 改变命运 → 无模板困境 → GlycoGarden → 身份 → 地址 → 学习 → living atlas。
- 首页可见文字只使用 H1、章节标题、正文三档字号。
- 每屏只有一个标题和一句核心解释，没有四张长文本卡片同时争夺注意力。
- 蝴蝶路径连续贯穿全页，Hardware 与 Model 都是故事自然发展的下一步。
- 动画不遮挡文字；手机端与 reduced-motion 模式仍能完整理解。
- 终幕之前没有大型 CTA 分流；终幕之后能够清楚进入各内容页。
- 第一幕不把糖链与四类疾病建立直接因果，疾病和应用只在终幕按研究方向出现。
- 八段背景共享地平线、光线和关键素材，幕间没有硬切、杂乱背景或角色瞬移。
- production build 后达到资源预算，移动端节流测试无明显卡顿。

## 十三、依据材料

- `art/promotion video/GlycoGarden_Promotional_Video(1).vtt`：显微镜、undiscovered forest、another language of life、random enzyme collisions、hit-or-miss struggle、living library、from complexity to control。
- `fudan/docs/superpowers/specs/2026-07-12-glycogarden-wiki-redesign-design.md`：英式浪漫庄园、连续故事、花园隐喻、互动与性能原则。
- `glycogarden/README.md`、`glycogarden/MODELING.md`：模型的真实输入、四区室分布、反应网络与稳态预测边界。
- `hardware/README.md`：单酵母液滴识别、追踪、喷口确认、孔位记录与 MVP 边界。
- 此前 `dry wiki` 对话：故事链完整、有推广价值的互动、三档字号、视觉设计过程与“活人感”。
- 此前 `homepage设计` 对话：背景和问题优先、花园隐喻、实验思路、交互、美工参与及 promotion video 创意。
