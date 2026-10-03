# Fudan iGEM 2026 Wiki 内容页写作规范

> 适用对象：所有负责撰写 Wiki 内容页的队员  
> 技术框架：VitePress + Vue.js，正文使用 Markdown  
> 核心目标：让评委能够快速找到“为什么做、做了什么、证据是什么、学到了什么”。

## 1. 统一原则

所有内容页都应形成一条可以独立阅读的证据链：

**Context / Question → Approach → Evidence → Interpretation → Limitation → Next step**

**背景或问题 → 我们的方法 → 数据或事实 → 数据说明什么 → 有什么限制 → 下一步是什么**

统一的是信息结构和格式，不是把所有页面强行写成相同章节。Description、Engineering、Experiments、Results、Model 和 Integrated HP 各自有不同任务，具体结构见第 5 节。

### 评委优先原则

- 每页开头 150–250 词内说明本页目的和最重要结论。
- 重要结论先写，再给过程和细节；不要让读者读到最后才知道结果。
- 每个主要主张都要能追溯到数据、图片、代码、文献、访谈或活动记录。
- 成功和失败都可以写，但必须说明从中学到了什么、如何影响下一步。
- 不用花园、档案、标本等隐喻代替科学信息。
- 不重复其他页面的大段内容，使用站内链接连接 Design、Experiments、Results、Engineering 等页面。

## 2. 文件和 Frontmatter

每个页面开头必须使用以下 Frontmatter。复制后替换内容，不要删除 `layout`。

```yaml
---
layout: igem
title: Description
subtitle: Why GlycoGarden is needed and how our solution works
description: This page explains the problem, our proposed solution, and the evidence guiding our project design.
authors:
  - name: Full Name
    url: /team/#member-id
  - name: Full Name
    url: /team/#member-id
heroImage: https://static.igem.wiki/teams/6293/wiki/description/hero.webp
---
```

字段要求：

| 字段 | 是否必需 | 写法 |
| --- | --- | --- |
| `layout` | 必需 | 固定为 `igem` |
| `title` | 必需 | 必须与导航栏中的英文页面名完全一致 |
| `subtitle` | 必需 | 一句话说明本页主题，建议不超过 12 个英文单词 |
| `description` | 建议 | 1 句完整英文摘要，用于页面说明和搜索理解 |
| `authors` | 必需 | 填实际撰稿人，最多展示 3 位；多人协作可填主要负责人 |
| `heroImage` | 必需，大家这里先空着 | 使用站内资源路径；未完成时可暂时删除，不要填失效地址 |

注意：页面头图组件会根据 `title` 自动生成唯一的 H1，因此正文中**不要再写 `# Description` 或其他一级标题**。正文从 `##` 开始。

## 3. 所有页面共用的基本骨架

以下是逻辑骨架，具体建议参考往届的写法。

```markdown

## Overview

用 1–2 段回答：本页解决什么问题、我们做了什么、最重要的结果是什么。

> **Key takeaway:** 用一句话写出评委离开本页时必须记住的结论。

## Background / Goal

说明背景、目标、评价标准和本页与项目主线的关系。必要处引用文献。

## What We Did

按逻辑阶段写行动、设计或方法。复杂流程优先使用流程图。

## Evidence and Findings

展示数据、图片、表格、访谈记录或可运行成果，并立即解释其意义。

## What We Learned

说明结果是否支持预期、出现了什么问题、对后续设计产生了什么改变。

## Limitations and Next Steps

明确当前证据边界，不夸大结论；列出具体而可执行的下一步。

## Conclusion

用一小段总结本页对 GlycoGarden 的贡献，并链接到最相关的下一页。

## References

[^1]: Author, A. A., Author, B. B., & Author, C. C. (Year). Article title. *Journal Name*, *Volume*(Issue), pages or article number. [DOI: 10.xxxx/xxxxx](https://doi.org/10.xxxx/xxxxx)
```

### 标题层级

- H1：由网站根据 Frontmatter 自动生成，队员不要写。
- `##`：本页主要章节，会显示在左侧目录。
- `###`：章节下的子问题或阶段，也会显示在左侧目录。
- `####`：只用于更细的步骤，不进入左侧目录。
- 原则上不要超过四级标题，不得从 `##` 直接跳到 `####`。
- 标题写出信息，不使用 `Part 1`、`More`、`Something interesting` 等空泛名称。

### 段落长度

- 一段集中表达一个观点，英文正文通常控制在 60–120 词。
- 连续超过 3 段纯文字时，应考虑加入图、表、流程图、小结或更明确的小标题。
- 不用大量加粗代替结构；每段最多强调 1–2 个真正关键的词组。

## 4. 图、表、数据与引用规范

### 图片

推荐写法：

```html
<figure id="fig-description-1">
  <img
    src="https://static.igem.wiki/teams/6293/wiki/description/system-overview.webp"
    alt="Diagram showing the three modules of GlycoGarden and the information flow between them"
    loading="lazy"
  >
  <figcaption>
    Figure 1. Overview of the GlycoGarden system. Illustration by Fudan iGEM 2026.
  </figcaption>
</figure>
```

要求：

- 文件名使用小写英文和连字符，如 `growth-curve-control.webp`。
- 每张图必须有能独立理解的图注，不得只写 `Figure 1`。
- `alt` 描述图片传达的信息，不写 `image`、`picture`。
- 自制图注明 `Illustration by Fudan iGEM 2026`；外部图写清来源和许可。
- 数据图必须标明横纵轴、单位、样本量、误差线含义和统计方法。
- 凝胶图、显微图等需说明泳道、比例尺、对照和处理条件。
- 正文必须引用图片，例如 `As shown in Figure 1, ...`，不能只放图不分析。
- 普通照片或数据图建议使用 WebP，比较小；需要透明背景时使用 PNG；示意图优先 SVG。

### 表格

```markdown
| Group | Treatment | Biological replicates (n) | Purpose |
| --- | --- | ---: | --- |
| Control | ... | 3 | ... |
| Test | ... | 3 | ... |
```

- 表格上方或下方要说明它回答什么问题。
- 所有数值必须包含单位。
- 不把特别宽、无法在手机阅读的表格直接粘进正文；必要时拆分或提供下载文件。

### 引用

正文使用脚注：

```markdown
Glycosylation can alter protein stability and trafficking.[^1]

[^1]: Author, A. A., Author, B. B., & Author, C. C. (Year). Article title. *Journal Name*, *Volume*(Issue), pages or article number. [DOI: 10.xxxx/xxxxx](https://doi.org/10.xxxx/xxxxx)
```

- 全站采用基于 APA 7 的固定团队格式：作者、年份、文章标题、期刊、卷（期）、页码或文章编号、DOI。
- 参考文献表列出作者，不在文献表中用 `et al.` 代替；`et al.` 只用于正文叙述，如 `Shaw et al. (2023)[^1]`。
- 文章标题使用正常字体；期刊名称和卷号使用斜体，期号不使用斜体。
- 科学事实、公共数据、市场数字和他人方法必须引用。
- 优先使用原始论文、官方数据和标准，不引用无法追溯的二手文章。
- DOI 写成 `[DOI: 10.xxxx/xxxxx](https://doi.org/10.xxxx/xxxxx)` 的可点击形式。
- 全页统一使用脚注，不混用手写 `[1]`、`(Author, year)` 和裸网址。
- 不复制论文原文；用自己的语言概括并标注来源。

不同来源统一按以下模板填写：

```markdown
<!-- 期刊论文 -->
[^1]: Author, A. A., Author, B. B., & Author, C. C. (Year). Article title. *Journal Name*, *Volume*(Issue), pages or article number. [DOI: 10.xxxx/xxxxx](https://doi.org/10.xxxx/xxxxx)

<!-- 官方网页 -->
[^2]: Organization Name. (Year, Month Day). *Webpage title*. Website Name. Retrieved Month Day, Year, from https://official.example/page

<!-- 报告 -->
[^3]: Organization Name. (Year). *Report title* (Report number, if available). Publisher. https://official.example/report

<!-- 数据集 -->
[^4]: Author or Organization. (Year). *Dataset title* (Version) [Data set]. Repository. https://doi.org/...
```

### 站内链接

```markdown
The construct design is described on our [Design page](/design/), while the complete protocol is available in [Experiments](/experiments/).
```

- Markdown 站内链接使用页面根路径和尾斜杠，如 `/results/`，不要写 `.html`。
- 最终提交版的图片、照片、图标和字体应上传到 iGEM 官方静态资源系统，并使用上传工具返回的完整 `https://static.igem.wiki/...` 地址。
- `/fudan/...` 只用于仓库内由网站代码管理的本地资源；不要把仍指向电脑或开发目录的图片路径留到最终版本。
- 链接文字要说明目标内容，不使用孤立的 `click here`。

总结
```markdown
<!-- 跳转到另一个页面 -->
[Results](/results/)

<!-- 跳转到另一个页面的具体章节 -->
[Protein Expression Results](/results/#protein-expression)

<!-- 跳转到当前页面的具体章节 -->
[Protein Expression](#protein-expression)

<!-- 外部网站 -->
[iGEM Registry](https://registry.igem.org/)
```

## 5. 各类页面应该怎样写（仅参考）

### A. Project 主线页面

#### Description

推荐结构：

1. `## Overview`
2. `## The Problem`
3. `## Current Approaches and Their Limitations`
4. `## Our Inspiration`
5. `## Our Solution`
6. `### Module 1 / Module 2 / Module 3`
7. `## How the Modules Work Together`
8. `## Project Goals and Success Criteria`
9. `## Broader Vision`
10. `## References`

必须回答：问题有多重要、为什么现有方案不足、我们的方案具体是什么、各模块如何连成一个系统。不要提前堆积全部实验细节。

#### Design

推荐结构：`Overview → Design Requirements → System Architecture → Module Designs → Construct/Workflow Design → Rationale → Expected Performance → Risks and Alternatives → Summary → References`。

每个设计选择都应包含“选择了什么、为什么、依据是什么、准备如何验证”。

#### Engineering

按真正发生的迭代组织，不按流水账组织：

1. `## Overview of Our Engineering Cycles`
2. `## Cycle 1: [具体问题]`
3. `### Design`
4. `### Build`
5. `### Test`
6. `### Learn`
7. `### How This Changed the Next Cycle`
8. 后续 Cycle 重复上述结构
9. `## Overall Lessons and Remaining Challenges`
10. `## References`

失败的 Test 也有价值，但 Learn 必须具体，并展示如何改变下一轮 Design。

#### Proof of Concept

推荐结构：`Claim to Be Demonstrated → Minimum Success Criteria → Evidence by Module → Integrated Demonstration → What Is and Is Not Proven → Limitations → Next Validation Step`。

此页不是 Results 的复制版，而是把最强证据对照最初成功标准。

#### Results

开头先放 3–6 条主要发现。每组结果统一使用：

1. `### Research Question / Aim`
2. `#### Experimental Design and Controls`
3. `#### Result`
4. `#### Interpretation`
5. `#### Limitation / Next Experiment`

页面结尾增加 `## What We Learned`。Results 负责解释数据，完整操作步骤放在 Experiments。

#### Implementation

推荐结构：`Intended Users and Use Case → Deployment Workflow → Stakeholders → Safety and Risk Management → Technical Feasibility → Regulatory/Ethical Considerations → Scalability → Limitations and Roadmap`。

不要把未来设想写成已经完成的成果。

#### Contribution

推荐结构：`Overview → Reusable Biological Parts → Protocols/Measurement Methods → Model/Software/Hardware Resources → Educational/HP Resources → How Future Teams Can Reuse Them → Access and Licensing`。

明确给出文件、代码、Part 页面或下载入口。

### B. Wet Lab 页面

#### Experiments

这是可复现的 protocol 集合，而不是结果故事。每个 protocol 使用相同结构：

1. `### Purpose`
2. `### Materials and Reagents`
3. `### Equipment`
4. `### Procedure`
5. `### Controls`
6. `### Data Collection and Analysis`
7. `### Safety Notes`
8. `### Troubleshooting / Team Modifications`
9. `### Related Results`

写清浓度、体积、温度、时间、转速、重复数和仪器型号。团队修改过的公开 protocol 要明确指出修改内容。

#### Measurement

推荐结构：`Measurement Goal → Principle → Standards and Calibration → Controls → Protocol → Data Processing → Uncertainty and Statistics → Validation → Reusability → References`。

#### Plant

推荐结构：`Role in the Project → Organism/Chassis → Experimental Workflow → Growth Conditions → Transformation/Delivery → Phenotyping and Measurement → Results → Biosafety → Limitations`。

#### Parts / Part Collection / Improved Parts

- Parts：按功能模块列 Part ID、名称、类型、来源、设计、序列变化、验证状态和 Registry 链接。
- Part Collection：解释各 Parts 如何协同，给出集合的复用场景。
- Improved Parts：必须明确原 Part、改动、改动理由、同条件对照、定量结果和可复用价值。

#### Notebook

按日期或周记录 `Goal → Work performed → Key observation/result → Decision/next step → Responsible members`。Notebook 是过程记录，完整 protocol 链接到 Experiments，分析链接到 Results/Engineering。

#### Safety

推荐结构：`Overview → Organisms and Parts → Laboratory Hazards → Project-Specific Risks → Containment and Waste → Training and Governance → Proposed-Use Risks → Risk Mitigation → Remaining Risks`。

#### Hardware

推荐结构：`Problem and Requirements → Design → Components/Bill of Materials → Build Instructions → Control System → Testing → Engineering Iterations → Safety → Files and Reuse → Limitations`。

### C. Dry Lab 页面

#### Model

推荐结构：

1. `## Highlights / Key Predictions`
2. `## Question and Role in the Project`
3. `## Model Overview`
4. `## Assumptions`
5. `## Variables and Parameters`
6. `## Equations / Algorithm`
7. `## Data Sources and Parameter Estimation`
8. `## Verification, Validation and Sensitivity Analysis`
9. `## Results`
10. `## How the Model Changed Wet-Lab Design`
11. `## Limitations`
12. `## Code and Reproduction Instructions`
13. `## References`

公式之后必须解释变量和生物学意义；预测必须区分于实测数据。

#### Software

推荐结构：`Problem Statement → Users and Requirements → Solution Overview → Key Features → Architecture/Data Flow → Installation and Usage → Demonstration → Testing and Validation → Development/DBTL → Accessibility and Privacy → Source Code and License → Limitations/Roadmap`。

必须给出可访问的软件、源代码或演示证据，不能只写功能设想。

### D. Human Practices 页面

#### Integrated HP

不要按“采访了谁”的名单组织整页，而要围绕决策链：

1. `## Overview and Framework`
2. `## Question / Concern 1`
3. `### Why We Asked`
4. `### Who We Engaged and Why`
5. `### What We Learned`
6. `### Reflection and Limitations`
7. `### What We Changed in the Project`
8. 对其他问题重复上述结构
9. `## Integration Map / Decision Timeline`
10. `## Overall Reflection and Next Steps`

必须展示反馈如何实际改变 Design、Safety、Implementation、Education 或 Entrepreneurship。

#### Communication

推荐结构：`Goals and Audiences → Audience Needs → Message and Channel Design → Activities/Materials → Feedback and Evaluation → Changes Made → Reach and Limitations → Reusable Resources`。

#### Education

推荐结构：`Educational Goals → Learning Framework → Audience Analysis → Activity Design → Delivery → Learning Assessment → Feedback and Iteration → Inclusivity → Resources for Reuse → Reflection`。

人数不是教育成效的唯一证据，应提供前后测、问卷、作品、访谈或观察记录。

#### Inclusivity

推荐结构：`Barrier Identified → Community Involvement → Design Response → Accessibility Measures → Evaluation → What Changed → Limitations → Reusable Guidance`。

避免替群体发言；说明相关群体怎样参与需求判断和反馈。

#### Sustainable

推荐结构：`Relevant Sustainability Questions → Baseline/Trade-offs → Environmental Impact → Social Impact → SDG Alignment with Evidence → Actions Taken → Limitations and Future Assessment`。

不要只罗列 SDG 图标，必须说明项目活动与具体目标之间的可验证联系。

#### Entrepreneurship

推荐结构：`Unmet Need → User/Customer Discovery → Value Proposition → Stakeholders → Competing Alternatives → Business/Deployment Model → Technical and Regulatory Roadmap → Cost and Scalability → Risks → Actions and Next Steps`。

#### Collaborations

按合作产出组织：`Partner and Shared Goal → Each Side's Contribution → Process → Concrete Output → Impact on Our Project → Evidence/Link`。只有合影或一次会面不等于有效合作。

### E. Team、Media 与设计过程页面

#### Attributions

使用清晰表格区分：队员本人完成的工作、导师支持、机构支持、外部服务、AI 辅助和赞助。写明具体任务和时间，不使用笼统的 “helped us a lot”。最终内容需与官方 Attribution Form 一致。

#### Team

包括成员姓名、角色、实际贡献和真实个人介绍。照片需获得成员同意，并使用一致的姓名锚点供作者链接使用。

#### Heritage

写清从往届继承的材料、代码、Parts 或经验，今年如何修改，以及今年留给后续团队的内容。

#### Presentation Video / Promotion Video

包括可播放视频、字幕或 transcript、内容摘要、制作人员和必要的无障碍说明。不要让核心项目内容只存在于视频里。

#### Visual Design

推荐结构：`Design Brief → Research and References → Logo → Color and Typography → Illustration System → Mascot → UI/Interaction → Iterations and Rejected Directions → Human and AI Contributions → Applications → Sources`。

重点展示真实草图、修改记录、拍摄过程、成员决策和 AI 的具体辅助边界。

## 6. 语言与科学表述

- 最终 Wiki 使用英文；初稿可中英混合，但提交给 Wiki 负责人前应完成英文稿。
- 使用同一术语表，不随意更换项目模块名、菌株名、基因名和缩写。
- 生物物种学名使用斜体，如 `*Escherichia coli*`；基因、蛋白命名遵循所在领域惯例。
- 第一次出现的缩写应写全称，例如 `Design–Build–Test–Learn (DBTL)`。
- 区分 `demonstrated`、`suggested`、`predicted` 和 `planned`，不要把预测或计划写成已验证事实。
- 避免 `perfect`、`completely safe`、`revolutionary` 等无法证明的绝对表述。
- AI 可用于梳理、翻译和语言校对，但作者必须核查事实、数字、引用和结论；不得提交无法解释的 AI 生成内容。

## 7. 素材目录与命名

每页原始素材在上传前建议按页面整理为：

```text
assets-to-upload/<page-name>/
```

示例：

```text
assets-to-upload/results/
├── hero.webp
├── fig-01-construct-validation.webp
├── fig-02-growth-curve.webp
├── table-01-raw-data.csv
└── supplementary-methods.pdf
```

压缩并确认版权后，通过 iGEM 官方上传工具上传。最终 Markdown 不再引用上述本地整理目录，而使用上传工具返回的地址，例如：

```html
<img src="https://static.igem.wiki/teams/6293/wiki/results/fig-02-growth-curve.webp" alt="...">
```

要求：

- 只使用小写英文字母、数字和连字符。
- 图号按页面内出现顺序编号，不按队员本地文件名编号。
- 保存可编辑源文件；上传到官方图床的是用于网页展示的压缩版本。
- 原始数据不要只保存在截图中；应同时保存 CSV/XLSX 或其他可复用格式。
- 不把微信截图、无意义文件名或超大原图直接提交到 Wiki。

## 8. 队员交稿流程

每位页面负责人交付以下内容：

1. 完整 Markdown 正文。
2. 页面使用的全部图片、视频、表格和附件。
3. 图片来源与许可清单。
4. 参考文献及 DOI/官方链接。
5. 原始数据或可复现文件位置。
6. 与其他页面需要互相链接的位置。
7. 尚未完成或存在不确定性的事项。
8. 作者姓名和团队页锚点。

建议在正文中用以下注释标记尚待补充的内容，注释不会显示在网页上：

```markdown
<!-- TODO(owner: Name, due: 2026-09-20): Add n=3 growth curve and statistical test. -->
```

不要把 `Coming soon...`、`TBD` 或未经说明的占位图留到最终版本。

## 9. 页面提交前检查表

### 结构

- [ ] Frontmatter 完整，页面名与导航一致。
- [ ] 正文没有第二个 H1，从 `##` 开始。
- [ ] 开头 Overview 能在 150–250 词内说明目的和结论。
- [ ] H2/H3 能形成清晰的左侧目录。
- [ ] 结论、限制和下一步均已写明。

### 证据

- [ ] 每个主要主张都有数据、记录或引用支持。
- [ ] 图表有编号、图注、单位、对照、重复数和正文解释。
- [ ] 成功与失败结果均被如实说明。
- [ ] 预测、实测和未来计划被明确区分。

### 来源和归因

- [ ] 外部事实和方法有可靠引用。
- [ ] 外部图片注明来源与许可。
- [ ] 队员、导师、机构、服务商和 AI 辅助已准确归因。
- [ ] 不存在复制论文或其他 Wiki 原文的情况。

### 可读性和技术

- [ ] 页面没有失效的站内链接或外链。
- [ ] 图片有准确的 `alt` 文本，视频有字幕或摘要。
- [ ] 手机端可以阅读图片、表格和公式。
- [ ] 素材经过压缩，文件名和目录符合规范。
- [ ] 页面移除全部临时占位文字和无依据的夸张表述。

## 10. 本规范的参考依据

本规范综合了以下本地往届资料的真实页面结构：

- `wiki_before/fudan_2023_wiki/docs/src/`
- `wiki_before/fudan_2024_wiki/src/`
- `wiki_before/fudan_2025_wiki/pages/`
- `wiki_before/wageningenur_2023_wiki/wiki/pages/`
- `wiki_before/ju-krakow_2024_wiki/wiki/pages/`
- `wiki_before/msp-maastricht_2025_wiki/src/pages/`

其中值得保留的成熟做法包括：2023–2025 Fudan 的 Frontmatter 与作者信息、Engineering 的 DBTL 结构、Experiments 的可复现 protocol、Model 的假设—参数—方程—结果链、Results 的问题—数据—解释链，以及 Integrated HP 的反馈—反思—项目修改闭环。
