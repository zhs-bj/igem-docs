# GlycoGarden Homepage 故事链、视觉与交互设计 v4.1

<!-- Hallmark · 文档自评（非浏览器验收）：理念 4 / 层级 4 / 可执行性 4 / 项目针对性 5 / 克制 4 / 结构变化 4 -->

> 更新：2026-10-02。基于当前 HomeStory.vue、Description、Design 与本轮队长/用户反馈，直接修订 v4。
>
> 本文是下一轮首页实施依据。英文引文为拟上线文案；中文为设计说明。文中“幕标题”用于团队定位，并不意味着网页每幕都要渲染一个大标题。
>
> 本轮交付：修订设计文档，以及 assets/homepage-v4-study/index.html 中第四至六幕的代码动效试样。生产首页另按本规范实施。

## 一、先把科学主线讲正确

### 1.1 科学难题、项目构想、研究流程是三个层次

**科学难题**：蛋白质的氨基酸序列可以从编码序列推导；最终糖链却没有类似的直接模板。基因影响合成过程，但酶的丰度、定位、底物和细胞环境共同影响输出。因此，糖链的遗传来源、结构和功能之间的关系更难被预测、拆解和研究。不能写成“糖链与基因毫无关系”，也不能把蛋白质所有功能都说成由基因一一决定。

**项目构想**：通过受控随机化，构建具有不同糖基化程序和可能糖链表型的酵母文库；保留可回收的活体成员及可读取的遗传记录，让研究者能够从感兴趣的表型追溯到被改变的设计变量。可借用“解码糖链”隐喻，但平台是在建立可研究的联系，不是已经破解普适的糖链密码。

**用户研究流程**：研究者带着问题来到文库，用适合问题的实验检测或结合筛选寻找候选，回收感兴趣的细胞/克隆，再读取其 barcode 或相关 DNA 状态，解析设计变量的基因型。随后结合复测、糖链表征和模型解释研究关系。

```text
共同酵母底盘
  → 预定义设计变量发生随机组合，形成文库
  → 根据研究问题检测 / 筛选表型
  → 定位并回收感兴趣的候选
  → 读取 barcode / DNA 状态，解析被改变的设计变量
  → 复测与结构表征，研究基因型—糖链表型—功能的关系
```

这里的“barcode”是记录/索引途径，不天然等于糖链序列。只有具备相应的编码映射或 DNA 验证，它才能用于解析设计变量。抗体等结合探针的阳性信号也不等于完成了糖链结构鉴定。

### 1.2 与当前项目资料的对应

| 资料 | 支持的内容 | 首页处理 |
| --- | --- | --- |
| Description / Why Glycans Remain Difficult to Engineer | 无直接模板；结构、功能与合成过程难以关联 | 作为第二幕真正的科学难题 |
| Description / Our Solution、Build / Diversify / Connect | 活体文库、受控多样性、选中表型追溯程序 | 作为第三幕总介绍与后续故事主线 |
| Design / Diversify | 预定义表达与定位模块经随机重组形成不同程序，状态保留 | 第四幕明确说 controlled randomization，不写无限制随机突变 |
| Design / Model | 机制推演；设计变量到定量输入仍需表征 | 虚拟侧只表示条件性推演，不能给未测细胞贴已知糖型 |
| Design / Hardware | 单细胞液滴、成像与已记录孔位；占据检测不等于表型检测 | 第六幕解释样本如何可定位和回收 |
| Design / Connect 的 TODO + 本轮用户澄清 | 具体读出/条码架构仍待定；用户明确了先筛选再解读的思路 | 采用用户最新流程作为拟议主线，检测手段作为例子，不宣称已完成 |

资料路径：`fudan/wiki/pages/description.md`、`fudan/wiki/pages/design.md`。后续 Design 的 Connect 正文需要由项目团队同步补全；此次不改动这些源页面。

## 二、叙事节奏：保留八个段落，但每段可以有不同形式

总体保留“序幕 + 七幕”。蝴蝶是唯一视觉向导，酵母/候选是被观察对象，两者不能混为同一科学实体。

| 段落 | 阅读形式 | 视觉任务 |
| --- | --- | --- |
| 序幕 | 品牌与清晰操作提示 | 点击镜片，聚焦 |
| 第一幕 | 场景中的完整叙述 + 四个短例子 | 发现糖链的作用 |
| 一到二的桥 | 一句独立的转折，留出呼吸空间 | 同一个糖链标本翻到其“遗传来源”一侧 |
| 第二幕 | 对照图旁的连续解释，问题句收束 | 明确缺少直接解码关系 |
| 第三幕 | GlycoGarden 名字成为视觉中心；随后读完整介绍 | 穿过门，逐步显露花园内部 |
| 第四幕 | 两段旁白沿同一舞台推进 | 受控随机化形成候选群体；模型解释机制 |
| 第五幕 | 用研究者的具体问题开场 | 检测、筛选，出现感兴趣的候选 |
| 第六幕 | 样本旅程沿路径展开，文字逐步接力 | cell → droplets → array → recovery → barcode |
| 第七幕 | 一段回望式结尾 + atlas 远景 | 收回“遗传来源与表型的联系” |
| 出口 | 独立索引 | 按问题进入深入页 |

只有序幕、第三幕品牌揭晓和结尾需要强烈的展示文字。其余段落可用正文开场、行内强调、图旁注释或单句问题。保持语义标题供辅助技术导航，视觉上不必都放大。

## 三、逐幕文案与画面

### 序幕：看见之前，先聚焦

**画面**：复用当前 `story-stage`、`stage-lens`、`lens-flowers`；镜片外失焦，镜片内也有清晰度变化。文字不能被 blur 层影响。

> GlycoGarden
>
> Every living cell carries a forest we are only beginning to understand.
>
> Fudan iGEM 2026

**必须可见的操作提示**：

- 初始按钮：`Click the microscope to focus`；触屏可用 `Tap the microscope to focus`。
- 镜片本身也必须是可点击、可键盘聚焦的目标，不能提示点镜片却只有下方按钮能响应。
- 键盘辅助文字：`Press Enter or Space to focus.`
- 聚焦后：`Now scroll to explore the glycan forest.`
- 保留自动聚焦兜底；聚焦后按钮状态不再误导用户“尚未聚焦”。
- reduced-motion：直接清晰，显示 `Scroll to explore the glycan forest.`

蝴蝶先在镜片边缘等待，聚焦后飞向糖链森林。禁止遮挡操作提示。

### 第一幕：这些细小的结构，为什么值得研究

不需要再放一个占满一行的口号标题。先读两段完整文字，再由四张既有过程卡补充例子。

> Across living systems, cells and proteins carry branching chains of sugars called glycans. These small structures help proteins fold and travel, influence how cells recognize one another, and take part in the signals exchanged between them.
>
> Changes in glycans can change how biological molecules interact. Understanding those changes could help researchers investigate immune recognition, protein behavior, and disease. But knowing that glycans matter is only the beginning.

**构图**：沿用当前 `forest-band`；正文上方偏左、约 42rem 的可读区域，过程卡仍在下方，不把所有段落强制居中。四个动画仅在出现时演示一次，读者不需要逐卡点击。说明文字始终可见。

SNFG 图例按钮：`Click to open the sugar-symbol guide`；打开后 `Close the sugar-symbol guide`。触屏与键盘可操作。

### 第一幕到第二幕：必须有的转折

> If a small change in a glycan can change what it does, how can we trace that change back to the cell's genetic instructions?

**转场**：四张过程卡逐渐退出视野，保留同一根糖链。背景森林连续但更安静；其旁出现 DNA / protein 的模板路线。蝴蝶从功能卡飞到糖链和 DNA 之间的空隙。空隙表达尚需研究的联系，而非“没有遗传影响”。

这句置于两个 section 之间，正常滚动即可读到，不需要按钮或额外的整屏停顿。

### 第二幕：困难在于缺少直接的“对应表”

语义标题可为 `A missing direct link`，视觉上由对照图和正文承担重点。

> For a protein, a coding sequence tells us the order of its amino acids. A glycan has no equivalent direct template. Its structure emerges as enzymes process sugars in a cellular environment, so reading DNA alone does not tell us the final glycan.
>
> This makes the path from genotype to glycan structure and function difficult to untangle. To study that relationship, researchers need ways to connect an interesting glycan phenotype back to the biological choices that helped produce it.

结尾只留下项目转折问题：

> Could a living library help us work backwards — from a glycan feature we care about to genetic changes we can read and study?

**画面**：保留当前 Golgi 四区室和 slider。前段是“编码序列 → 氨基酸序列”与“遗传变量 → 细胞过程 → 糖链分布”的对照；后段回到一个完整酵母轮廓，接第三幕入园。

**交互提示**：`Drag the slider to move the enzyme between compartments.`；辅助说明 `Use the arrow keys when the slider is focused.`。变化后明确写 `Illustration only — not a measured profile or model prediction.`

不操作时允许演示一次，用户触碰/聚焦后停止自动演示。位置变化说明局部环境的影响，不声称用这个 slider 就能解码糖链。

### 第三幕：GlycoGarden 正式出现，然后带人走进去

此处才使用醒目的 `GlycoGarden` 字样。现有页首小品牌不替代这里的登场。

> Welcome to GlycoGarden.
>
> We are Fudan iGEM 2026. We are developing a living yeast library that brings many different glycosylation programs together, with genetic records that can be recovered and read.
>
> Researchers could search this library for a glycan-related feature of interest, recover the yeast carrying it, and examine the genetic choices behind it. By making those choices traceable, GlycoGarden aims to bring glycan questions within reach of genetic investigation.

这里已经讲清“酵母文库、多样性、可记录、可追溯和研究用途”，不再使用 `Instead of treating every glycan state as a separate trial`。

**入园动画分四拍**：

1. 前幕酵母停在门前，蝴蝶落到门框上。名字先出现，第一句说明随后可读。
2. 提示 `Scroll to enter GlycoGarden.` 持续放在画面下缘。
3. 滚动驱动左右门扇打开，视点轻微前进，露出内部候选酵母与记录桌。门扇、门框、内部要是独立图层；不能将一张平面温室截图拉伸成假开门。
4. 门框从两侧离开，镜头停在一颗酵母上，第三幕的最后一句在稳定画面中读完，再接第四幕随机化。

阅读文字不随门扇一起旋转或放大。桌面动画段以约 1–1.5 屏滚动为上限，移动端改为开门前后两帧淡切。快速滚动不能丢失介绍；reduced-motion 显示开门后的完整内部与全部文案。

**美工资产**：现有 conservatory 图作为环境参考，最终需要 gate-frame、gate-left、gate-right、interior 四层，以及静态 open-gate poster。若分层未到位，先用两帧切换，不伪装成已经完成的三维漫游。

### 第四幕：同一个起点，随机组合出不同可能

用旁白开头，不重复“标题 + 左右卡片”。同一宽画面有主次两区：真实文库约 2/3，机制推演约 1/3；画面不是两个等大的仪表盘。

> We begin with a shared yeast background, then introduce controlled randomness. Genetic modules are recombined across the population, giving different cells different combinations of choices that affect glycosylation.
>
> The ingredients are chosen deliberately; their combinations vary. This creates a library of living candidates whose altered genetic states can be retained, even though the glycans they produce still need to be examined experimentally.

模型旁白，放在图旁而非第三段大正文：

> Alongside the experiments, a mechanistic model explores how enzyme abundance and location could influence glycan formation. It helps us reason about possibilities; it does not identify every cell's glycan in advance.

**画面推进**：

- 共同底盘保留相同细胞轮廓与尺度。
- 两类预定义模块以不同长度/纹理表示表达选择与定位选择。只有模块在随机组合，细胞不变成不同物种。
- 中央模块组合后分布到多颗酵母。排布疏密不等，不使用等概率树和整齐的穷尽组合表。
- 组合状态保留在细胞内部，细胞表面的糖链使用中性示意，不给每颗细胞指定已知纯糖型。
- 右侧以少量路径与分支表示机制推演，可展示“改变假设后路径的相对变化”，不产生与左侧逐细胞对应的 profile cards。
- 标签始终区分 `Living candidates · profiles unmeasured` 与 `Mechanistic exploration · conditional simulation`。

同步的是“正在讨论的变量”和阅读节奏，不是物理细胞到数字孪生的一一映射。这里的随机化是受约束模块组合，非全基因组随机突变。

### 第五幕：现在，让研究者的问题进入花园

不以技术名称开场；用一个具有上下文的问题：

> Which members of this library show the feature you are looking for?

接两段：

> A researcher might want to find cells that bind a particular probe, or investigate a glycan-related biological response. The question determines the assay: for example, a suitable antibody or another binding reagent could help reveal candidates with an interesting signal.
>
> We first look for the phenotype that matters. A candidate with the desired response becomes a lead for further study — its glycan structure and the genetic choices behind it are not yet assumed to be known.

**画面**：

1. 第四幕的许多酵母原位留下，模块推演区收起，不再出现虚拟细胞卡片墙。
2. 一条标有 `A question defines the screen` 的观察带经过文库；少数细胞出现可区分的信号标记。
3. 其中一个成为 `Selected candidate · genotype unread`。不能此时显示 promoter B / CTS C，也不能先出现“已知糖型”。
4. 接一句：`How do we recover this candidate and read its genetic record?`

探针只是研究场景示意，不把“抗体抗原”当成通用检测名称；具体试剂、选择阈值、展示载体与检测方法交由实验设计决定。结合信号不被画成完整结构解析。

不需要点击选择目标，不增加筛选器操作。用户滚动，旁白与示意同步走完。

### 第六幕：把候选找回来，才有机会读懂它

> An interesting signal is a starting point. To learn from it, we need access to the living candidate and a way to recover its genetic record.
>
> Our hardware is designed to isolate yeast in droplets and place accepted droplets into recorded wells. This makes individual library members accessible for culture and retrieval. After a candidate is selected and recovered, its barcode or retained DNA configuration can be read to investigate the design variables it carries.

最后一句：

> A recoverable cell turns a fleeting observation into a question we can test again.

**主画面**：cell → droplets → indexed array，一颗同样的酵母始终在液滴里；到孔位后才展开“取出 → genetic record → changed variables”的旁支。代码示例编号 `GG–042`、`B06` 均标注 illustrative。

**两种顺序必须区分**：

- 叙事顺序：第五幕先说明“为什么要筛选”，第六幕再解释“平台怎样让筛选结果可找回”。
- 实验时间线：硬件可能先建可寻址阵列，再在阵列上检测、定位阳性孔并回收；也可能先筛选再隔离。当前资料未锁定具体整合顺序，不能画成 hardware 必然在线识别糖链并分选。

建议主图采用可理解的“先隔离建阵列 → 对阵列进行实验检测 → 阳性位置 → 回收 → 读 barcode”分镜。第五幕的目标细胞是阅读上的预告，进入第六幕时用旁白 `First, each member needs a place where we can return to it.` 自然解释样本准备。

barcode / DNA 读取发生在回收后。输出只显示“解析设计变量”，不显示一条唯一的糖链结构。模型可以在此时以小型路径叠图重新出现，帮助解释被读出的变量；定量预测仍需要相应参数与实验验证。

状态：`Proposed workflow · see Hardware and Results for implementation status.` 不沿用未经此次核查的完成度口号。

### 第七幕：回到最初那条难以读取的联系

不堆应用卡片，正文和逐渐展开的花园远景一起收尾：

> A glycan does not come with a sequence we can simply read. But a living candidate can carry a genetic history we can return to.
>
> By generating diversity, finding useful phenotypes, and recovering the choices behind them, GlycoGarden aims to help researchers build connections between genotype, glycosylation, and function. Each recovered candidate becomes another opportunity to test those connections.

收束句：

> A living library. More ways to ask how glycans work.

atlas 表示不断积累的研究对象和关系，未读状态仍有空白，不把全部花格填成已解码数据库。蝴蝶从回收记录飞向花园门外，故事结束后才出现完整出口。

## 四、统一出口与所有交互提示

页内全站导航始终可用；“集中出口”指不在叙事中段重复放宣传视频、Design、Model 等大 CTA。美术图片、GG–042 标签、候选细胞均不是隐形链接。

最终出口以可读索引而非六张模板卡排列：问题作为链接，旁边一行说明；桌面可两栏，移动端一列。

| 链接文字 | 目的页 |
| --- | --- |
| Why are glycans difficult to study? | Description |
| How is the library designed? | Design |
| What can the model help explain? | Model |
| How are living candidates recovered? | Hardware |
| What have we tested and learned? | Results |
| Who is growing GlycoGarden? | Team |

索引上方提示：`Choose a question to explore the project.`。下方补充 promotion video、Engineering、Software、Human Practices、Parts、Notebook、visual design 的普通文字链接，根据现有真实路由连接。

### 交互提示的统一规则

| 元素 | 操作前提示 | 操作后/状态反馈 |
| --- | --- | --- |
| 镜片与调焦按钮 | Click / Tap the microscope to focus | Now scroll to explore the glycan forest |
| Golgi slider | Drag the slider to move the enzyme between compartments | 当前区室名 + Illustration only |
| SNFG 折叠图例 | Click to open the sugar-symbol guide | Close the sugar-symbol guide |
| 第三幕入园 | Scroll to enter GlycoGarden | Continue scrolling to discover the library |
| 可暂停的持续动画（若保留） | Pause animation | Resume animation |
| 最终导航 | Choose a question to explore the project | 原生链接目的明确 |
| 试样播放控件（仅评审页） | 点击按钮预览各个分镜 | 显示当前分镜名 |

所有提示可见、紧邻目标，不只依赖 hover、光圈、鼠标形状或 aria-label。可键盘操作的控件提供 focus-visible；触屏不需要 hover。持续超过五秒的装饰动画需可暂停，否则停在关键帧。首页主动科学交互仍只有聚焦与 slider，图例/暂停属于阅读辅助。

## 五、视觉：克制的科学插画与连续空间

### 5.1 Hallmark 在本项目里的使用方式

已安装官方仓库 Nutlope/hallmark 的 skill。采用其结构节奏变化、真实文案、减少模板卡片与无意义动画的要求。

基底是 Narrative Workflow，但按项目故事调整：不套编号大标题，不改变全站导航，不轮换掉现有品牌主题。沿用 Outfit、garden palette 和项目约定的三档文字 token。这里的 Design.md 是科学设计页面，不是 Hallmark 意义上的全站视觉系统文件。

视觉关注的是“留白、形状控制、层次、线条、节奏、科学语义”，并非用渐变发光制造高级感。

### 5.2 第四幕两侧怎么画

**实物侧**：一枚偏椭圆、有出芽细节的酵母轮廓，细胞壁双线，内部 Golgi 用少量流畅曲线；生物图形采用二维标本插画。强调结构比例，不增加拟真材质或装饰性粒子。

**虚拟侧**：同一生物过程的反应网络局部，保留白地/纸地，不画磨砂 HUD、悬浮仪表盘和无意义曲线。节点与路径有明确含义，文字说明“条件性机制推演”。

两侧之间只共享变量的两个符号，不画一条逐细胞实时同步的数据总线。真实侧先完成受控随机化，模型侧只点亮对应变量涉及的机制区域。

### 5.3 先用代码试样，再决定美工交付

局部试样：`assets/homepage-v4-study/index.html`。

试样只检验以下内容：二维细胞线稿是否清楚、随机组合是否可读、真实与推演是否能区分、筛选到回收解码的顺序是否明确。试样内的阶段按钮用于团队比较静态/动效，不是拟上线交互。

判断代码方案是否适合：
- 在实际显示大小下，细胞轮廓有生物辨识度，线条不显得机械粗重。
- 同一视觉对象跨幕可认，不靠持续发光吸引注意。
- 手机宽度下模块与细胞不会退化成挤在一起的彩点。
- 不依赖大量滤镜，图形有明确科学作用。
- 不把概念试样冒充终版美术；门景、植物画风与生物细节需要团队美工定稿。

实际渲染后的选择：代码承担状态切换、图层运动、连接线和标签；细胞与温室主体交给美工按下述接口替换。当前代码酵母可用于流程原型，但轮廓重复、手机上模块细节偏小，尚不足以作为首页终版主视觉。正式画面采用一颗放大的主角酵母和局部候选群体，移动端提供独立纵向构图。详见试样 REVIEW.md 与两张实际截图。

### 5.4 美工资产接口（代码不合适时可直接替换）

| 资产 | 交付方式 | 必须分层/保持 |
| --- | --- | --- |
| 入园门景 | SVG 分层或透明 WebP + 开门静态 poster | frame / left-door / right-door / interior，统一透视与光向 |
| 单颗酵母 | 首选 SVG；透明 WebP 可备用 | membrane / bud / golgi / module-a / module-b |
| 候选群体 | 复用同一细胞母版，少量经过审核的变化 | 改变模块而非随机改细胞物种，不能预先指定糖型 |
| 筛选读出 | 独立探针和 assay-signal 层 | signal 表示检测响应，不表示结构已鉴定 |
| 液滴与阵列 | 分层 SVG | cell / droplet / channel / well / selected-position |
| 遗传记录 | 代码原生标签与图形 | unread / recovered / read 三状态；不生成虚构序列 |
| 蝴蝶 | 复用 YeastButterfly.vue | 不再新增角色 |

建议统一插画 viewBox 为 1000 × 700，关键对象位于中心 70% 安全区域，另给移动端纵向构图；文字全部由网页渲染。动效导出需要静态 poster，先验证 SVG/CSS 分层足够再考虑视频/Lottie。

组件接口建议：
```ts
type StoryPhase =
  | 'common-chassis' | 'randomize' | 'library'
  | 'screen' | 'array' | 'recover' | 'read-record'
type VisualAsset = {
  mode: 'inline-svg' | 'layered-images' | 'video'
  poster: string
  layers?: Record<string, string>
  src?: string
}
// phase 控制叙事；更换美术只替换 assets，不改变实验顺序。
// candidate.genotypeKnown 在 read-record 前必须为 false。
```

## 六、布局与代码改造落点

| 当前 HomeStory.vue | 修改方式 |
| --- | --- |
| scenes 的 title / lines 统一渲染 | 增加 layout / paragraphs / bridge / prompt；标题可在视觉上收敛，保留语义层次 |
| roles → blueprint | 插入独立转折句，保留森林连续背景 |
| blueprint / story-question | 分开“科学难题”和“项目提出的研究途径” |
| garden | 品牌介绍 + 分层开门动画 + 内景承接 |
| identity | 受控随机化；模型机制旁注，不生成逐细胞 profile |
| address 所在位置 | 调整为按需求筛选的研究场景 |
| learn 所在位置 | cell / droplets / array + 回收 + 读取记录；model 不再单独占幕 |
| atlas | 回收基因型—表型关联的目标，未知保留未知 |
| stage-hint | 提示与可点击目标对应，聚焦后更新说明 |
| renderGuide | 锚点对应门、随机化模块、选中候选、孔位；阅读时停靠 |
| .rv 与 scene-visible | 正文默认可见，不回滚重播文字消失；动效只作用于必要图层 |
| story-exits | 集中问题索引，普通辅助链接随后 |

桌面保留前两幕既有构图，中段不强制每幕同样 42/58。第四幕为大插画与旁白，第五幕为提问和宽幅筛选景，第六幕为沿路径分布的短段落。移动端按同一 DOM 顺序自然纵排；不用复杂 pin 让长文字被画布挤压。

文字用现有三档 token，正文行高 1.65–1.75，宽度约 45–70 字符。不自行设第四档字号。新增字数用于解释因果，避免在正文和结尾问题中重复同一句话。

## 七、验收与实施顺序

先确定正文与科学关系，再整合资产。无需为本次设计文档更新运行生产构建。

- [ ] 序幕明确提示点击镜片，实际镜片与按钮均可操作。
- [ ] 每处交互都有可见的动作提示，触屏和键盘同样可用。
- [ ] 第一至第二幕有清晰转折，第二幕讲的是科学难题。
- [ ] 第三幕介绍多样酵母文库及研究价值，并有进入门内的连续画面。
- [ ] 第四幕明确随机化的对象是预定义遗传模块。
- [ ] 随机化之后未测细胞没有已知糖型或已解码基因型标签。
- [ ] 第五幕先由问题决定检测，再出现感兴趣候选。
- [ ] 第六幕区分样本准备顺序与叙事顺序；读 barcode 在回收之后。
- [ ] barcode、结合信号、DNA 状态与完整糖链结构未被混同。
- [ ] 模型的条件性推演与实验读出清楚区分。
- [ ] 各幕排版有节奏变化，蝴蝶与主要对象不同时抢注意力。
- [ ] 生产实施前检查 320 / 375 / 414 / 768px 与桌面、200% 文本缩放及 reduced-motion。
- [ ] 图层接口支持美工替换，静态 fallback 仍完整讲述流程。
- [ ] 所有深入页面入口在故事末尾集中呈现。

### 本轮检查记录

- 已以 Description、Design 校正科学问题、受控随机化与模型职责。
- Hallmark 已安装到个人 skills 目录，本轮按文件读取使用；下一轮可自动发现。
- 视觉试样与渲染检查记录见 assets/homepage-v4-study/REVIEW.md。
- 本文不把试样当作生产首页，也不把拟议筛选/条码流程写成已验证成果。
