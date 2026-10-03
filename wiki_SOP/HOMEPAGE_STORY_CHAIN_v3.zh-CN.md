# GlycoGarden Homepage 故事链与交互美术设计 v3.1

> 文档定位：GlycoGarden 首页的全新叙事、互动、布局与美术实施规范。
>
> 适用范围：`fudan/wiki/.vitepress/components/home/story/HomeStory.vue` 及首页相关视觉资产。
>
> 本文档替代 `HOMEPAGE_STORY_CHAIN.zh-CN.md` 与 `HOMEPAGE_STORY_CHAIN_v2.zh-CN.md` 作为下一轮首页改版依据；旧文件保留作历史记录。
>
> 本版不是在 v2 上继续添加场景，而是收敛为一条更短、更可参与、也更符合项目科学边界的故事。v3.1 进一步吸收往届优秀 iGEM Wiki 的“单线漏斗叙事”与轻量交互经验。

## 一、设计结论

新版首页采用一个核心概念和一条单向因果链：

## Follow one living state

观众不再旁观七张相互独立的项目海报，而是跟随同一个候选状态 `GG-042`，看它如何从难以解释的糖链变化，经过共同底盘、程序组合、状态保留、物理寻址和模型解释，最终成为 living glycan library 中可继续研究的一员。

这条线把项目真正的三段逻辑完整串起来：

```text
Build a comparable living context
  → Diversify defined biosynthetic choices
  → Connect a selected phenotype to a recoverable program
```

叙事不以“我们做了哪些模块”为起点，而按优秀 Wiki 常见的认知顺序推进：

```text
一个可感知的科学矛盾
  → 现有方式的具体缺口
  → 一个转折问题
  → Meet GlycoGarden
  → Build / Diversify / Connect 如何逐步回应缺口
  → 证据边界与深入入口
```

首页不再把 Hardware 和 Model 描述成已经闭环运行的成熟系统。二者在首页中的准确角色是：

- **Model**：解释和预测不同设计变量可能形成的糖链分布，帮助选择值得比较的程序。
- **Hardware**：把文库成员隔离、定位到已知孔位并支持后续恢复；目前是控制链路与结构方案已有进展，完整实体闭环仍待验证。

### 观众离开首页时必须记住的四件事

1. 糖链是重要但没有直接模板的生命信息层。
2. 现有方法很难同时获得活体环境、可扩展多样性和可追溯性。
3. GlycoGarden 用 `Build → Diversify → Connect` 把共同底盘、可控组合和可恢复状态连接起来。
4. 项目的价值不是“做出一朵最终的花”，而是建立一个能持续探索设计—糖型关系的 living library。

### 一句话主线

> GlycoGarden turns a hard-to-read biosynthetic process into a living library whose programs can be built, explored, and found again.

### 情绪曲线

```text
发现：细胞表面还有一层未被读懂的森林
  ↓
矛盾：糖链重要，却没有可直接照抄的模板
  ↓
缺口：活体环境、规模化探索和可追溯性难以同时获得
  ↓
转折：如果共享一个活体底盘，还能保留并找回不同程序呢？
  ↓
揭晓：Meet GlycoGarden
  ↓
理解：Build、Diversify、Connect 各自解决一个必要问题
  ↓
可信：看见“已完成 / 已实现 / 待验证”的边界
  ↓
开放：一个状态汇入 living library，更多问题由此可以被提出
```

## 二、最有新意的互动：状态护照

### 2.1 核心交互物

在“Meet GlycoGarden”揭晓之后，首页右侧持续保留一张 **State passport / 状态护照**。它不是额外的功能面板，而是整页唯一的连续证据载体。问题段只保留显微镜观察窗，不提前用工程字段打断情绪铺垫。

护照在滚动中依次获得信息：

| 阶段 | 护照显示 | 必须避免的误导 |
| --- | --- | --- |
| 揭晓 | `State: unresolved` | 不预设这是某个已知纯糖型 |
| Build | `Shared chassis context` | 不暗示 `ΔOCH1` 单独完成全部人源化 |
| Diversify | `Program choices retained` | 不把理论组合数写成已获得文库规模 |
| Connect · Model | `Predicted glycan distribution` | 不把 DNA 状态画成唯一确定的糖链产物 |
| Connect · Hardware | `Proposed address: B06` | 不暗示完整物理设备已完成闭环验证 |
| Atlas | `Recoverable candidate GG-042` | 不把候选状态写成已证实应用成果 |

护照始终把两个概念分开：

- **Program state**：启动子、定位序列、酶模块等可记录的设计变量。
- **Glycan profile**：模型预测或实验测得的结构分布，而非一朵单一、确定的“糖链花”。

这张护照是 v3 的记忆点。它让“traceable”不再只是一句文案，而成为观众一路看见的页面行为。

### 2.2 互动原则

- 所有核心内容只滚动即可完整理解，互动不能成为阅读门槛。
- hover 只做补充；移动端 tap、键盘 focus 必须获得同等信息。
- 全页只有一个主要交互区；不设置游戏分数、任务清单或通关阻塞。
- 用户操作后，状态护照只更新与当前科学逻辑一致的字段。
- 自动演示只执行一轮；用户开始操作后立即停止自动演示。
- 所有概念性输出标注 `Illustrative` 或 `Conceptual preview`，不得伪装成实验数据。

## 三、五幕单线故事链

新版从“序章 + 四幕 + 终章”再次收敛为五幕。`Build / Diversify / Connect` 不再各占一个超长场景，而是在同一个 sticky 工作台中连续推进。页面像一条不断收紧的论证，而不是项目模块目录。

### 第一幕 · Focus on the hidden layer

**要回答的问题：糖链是什么，为什么观众现在就值得停下来。**

#### 页面文案

> # GlycoGarden
>
> Every living cell carries a layer of information we are only beginning to read.
>
> **Focus on the glycan forest.**

#### 画面

- 左侧约 35% 是低纹理文字安全区。
- 右侧是一枚显微镜观察窗，内部不是普通花园，而是酵母细胞表面逐渐显现的几何糖链花簇。
- 发光蝴蝶是唯一引导角色；它先作为失焦光点出现，调焦后才显出轮廓。
- `GlycoGarden`、团队名和正文全部由 HTML 渲染，不烘焙进图片。

#### 轻量互动

点击 / tap 一次观察窗，或继续滚动，即完成三帧调焦：

```text
blurred cells → visible glycan branches → SNFG-inspired blooms
```

不使用拖拽圆环。若用户不操作，1.2 秒后自动完成一次调焦；用户操作后停止自动推进。`prefers-reduced-motion` 直接显示清晰关键帧。

#### 转场

显微镜圆环不做 v2 的大倍率全屏 zoom。它在滚动时缩小并停靠到右侧工作台顶部，成为之后每一幕都存在的“specimen lens”。首屏因此更快、更轻，也不会让访客在三屏滚动后才看到项目内容。

---

### 第二幕 · Important, but not templated

**要回答的问题：糖链为什么难以像 DNA 或蛋白质一样直接工程化。**

#### 页面文案

> ## Glycans matter. But no template spells out the final structure.
>
> Their outcomes emerge from enzyme availability, location, substrates, and cellular context.

#### 画面与互动

观察窗依次切换两张状态：

- 左侧：`DNA → RNA → protein`，显示一条明确的模板链。
- 右侧：底物经过 Golgi 区室，多条反应路径竞争并形成分布。

使用一个原生 `button` 切换 `Direct template / Biosynthetic process`，滚动时也自动展示两态。不使用拖拽比较线。右侧始终显示多个可能产物，避免“一套 DNA 配置必然对应一个纯糖型”的错误暗示。

#### 这一幕不做什么

- 不在首页展开 folding、traffic、recognition、signaling 四张功能卡。
- 不罗列疾病和产业应用。
- 不把“random enzyme collision”表现成完全随机、毫无可控性的混乱；应强调 outcome depends on enzyme availability, localization, substrates and cellular context。

#### 缺口与转折

不展开疾病清单和行业数字，只用一组清楚的 trade-off：

```text
Precise, but removed from a living context
Living, but difficult to diversify and revisit at scale
```

两条路径汇聚成整页唯一的转折问题：

> What if many living glycosylation programs could be explored from one shared chassis — and selected states found again?

下一拍只出现一句：

> ## Meet GlycoGarden.

此时状态护照第一次进入画面，蝴蝶沿黄铜色路径飞入共享工作台。

---

### 第三幕 · Build → Diversify → Connect

**要回答的问题：GlycoGarden 如何用三个相连步骤回应刚才的缺口。**

这一幕是全页唯一的主要互动区。左侧为三个短步骤，右侧为同一个 sticky 工作台和状态护照。滚动会自动推进；顶部的三个原生分段按钮允许直接跳转。

#### Step 1 · Build a comparable living context

##### 页面文案

> ## Build a common starting ground.
>
> We redirect dominant yeast-specific processing and establish a shared precursor context for comparing engineered programs.

##### 页面动作

右侧工作台展示一株“过度蔓生”的甘露糖枝条。滚动或点击 `Prepare the chassis` 后：

1. 原生外链延伸被视觉上淡出，而不是被夸张地“一键删除”。
2. 修剪路径出现。
3. 共同前体被放进一只带刻度的植物培养皿。

状态护照更新：

```text
Context: shared yeast chassis
Scope: early N-glycan processing
Status: engineering target, evidence linked on Design / Results
```

##### 科学边界

- 首页只说共同底盘和早期处理路径，不在主叙事中罗列所有基因与构建。
- 不声称 `OCH1` 敲除等于获得完整人源糖链。
- 未完成验证的扩展酶和表面展示方案不进入首页主画面。

##### 转场

培养皿在下一幕展开为一个组合式“种植盘”；同一共同前体保持在中心，强调所有候选从共享背景出发。

---

#### Step 2 · Diversify defined choices

**要回答的问题：项目怎样从一次构建一个状态，转向并行探索多个程序。**

##### 页面文案

> ## Explore combinations, not mutations without boundaries.
>
> Defined choices in enzyme abundance and Golgi localization can be recombined into retained biosynthetic programs.

##### 页面动作

不在主故事中放置完整 Program composer。工作台用一次预设的三步 reveal 表达：

1. `Enzyme abundance` 卡片加入程序；
2. `Golgi context` 卡片与其组合；
3. 输出变成**一组糖链分布轮廓**，而不是单朵对应花。

状态护照记录示例状态并编号为 `GG-042`。希望继续探索变量的用户，可在本幕底部点击 `Explore a program` 打开一个可选 mini module，或进入 Design / Model 页面；它不能阻塞主叙事。

输出旁必须显示：

> Conceptual preview — final distributions require characterization.

状态护照更新：

```text
State ID: GG-042
Program choices: retained
Expression context: selected
Golgi context: selected
Glycan profile: not yet measured
```

##### 转场

程序卡片折叠成护照上的一条机器可读“状态带”，蝴蝶将其带向两条互补路径：`Interpret` 和 `Recover`。

---

#### Step 3 · Connect the phenotype to a program

**要回答的问题：多样性怎样变成可以解释和找回的信息。**

工作台向下展开为两个连续 lens，而不是桌面 Tab。明确说明 Model 与 Hardware 是互补支持，而不是已经打通的成熟闭环。

##### Lens A · Interpret with the model

> ### Interpret possible outcomes.
>
> A mechanistic model connects enzyme abundance and compartment context to predicted glycan distributions.

画面用四个简化 Golgi 区室和反应网络显示 forward simulation。模型结果使用分布条或小型网络，不使用“98% validated”式虚构仪表盘。

状态护照更新：

```text
Model output: predicted distribution
Use: prioritize and interpret comparisons
Boundary: quantitative mapping requires characterization
```

##### Lens B · Recover with the hardware

> ### Keep a candidate physically accessible.
>
> Droplet isolation and well addressing are designed to connect one founder cell with one recoverable culture position.

画面只演示：

```text
candidate cell → droplet → detection event → proposed well B06
```

页面显著保留状态线：

> Control logic implemented · physical end-to-end integration pending

不得把“识别糖链结构”画成硬件职责；硬件识别与保持的是候选细胞/液滴及其位置关系。

##### 转场

模型的分布轮廓和孔板的地址线在护照上并列落位。护照翻面时出现一句：

> A useful library member needs both a story and a place.

---

### 第四幕 · A living library, not a final flower

**要回答的问题：项目最终为未来研究打开什么。**

#### 页面文案

> ## From one traceable state to a living glycan library.
>
> GlycoGarden is designed to make biosynthetic choices easier to compare, interpret, and revisit in a living context.

#### 画面

- 镜头第一次拉远：`GG-042` 落入由许多护照卡片组成的花园矩阵。
- 每个格子显示 program state 与 predicted/measured profile 的不同状态，不把整齐矩阵画成已经全部完成的实验结果。
- 宣传片的彩色玻璃门作为出口意象出现；门外不是虚构产品，而是 Wiki 的真实内容页。

### 第五幕 · Evidence before promise

优秀 Wiki 的首页最终要把访客送向证据，而不是在情绪高潮后只留下口号。本幕不再增加新隐喻，只做两件事：

1. 用紧凑状态条列出 `Implemented / Characterized / In progress / Proposed`，每项直接链接对应证据页。
2. 让访客按自己的问题进入 Wiki，而不是按团队组织架构找页面。

#### 首页出口

只保留五个高价值入口：

| 入口 | 目的页 | 用户问题 |
| --- | --- | --- |
| Why glycans? | Description | 这个问题为什么重要？ |
| Build and diversify | Design | 生物设计具体怎样工作？ |
| Interpret programs | Model | 模型怎样建立预测？ |
| Recover candidates | Hardware | 状态怎样被隔离和找回？ |
| What we have learned | Results / Engineering | 哪些完成了，哪些仍待验证？ |

最后一行：

> The garden is still growing. Explore the evidence, decisions, and people behind it.

应用方向若保留，必须放在出口之后，统一标记为 `Potential research directions`，数量不超过三项，并以最终项目证据为准。完整 promotion video 放在证据出口之后作为可选观看内容，使用 poster + 点击播放，不进入首屏加载链。

## 四、桌面端布局设计

### 4.1 总体结构

```text
┌──────────────────────────────────────────────────────────────┐
│ navigation                                                   │
├───────────────────────┬──────────────────────────────────────┤
│ narrative copy        │ sticky specimen workbench            │
│                       │                                      │
│ current chapter       │ microscope / program / model / well  │
│ one title             │                                      │
│ one short explanation │ state passport                       │
│ one optional action   │                                      │
├───────────────────────┴──────────────────────────────────────┤
│ final living-library panorama + five exits                   │
└──────────────────────────────────────────────────────────────┘
```

- 首屏使用约 `35 / 65` 的文字—视觉比例。
- 第一幕之后采用约 `40 / 60` 的滚动叙事—sticky 工作台比例。
- 页面主体沿用现有最大内容宽度，不另造一套宽度系统。
- 每一幕文字栏只出现一个标题、一个解释段和至多一个状态提示。
- 右侧工作台是同一空间持续变化，不为每幕更换整张背景。

### 4.2 工作台层级

从后到前只有四层：

1. `paper field`：低对比纸张底色，承接现有 Wiki。
2. `botanical grid`：极淡的植物学网格与黄铜路径。
3. `specimen stage`：显微镜、Golgi、培养皿、液滴孔板等当前主体。
4. `state passport`：固定在视觉区下缘或右下角，永远不盖住关键图形。

蝴蝶位于第 3 与第 4 层之间，只在转场和关键更新时移动；正文阅读阶段停靠，不持续绕场飞行。

### 4.3 导航和进度

- 不显示 `01 / 07` 章号；改为三段进度：`Build · Diversify · Connect`。
- 序章和终章不占进度节点。
- 当前节点使用黄铜实线，已完成节点使用浅色实线，未到达节点使用细虚线。
- 点击节点只做页内跳转，不重置用户已经选择的概念状态。

## 五、移动端布局设计

- 取消 sticky 双栏，改为“文案 → 当前视觉 → 护照更新”的自然纵向流。
- 状态护照缩为可展开的横向条，默认只显示 `GG-042`、当前阶段和状态；点击后展开完整字段。
- 观察窗点击切换三帧，不出现调焦拖拽控件。
- `Build / Diversify / Connect` 纵向依次展示，顶部三段导航只作为锚点，不把内容藏进 Tab。
- 可选的 Program explorer 使用原生 select / radio 控件，且放在主故事之后。
- `Interpret / Recover` 两条路径纵向依次展示，不做隐藏 Tab。
- 蝴蝶只在幕间短距离移动，避免遮住窄屏文字。
- 所有文字继续使用项目现有三档字号 token，不添加移动端专用字号。

## 六、美术方向：Botanical observatory

### 6.1 视觉命题

> A scientific specimen cabinet growing into a living conservatory.

![GlycoGarden Homepage v3 主视觉概念图](./assets/homepage-v3-hero-concept.png)

> 上图是由项目宣传片关键帧与既有视觉规范提炼出的 moodboard：左侧显微层、中央温室实验台、右侧 living atlas，以及贯穿其间的发光蝴蝶。它用于确定色温、空间层次和文字安全区，不作为最终科学插图直接上线。

新版不直接复制宣传片的写实 AI 场景，也不回到 v2 的“每幕一张拱形截图”。网页采用三种材质的受控混合：

- **纸张与植物标本**：承接 Wiki 现有水彩、笔记本和科学记录感。
- **扁平 SNFG 几何**：承接视觉设计 PDF 中最终选择的清晰、专业表达。
- **局部玻璃**：只用于显微镜、模型和液滴，呼应宣传片，不让整套 UI 变成泛滥的玻璃拟态。

### 6.2 色彩角色

继续使用 `tokens.css` 中的 GlycoGarden palette，不新增平行色板：

| 角色 | Token | 用法 |
| --- | --- | --- |
| 页面底 | `--garden-paper` | 主背景和文字安全区 |
| 正文 | `--garden-ink` | 标题、正文、图形主轮廓 |
| 结构线 | `--garden-stone` | 网格、未激活路径、分隔 |
| 路径与身份 | `--garden-brass` / `--garden-gold` | 蝴蝶路径、护照更新、关键确认 |
| 生物环境 | `--garden-sage` | 底盘、细胞、真实培养区 |
| 计算解释 | `--garden-lilac` / `--garden-blue` | 模型、预测分布、虚拟层 |
| 选择与差异 | `--garden-rose` | 被选程序、需要注意的变化 |

SNFG 图形继续遵守科学标准色与形，不把同一颜色随意改作无关装饰含义。

### 6.3 字体与文案密度

- 页面只使用 `--garden-text-h1`、`--garden-text-heading`、`--garden-text-body`。
- 标题使用 `--garden-display`，正文、控件、护照和提示使用 `--garden-body`。
- 不使用 uppercase 强制转换。
- 每一幕英文正文控制在 22–34 词；科学边界提示可以另占一行，但仍使用 body token。
- 不在画面中使用装饰性大数字、伪数据仪表盘和无意义百分比。

### 6.4 图像资产策略

最终首页最多使用三张主要位图：

1. 首屏显微镜中的细胞/糖链素材。
2. GlycoGarden 温室或笔记本的中段定妆图。
3. 彩色玻璃门或花园全景的终章素材。

其余科学流程、糖链分布、Golgi、程序卡片、液滴和孔板使用项目内 SVG/CSS 组件表达。这样既保留宣传片的情绪，又避免六张不同画风的截图造成割裂。

生成的 `homepage-v3-hero-concept.png` 只作为 moodboard 和构图参考，不直接承担科学事实，也不在未审查时直接上线。

## 七、宣传片与项目视觉资料的具体落点

| 资料 | 保留的母题 | v3 使用方式 |
| --- | --- | --- |
| `reference-5` | 灰白细胞中唯一发光蝴蝶 | 序章失焦状态与视觉焦点 |
| `reference-20` | SNFG 几何长成花 | 显微镜清晰帧；必须去掉图片中的旧文字图例，网页单独渲染说明 |
| `reference-55` | GlycoGarden 温室入口 | Build → Diversify 的空间转场或中段定妆图 |
| `reference-75 / 90` | 手绘实验笔记本 | 状态护照、程序记录和纸张材质 |
| `reference-96 / 104` | 温室中的玻璃计算界面 | Model 的局部材质；不沿用虚构数据仪表盘 |
| `reference-110 / 115` | 彩色玻璃门与紫色花园 | 终章 Wiki 出口，不再作为独立“应用成果”背景 |
| 《项目视觉设计》PDF | SNFG、糖链森林、花簇、扁平几何、既有色盘、蝴蝶引导 | 作为视觉规范的最高优先级 |

### 明确不采用的内容

- 不复刻宣传片中的成片字幕。
- 不把宣传片的所有场景都搬入首页。
- 不使用带有错误科学文字或生成式乱码的画面原样上线。
- 不将 AI 写实画面当作实验结果或真实装置照片。
- 不用园丁角色与蝴蝶争夺叙事中心。

## 八、动效与转场规则

### 8.1 连续变形链

```text
microscope lens
  → specimen dish
  → modular program tray
  → two-path interpret / recover desk
  → living-library map
```

所有转场都发生在同一工作台内。上一幕的中心物必须成为下一幕的结构基础，禁止整屏闪白或突然换背景。

### 8.2 动效节奏

- 进入幕：标题先出现，正文后出现，互动主体最后出现。
- 护照更新：一次轻微翻页或压印，不使用弹跳徽章。
- 蝴蝶：只负责引导到下一个发生变化的位置。
- 程序变化：使用路径重排和分布条过渡，不能只做透明度淡入淡出。
- 初始页面不播放无限循环动画。
- 所有动画尊重 `prefers-reduced-motion`；降级后仍能看见最终状态和完整文案。

## 九、与当前首页的主要差异

| 当前实现 / v2 | v3 方案 | 原因 |
| --- | --- | --- |
| 开场 300vh 大倍率 zoom | 一屏内完成调焦，镜片缩为持续工作台 | 更快进入项目，不把滚动距离消耗在装饰动画上 |
| 七个场景、每幕独立插图 | 四个核心问题共享一个工作台 | 减少割裂，突出项目逻辑 |
| folding / transport / recognition / signaling 四卡 | 一次 template vs process 比较 | 首页先解释真正工程难题，功能科普移入 Description |
| 多张宣传片截图进入拱形画框 | 最多三张关键位图，其余为代码原生图形 | 控制画风、加载和信息密度 |
| Hardware 与 Model 像已形成学习闭环 | 两条互补支持路径，清楚展示状态边界 | 与现有 Design、Hardware、Model 页面保持一致 |
| 章节号 `01 / 07` | `Build · Diversify · Connect` | 让导航直接对应项目架构 |
| 多个局部互动各自独立 | 一个 `GG-042` 状态贯穿整页 | 形成独特记忆点和真正连续的互动故事 |
| 拖拽调焦、比较线、composer、路径 Tab 并列 | 点击调焦 + 一个三步工作台；其余滚动即读 | 降低学习成本，让交互服务于论证而非展示技术 |
| 首页先展示工程字段 | 先完成 Problem → Question → Reveal，再出现状态护照 | 保留悬念，避免访客尚未理解问题就看到术语面板 |

## 十、组件与代码改造建议

### 建议拆分

```text
HomeStory.vue
├─ HomeFocusHero.vue
├─ StoryStage.vue
│  ├─ StoryStep.vue
│  └─ StatePassport.vue
├─ ProjectLinks.vue
└─ YeastButterfly.vue
```

`StoryStage` 负责 sticky 外壳和当前步骤 class，`StoryStep` 用数据驱动重复内容。不要为每个画面各造一套状态组件。可选 Program explorer 若实施，作为异步加载的独立模块放在主故事之后。

### 状态模型

首页只需要一个小型本地状态对象：

```ts
type HomepageState = {
  chapter: 'focus' | 'problem' | 'build' | 'diversify' | 'connect' | 'atlas'
  focused: boolean
  userInteracted: boolean
}
```

- 不把首页做成真实模拟器。
- 不把概念状态写入远端。
- 不依赖 WebGL、Canvas 粒子或自动播放视频。
- 只建立一个 `IntersectionObserver` 更新当前步骤 class；不在 `scroll` 事件中逐帧计算布局。
- 不采用长序列帧 canvas、全屏 loading、5 秒以上延迟 reveal 或桌面专属体验。
- 优先复用现有 `YeastButterfly.vue`、garden tokens 和可访问控件。
- 旧的未引用 story manifest / acts 系统应在改版时同步删除或合并，避免两套叙事继续漂移。

## 十一、可访问性与性能预算

### 可访问性

- 所有控件使用原生 `button`、`input`、`select` 或语义等价组件。
- 状态护照更新区域使用 `aria-live="polite"`，但不播报动画帧。
- 问题对比使用原生按钮；焦点状态清晰，键盘与触屏行为一致。
- 颜色之外必须再使用文字、形状或线型表达状态。
- 位图有说明其叙事作用的 alt；纯装饰蝴蝶与环境纹理 `aria-hidden="true"`。
- 200% 文本缩放、320px 窄屏和触屏均不得遮挡或产生横向滚动。
- 科学补充说明和 SNFG 图例优先使用原生 `details / summary`，避免另引入弹窗库。

### 性能

- 首屏关键资源目标不超过 500 KB。
- 首页全部视觉资源目标不超过 1.6 MB。
- 首页增量 JavaScript gzip 目标不超过 60 KB。
- 首屏 `0 Canvas / 0 WebGL / 0 autoplay video`。
- 位图提供 720 / 1440 / 2560 响应式版本；移动端默认不下载最大图。
- 不自动加载或播放完整 promotion video，只使用优化后的静帧并链接到视频页。
- sticky 工作台只使用 transform / opacity / clip-path 等可控动画；步骤变化由 IntersectionObserver 切换 class。

## 十二、验收标准

### 叙事验收

- [ ] 首屏 5 秒内能读出项目名、领域和核心隐喻。
- [ ] 不操作任何互动也能读完 `Problem → Build → Diversify → Connect → Living library`。
- [ ] 访客能说明状态护照为什么重要。
- [ ] Model 与 Hardware 的职责和成熟度不会被误解。
- [ ] 首页没有把潜在应用写成已完成成果。

### 视觉验收

- [ ] 全页看起来属于同一个 botanical observatory，而不是多张风格不同的宣传片截图。
- [ ] 每屏只有一个视觉中心。
- [ ] 文字从不压在复杂图像上。
- [ ] SNFG 形状与颜色不被装饰性改写。
- [ ] 蝴蝶是唯一角色，并且不遮挡正文。

### 互动验收

- [ ] 调焦按钮、问题对比按钮和三步导航均可用键盘操作。
- [ ] 用户操作后自动演示停止。
- [ ] 护照字段与当前场景一致，不出现科学上过度确定的表述。
- [ ] reduced-motion 模式保留所有关键信息。
- [ ] 桌面、平板和移动端均无水平溢出。
- [ ] 关闭 JavaScript 后，标题、五幕正文、证据状态和出口链接仍可阅读。

## 十三、实施优先级

### P0 · 必须先完成

1. 将首页文案和场景收敛到本文件的五幕结构。
2. 建立共享 sticky 工作台与状态护照。
3. 完成静态关键帧和移动端纵向结构。
4. 校准 Model / Hardware / 实验成果的状态边界。

### P1 · 第一轮互动

1. 可访问的观察窗三帧切换。
2. template vs process 两态按钮。
3. Build / Diversify / Connect 的滚动推进和分段锚点。
4. Model / Hardware 两个连续 lens 的护照更新。

### P2 · 美术与动效

1. 统一纸张、扁平几何与局部玻璃材质。
2. 制作三张最终位图及其响应式版本。
3. 完成蝴蝶短路径和工作台连续转场。
4. 做性能、移动端和 reduced-motion 收尾。

## 十四、设计资产

- 主视觉概念图：`wiki_SOP/assets/homepage-v3-hero-concept.png`
- 宣传片参考帧：`art/promotion video/reference-*.jpg`
- 宣传片字幕：`art/promotion video/GlycoGarden_Promotional_Video(1).vtt`
- 项目视觉规范：`art/糖链花/项目视觉设计.pdf`
- 当前首页实现：`fudan/wiki/.vitepress/components/home/story/HomeStory.vue`
- 视觉 tokens：`fudan/wiki/.vitepress/theme/garden/tokens.css`

> 概念图用于确定情绪、空间层次和文字安全区；正式实现仍以项目已有科学素材、SNFG 规范、可访问性和页面性能为准。

## 十五、往届优秀 Wiki 反向拆解

### 15.1 借鉴对象与可迁移方法

| Wiki | 首页最有效的叙事方法 | GlycoGarden 的迁移方式 |
| --- | --- | --- |
| [BASIS-China 2023](https://2023.igem.wiki/basis-china/) | 从一个可理解的问题进入，用反问完成 synthetic biology 转折，再快速揭示方案 | 把四张糖链功能卡压成一个“重要但无直接模板”的矛盾，以唯一转折问题引出 GlycoGarden |
| [INSA_Lyon1 2022](https://2022.igem.wiki/insa-lyon1/) | mascot、短漫画和 promotion video 承担情绪，正文极短 | 蝴蝶只作为目光引导；宣传片母题转化为网页定帧，不把整片塞进首屏 |
| [Lambert_GA 2022](https://2022.igem.wiki/lambert-ga/) | global / local stakes 后立即指出现有方案限制，再用一句话交付方案 | Problem 段只保留一个 trade-off，不堆叠应用、疾病和数字 |
| [Freiburg 2024](https://2024.igem.wiki/freiburg/) | 每一屏只推进一个因果节点，插图与一句 caption 同步前进 | 一个 sticky 工作台连续变形；每个步骤只保留一个标题、一段解释、一个视觉动作 |
| [McGill 2025](https://2025.igem.wiki/mcgill/) | 从自然系统的核心张力过渡到 “Imagine a new tool”，再展示特征与应用 | 使用 `What if…? → Meet GlycoGarden`，让方案揭晓成为全页明确的情绪转折 |
| [IZJU-China 2025](https://2025.igem.wiki/izju-china/) | 问题逐层收窄到单一对象，再把解决方案拆成可理解的功能部分 | 将技术主线压成 `Build / Diversify / Connect` 三段，不按 wet lab / dry lab / hardware 团队分区 |
| [WageningenUR 2023](https://2023.igem.wiki/wageningenur/) | 围绕一个自然意象和一句转折语贯穿整页，视觉变化服务同一因果链 | 保留“花园 / 状态护照 / 蝴蝶”三个母题，不继续增加新角色和新世界观 |

上述页面用于分析信息顺序、节奏和交互负担，不复制其插图、代码、布局或文案。最终判断仍以 iGEM 官方 Best Wiki 标准为准：清楚传达目标、用证据记录工作、设计帮助访客寻找并理解信息，并正确引用来源。参见 [iGEM Special Prizes — Best Wiki](https://competition.igem.org/judging/special-prizes)。

### 15.2 本地归档实现带来的技术判断

- `wageningenur_2023_wiki` 的 sticky 图像切换证明“同一舞台逐步换态”有效，但旧实现包含大量硬编码和较长 reveal；本方案只保留 2–3 个关键状态，并用一次 IntersectionObserver 管理。
- `msp-maastricht_2025_wiki` 的 999 帧 scroll canvas、预加载屏和超长滚动高度具有强烈演示感，但不适合本项目的轻量目标；本方案明确排除序列帧 canvas 和重型 loading。
- 交互是否保留的判断标准不是“酷不酷”，而是它能否让用户更准确地理解 `no direct template`、`retained program state` 或 `recoverable candidate`。无法增加理解的交互一律变成静态转场或深入页入口。

### 15.3 v3.1 最终删减清单

| 从 v3.0 删除或降级 | 保留方式 |
| --- | --- |
| 可拖拽调焦环 | 点击 / tap / 自动三帧调焦 |
| 可拖拽 template 比较线 | 一个原生两态按钮 |
| 主故事中的完整 Program composer | 三步预设 reveal；完整探索器后置并可异步加载 |
| Interpret / Recover 隐藏 Tab | 两个连续 lens，移动端自然纵排 |
| 六幕等权重结构 | `Problem → Question → Reveal → Three-step solution → Evidence` 五幕漏斗 |
| 首屏工程字段 | 方案揭晓后再出现状态护照 |
