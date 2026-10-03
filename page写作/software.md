---
layout: igem
title: Software
subtitle: From a droplet to a traceable clone
description: Fudan iGEM 2026 developed a control platform for its single-yeast droplet printer and an interactive simulator for real-time exploration of four-compartment Golgi enzyme distributions.
heroImage:
authors:
  - name: Huishan Zheng
    url: /fudan/team/#huishan-zheng
gardenInteractionAnchor: part-2-·-glycogarden-control-room
---

<!--
TODO（优先级从高到低）：
1. 在“实际怎样运行”前放控制台六页面拼图，至少包含运行控制、孔板视图、历史报告；
2. 在“软件怎样把一滴液滴送到一个孔”后放信号链/状态机图；
3. 在“验证”处放 60 滴模拟运行的孔板报告截图，并标出 14 printed / 46 wasted；
4. Part 2 放 Control Room 全界面截图，以及改变 GnTIII 四区室分布前后的结果对比图；
5. 所有图注明确写 simulated / replay / real hardware，避免把软件模拟截图误读为整机结果。
-->

## Software is the identity layer of GlycoGarden

GlycoGarden 最终要得到的不是一管彼此混合的酵母，而是一组**知道来源、知道位置、能够单独回收的克隆**。这条链路有两个环节都离不开软件：

- **物理环节**：微液滴可以隔离细胞，孔板可以保存样品，但硬件动作本身不会告诉我们答案——相机刚刚看到的是哪一滴？它是否只含一个酵母？它被送往打印口还是废液？它是否真的到达喷口？最后落入了哪个孔？这些必须由软件逐滴回答、逐滴记录。
- **设计环节**：N-糖型不仅取决于细胞表达哪些酶，还取决于这些酶在 cis / medial / trans-Golgi 和 TGN 四个区室中如何分布。每一个”表达量 × 定位”的组合在湿实验里都意味着新的构建与检测，软件必须能先在计算机里筛掉不值得做的组合。

因此，我们把软件设计成 GlycoGarden 的**身份与证据层**。控制平台宁可丢弃一次不确定事件，也不会猜测和弄混液滴身份；只有收到沉积确认后，才会把”某滴液滴—某个孔位”写入记录。Control Room 则保证每一次糖型预测都对应一组完整、可回显的四区室参数，而不是一个无法复现的”预测结果”。

围绕这两段工作流程，我们完成了两个软件工具：

| 软件 | 服务的环节 | 用户输入 | 软件输出 |
| --- | --- | --- | --- |
| **Droplet Control Platform** | 单酵母液滴识别、分流、打印与孔位追踪 | 显微视频或检测事件、传感器脉冲、运行参数 | 分流/平台指令、实时孔板、逐滴日志、HTML 报告 |
| **GlycoGarden Control Room** | 高尔基体四区室糖基化策略预筛 | 启动子强度、10 类酶在四区室的分布 | 实时求解的 N-糖型谱与排名 |


---

## Part 1 · Droplet Control Platform

### The problem: a fast device can still produce untraceable samples

一滴目标液滴从成像窗口到接收孔只需约一秒，装置的动作本身很快。但速度快不等于样品可信：在这段时间里，系统必须完成识别、排队、分流、沉积确认和平台移动。任何一个环节”差一滴”，后面的孔位都会整体错位；而如果只记录”发出过打印命令”，一次漏滴就会被误写成成功样品——装置看起来在正常工作，孔板里的身份却已经是错的。

所以这一部分的真正问题不是”硬件动得够不够快”，而是**”每一滴的身份能不能被证明”**。我们因此为控制平台定义了五项要求：

1. **逐滴身份唯一**：同一液滴出现在连续视频帧中时，只产生一次事件；
2. **决定发生在分流之前**：相机结果按顺序进入队列，分流点前的 `TRIGGER` 取出队首并决定 `PRINT` 或 `WASTE`；
3. **命令不等于成功**：只有喷口附近的 `DEPOSIT` 确认到达，孔位才被写成 printed；
4. **所有不确定状态默认废液**：未知分类、平台忙、通信异常、孔板已满或队列失配都不能进入样品孔；
5. **全过程可回放**：每一滴都留下时间、分类、决定、孔位和失败原因，实验结束后可以复核。

这五项要求把项目的核心承诺从“我们能打印液滴”提升为“我们能解释每个孔里为什么应该是这一株酵母”。

### How one droplet becomes one traceable well

```text
Microscope video
      │  Hough circle detection + cell-candidate counting
      ▼
Crossing tracker ── assigns D000001, D000002, ... only once
      │
      ▼
FIFO identity queue
      │
      ├── TRIGGER arrives before the sorter
      │       ├── single yeast + stage ready ──► PRINT
      │       └── all other cases ─────────────► WASTE
      │
      └── DEPOSIT arrives near the nozzle
              ├── confirmed ──► mark printed, bind well, move stage
              └── timeout ────► mark lost, quarantine well, move on

Every transition ──► CSV log ──► live Web view + replay + HTML report
```

控制核心 `DropletController` 是一个线程安全的状态机。液滴依次经历 `pending → arrived → routed → printed / wasted / lost`。相机检测、模拟器、CSV 回放和真实传感器运行最终都调用同一套状态机；Web 页面只负责配置、编排和显示。

#### 1. Vision: a calibratable pipeline, not a black box

OpenCV 管线先用 Hough 圆检测定位液滴，再按面积阈值统计液滴内部的细胞候选，将其标记为空、单酵母、多酵母或未知。跨帧追踪器按位置匹配同一液滴，只有当轨迹穿过检测线时才发出一次检测事件，防止一滴在十帧画面中被计数十次。

我们没有直接采用端到端的机器学习分类器，而是保留了**可解释的图像处理基线**：操作者可以看到并调整圆半径、Hough 阈值、候选面积和触发线，针对自己的显微镜重新标定，每个误判都能回溯到具体参数，而不是一个无法解释的网络输出。当前代码已经实现完整管线，但尚未用真实酵母显微视频建立混淆矩阵，因此我们称其为**候选分类器**，不在没有数据时宣称识别准确率。录到真实视频后，按"How to use the platform · Step 4"在 Web 控制台的**视频分析**页面上传标定即可。

#### 2. Decision: identity integrity before throughput

平台支持两种模式：

- `selective` 是实验主模式。只有 single 液滴可以进入打印支路；空、多酵母和未知液滴进入废液；
- `print_all` 用于调试。平台就绪时每滴占用一个新孔，软件再记录该孔是否有效。

两种模式都遵守同一个限制：如果平台尚未到达并稳定在目标孔，液滴必须进入废液。

#### 3. Actuation: a replaceable hardware boundary

控制器只依赖 `Router` 和 `Stage` 两个接口。当前代码提供：

- 不接硬件的 `SimulatedRouter` 与 `SimulatedStage`；
- 向分流控制板发送 `PRINT` / `WASTE` 的串口适配器；
- 发送 GRBL `G0 X… Y… F…` 指令的 XY 平台适配器；
- 从传感器串口读取 `TRIGGER` / `DEPOSIT` 的事件源。

这层适配使控制逻辑不绑定某个品牌的阀门或平台。未来队伍只需实现相同接口，就能保留上层的状态机、Web 控制台、日志与测试。仓库中的 [integration guide](https://gitlab.igem.org/2026/software/fudan/droplet-platform/-/blob/main/docs/INTEGRATION.md) 还提出了带时间戳、`ACK`、`ERROR` 与心跳的正式协议方向；其中 `ACK` / `ERROR` / 心跳是下一版建议。

#### 4. Evidence: every run leaves an audit trail

每次 Web 运行都会创建独立目录并保存：

```text
runs/<run-id>/
├─ meta.json      # 运行类型、适配器、参数、状态和统计
├─ log.csv        # 每滴液滴的完整记录
└─ report.html    # 孔位与失败原因的可读报告
```

浏览器通过 Server-Sent Events 接收实时状态，即使某个浏览器订阅者过慢，CSV 仍由独立记录层完整写入。

### Fail-safe rules are part of the scientific method

| 现场情况 | 软件动作 | 为什么保护了实验 |
| --- | --- | --- |
| 程序刚启动或运行结束 | 分流器保持/返回 `WASTE` | 没有有效身份的液滴不会进入孔板 |
| 分类为空、多酵母或未知 | `WASTE`，并记录具体分类 | 单克隆孔不会被已知无效液滴占用 |
| 没有对应的液滴身份队列记录却收到触发 | `WASTE` | 不盲目猜测这滴液滴是谁 |
| 平台未归位或仍在移动 | `WASTE`，原因记为 `stage_not_primed` 或 `stage_busy` | 避免两滴落入同一孔 |
| 已发出 `PRINT`，但 0.50 s 内没有 `DEPOSIT` | 该滴记为 lost；保留孔被隔离且永不复用 | 保证一次不确定沉积不会污染下一株酵母 |
| 当前沉积尚未确认，又来一滴目标液滴 | 后一滴进入 `WASTE` | 系统始终只允许一个未决孔位 |
| 点击急停 | 同步切换 `WASTE`、关闭串口、状态记为 estopped | 软件故障不会继续积累错误动作 |

真实装置还必须有机械限位、独立硬件急停和断电默认废液位；PC 软件不是唯一安全层。详见 [Hardware](/hardware/) 与 [Safety](/safety/)。

### How to use the platform

#### Step 1 · Install and start the Web console

```powershell
git clone https://gitlab.igem.org/2026/software/fudan/droplet-platform.git
cd droplet-platform
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -e ".[web,hardware]"
droplet-platform-web
```

在浏览器打开 `http://localhost:5000`。如果只做模拟而不连接串口，可以省略 `hardware` extra。项目也提供 Dockerfile；Web 服务应保持单进程，因为运行状态与实时订阅保存在进程内。

#### Step 2 · Do a dry run before touching the sample

进入 **运行控制**，选择 `simulated` 适配器和 `simulate` 运行类型，设置液滴数、频率、泊松装载参数 λ 与随机种子。建议先使用仓库中的可复现配置：

```text
count = 60, frequency = 2 Hz, λ = 0.3, seed = 42
```

点击启动后，操作者可以同时观察当前流向、等待分流的液滴、等待沉积确认的液滴和已完成统计。完成后到 **孔板视图** 检查蛇形填充位置，再到 **回放/历史** 下载 CSV 与 HTML 报告。

#### Step 3 · Calibrate timing and loading

在 **规划工具** 中：

- 输入液滴直径、λ 和分散相流量，得到空/单/多酵母概率、目标细胞浓度与理想液滴频率；
- 输入总流量、通道宽高和所需响应时间，估算延迟通道长度。

配置文件中的平台移动 0.25 s、稳定 0.10 s、执行 0.03 s、安全余量 0.07 s 合计为 0.45 s，即理论节拍约 2.2 Hz。这只是第一版时间预算；连接真实平台后必须测量完整分布并重新设置。

#### Step 4 · Calibrate vision with recorded video

进入 **视频分析** 上传显微视频。软件输出三份结果：带标注的视频、检测事件 CSV 和孔板追踪报告。操作者应对照人工标注，调整液滴半径、Hough 阈值、细胞灰度阈值、候选面积与检测线位置。确认结果后，可以直接把检测 CSV 送入回放模式，让同一批视觉事件通过完整的控制链，而不必先连接阀门和电机。

#### Step 5 · Connect the device in stages

真实接入时选择 `live`：

1. 先保持 `simulated` 适配器，用网页依次注入 `DETECT → TRIGGER → DEPOSIT`，确认状态机、孔位和报告；
2. 接入传感器串口，验证 `TRIGGER` / `DEPOSIT` 的位置、去抖与顺序；
3. 再切换到 `serial` 适配器，填写分流器端口、GRBL 平台端口和波特率；
4. 以空白或染色液滴验证默认废液、停止、急停、漏滴隔离和孔板定位；
5. 全部通过后才运行酵母样品。

运行期间，普通 **停止** 会协作式结束当前流程；**急停** 会立即要求废液并关闭串口。任何一次停止、急停或错误都会写入 `meta.json`，不会与正常 completed 运行混在一起。

#### Step 6 · Reconstruct what happened after the run

历史页保留每次运行的类型、状态和汇总。逐滴 CSV 至少包含液滴 ID、分类、检测/到达/确认时间、分流方向、孔位、最终状态和原因。实验人员可以据此排除被隔离的孔，定位单酵母克隆，也可以把同一次运行交给另一位成员复核。

### One console, six jobs

| 页面 | 实验人员可以完成什么 |
| --- | --- |
| **运行控制** | 启动模拟、CSV 回放或 live 运行；观察队列；停止与急停；无传感器时注入演示脉冲 |
| **孔板视图** | 实时查看 8 × 12 蛇形孔板、打印/废液/丢失统计与完成率曲线 |
| **回放/历史** | 查看过去运行、逐滴详情，下载 CSV 和 HTML 报告 |
| **视频分析** | 上传视频，生成标注视频与检测事件，并一键回放 |
| **参数配置** | 在线编辑与校验控制、孔板、时序和视觉参数 |
| **规划工具** | 计算泊松装载、目标浓度、理论频率和延迟通道长度 |

非程序员可以只使用这六个页面；需要批处理或复现实验的用户可以使用同源 CLI，例如：

```powershell
droplet-platform simulate --config config.example.json --count 60 --seed 42
droplet-platform pipeline-video input.mp4 --config config.example.json `
  --output annotated.mp4 --events events.csv `
  --log run.csv --report report.html
```

### Verification: what the software proves, and what it does not

#### Automated tests

我们在 2026-09-23 重新运行了测试：35 项 Python 测试全部通过，前端辅助函数测试也通过。覆盖范围包括控制状态机、超时孔位隔离、平台忙保护、孔板蛇形坐标、运行生命周期、急停幂等性、SSE 广播、CSV 持久化、串口事件解析、模拟/回放、Web API、规划计算和视觉检测线单触发。

控制平台仓库保留了可复现记录。标准模拟运行（60 滴、2 Hz、λ = 0.3、seed = 42）得到 **14 printed、46 wasted、0 lost**；所有 printed 记录都有 `deposit_confirmed`，证明状态机没有把“发出打印命令”提前写成成功。另一个压力场景中，平台赶不上液滴节拍时，多出的单酵母液滴被明确记为 `stage_busy` 并进入废液，而不是覆盖当前孔位。

#### Honest boundary of evidence

当前端到端数字来自 simulated adapter、CSV replay 或网页脉冲。2026-09-20 的一次 live 演示中，3 个目标事件因为没有喷口确认而全部被记为 lost；我们保留了这份记录，因为它正好验证了软件不会把缺失的传感器事实“补成成功”。

这些证据证明了**控制逻辑在已覆盖场景中的工程正确性**，不等于真实整机已经验证。分类准确率、液滴飞行时间分布、分流响应、平台定位、实际沉积与交叉污染率仍需真实硬件和样品测量。页面将软件测试与物理性能明确分开，相关整机验证计划见 [Hardware](/hardware/)。

### Engineering iterations

| Test / observation | What we learned | Change made |
| --- | --- | --- |
| 只靠泊松稀释仍会产生大量空滴和少量多细胞滴 | 浓度规划不能代替逐滴判断 | 增加 `selective` 模式，只打印 single |
| 发出打印指令不代表液滴实际到达 | 过早占用孔位会制造虚假身份 | 拆分 `TRIGGER` 与 `DEPOSIT`，确认后才记 printed |
| 缺少确认时复用原孔会让下一滴继承错误身份 | “可能落入”已经足以污染孔位 | 增加 0.50 s 超时和 quarantine |
| 平台移动慢于液滴到达 | 强行追求通量会让两滴落入同一孔 | 增加 `stage_busy` 保护与 timing 工具 |
| 一滴在多个视频帧中重复出现 | 帧级检测不能直接等于液滴事件 | 增加跨帧追踪和检测线单触发 |
| 只在终端打印信息难以交给湿实验成员使用 | 控制工具必须同时可操作、可观察、可追责 | 增加 Web 控制台、SSE、历史回放和报告 |

所有迭代都指向同一原则：**身份完整性优先于通量**。

### Reuse by future teams

控制平台的价值不限于 GlycoGarden。任何需要“相机识别连续对象—在下游分流—把目标放入已知位置”的 iGEM 装置，都可以复用：

- 用自己的分类器替换 `vision.py`；
- 为自己的阀门实现 `Router`；
- 为自己的运动机构实现 `Stage`；
- 修改孔板行列、间距和原点；
- 保留已经测试过的身份队列、失败安全、运行记录和 Web 工作流。

源码、Dockerfile、测试、协议说明与 Apache-2.0 许可均在 [Droplet Control Platform repository](https://gitlab.igem.org/2026/software/fudan/droplet-platform) 中公开。

---

## Part 2 · GlycoGarden Control Room

### The question it answers

N-糖型不仅取决于细胞表达了哪些酶，还取决于这些酶在 cis-Golgi compartment（CGC）、medial-Golgi compartment（MGC）、trans-Golgi compartment（TGC）和 trans-Golgi network（TGN）中的位置。移动一种酶或改变其表达量，都可能改变后续反应能够接触到的底物；但在湿实验中，每一个组合都意味着新的构建与检测。

Control Room 把这个问题转成一个可操作的预筛流程：**先在浏览器里修改表达强度和四区室定位，实时求解预测糖型，再选择最值得进入湿实验的条件。** 

### A concrete user workflow

1. 选择启动子强度：Low、Base、Elevated 或 High，分别将全部酶总浓度乘以 0.5、1.0、1.5 或 2.0；
2. 从 Baseline、CGC-biased、TGN-biased、Uniform 选择一个起点；
3. 展开 ManI、ManII、FucT、GnTI–V、GalT 或 SiaT，直接输入该酶在 CGC / MGC / TGC / TGN 的百分比；
4. 如果某个定位是设计前提，先锁定对应区室。改变另一项时，软件只在未锁定区室间按比例补足，总和始终保持 100%；
5. 点击 **Run simulation**。完整模型通常需要约 1–2 分钟；
6. 查看前 15 种预测糖型的丰度柱状图和排名表，记录参数，再与另一个方案比较。

例如，使用者可以从 Baseline 开始，锁定 GnTIII 的 TGN 比例，再把剩余比例向 TGC 调整，观察末端糖型排序是否改变。手动修改任何一个值后，预设标签会变成 `Custom`；如果页面上仍显示上一次结果，它会立即标记为 stale，提醒用户重新计算。

### What runs after the button is clicked

```text
Vue interface
  promoter level + complete 10-enzyme × 4-compartment distribution
        │
        ▼
Flask API
  strict schema validation → per-enzyme normalization → LRU cache lookup
        │
        ▼
Model runtime
  7,565 glycoforms + 22,871 enzyme reactions
        │
        ▼
Four serial steady-state Golgi compartments
  CGC → MGC → TGC → TGN
        │
        ▼
Top 15 predicted TGN glycoforms → chart + ranked table
```

服务启动时从 Man9 / Man8 出发，用广度优先搜索构建完整反应网络。每次请求按启动子因子缩放 10 类酶的总浓度，再按照用户给定比例分配到四个区室。模型基于 Krambeck–Betenbaugh 的 N-糖基化框架[^1]，用修正的 Michaelis–Menten 动力学和四个串联稳态区室进行阻尼 Picard 迭代（容差 $10^{-6}$、阻尼 0.3）。科学假设、参数来源与模型验证见 [Model](/model/)；本页只说明模型怎样被安全地产品化。

### Interaction design prevents silent mistakes

- **Distribution always sums to 100%**：编辑一格时，其余未锁定区室按原比例分配剩余量；
- **Locks preserve biological intent**：被锁定的值不参与再分配；
- **Strict API contract**：缺少酶、未知酶或区室、布尔值、非数值、无限值、负数和四区室全零都会被拒绝；
- **No silent legacy fallback**：旧版 `enzymeBias` 请求被明确拒绝，不能绕过新的四区室契约；
- **Stale-result warning**：结果生成后再改参数，旧图会明显标记为过期；
- **Truthful cancellation**：`Stop waiting` 只停止浏览器等待，并明确说明服务器可能继续计算并缓存结果；
- **Bounded reuse**：完全相同的最近 32 组参数使用 LRU 缓存，重复查询可以立即返回；不同预测串行求解，避免多个大模型同时耗尽内存。

### Validation and limits

2026-09-23 复跑结果为：6 项模型配置测试、11 项 API 测试和 1 项前端分布测试全部通过，共 **18 项**。它们验证了分布归一化、总酶浓度守恒、请求间参数隔离、严格输入校验、四区室预设语义、缓存行为、前端联动与 legacy 字段拒绝。

预测糖型与实验糖谱的定量比较属于 [Model](/model/) 和 [Results](/results/)；当前启动子四档也是全酶浓度的线性乘子，尚未接入团队的启动子序列模型。完整网络单次求解较慢，当前部署使用单 worker 和 300 s 超时；持久任务队列、跨进程缓存与真正的服务端取消仍在路线图中。

### Run locally or reuse the API

```bash
git clone https://gitlab.igem.org/2026/software/fudan/glycogarden.git
cd glycogarden
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r backend/requirements.txt
python backend/app.py
```

打开 `http://localhost:5000` 即可使用完整界面。开发者也可以先请求 `GET /api/config` 获取酶、区室、启动子档位和完整预设，再向 `POST /api/predict` 提交所有 10 类酶的四区室分布。仓库提供 Dockerfile、Render Blueprint、测试与 [完整说明](https://gitlab.igem.org/2026/software/fudan/glycogarden/-/blob/main/README.md)，采用 Apache-2.0 许可。

---

## What we want judges—and future teams—to remember

两个软件分别守住了 GlycoGarden 的两种“可追溯性”。Droplet Control Platform 守住**物理身份**：只有被识别、被正确分流并被确认沉积的液滴，才能和一个孔位绑定。GlycoGarden Control Room 守住**设计依据**：每一次糖型预测都对应一组完整、可回显、可再次提交的四区室参数。

更重要的是，我们没有把“界面能点”当作完成。控制平台留下逐滴账本，失败时主动放弃不确定样品；Control Room 运行真实模型，参数改变时拒绝展示为最新结果；两者都提供源码、测试、部署方式和明确的未完成边界。对我们而言，打动评委的不应是一张漂亮截图，而是一条别人能够运行、检查、复现并继续改进的工作流。

## References

[^1]: Krambeck, F. J., & Betenbaugh, M. J. (2005). A mathematical model of N-linked glycoform biosynthesis. *Biotechnology and Bioengineering*, *92*(6), 711–728. [https://doi.org/10.1002/bit.20617](https://doi.org/10.1002/bit.20617)
