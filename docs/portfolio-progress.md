# Keyu Liu Portfolio — 项目跟踪文档

> 最后更新：2026-11-10（Europe/Stockholm）
> 当前阶段：MVP 初稿上线
> 线上地址：[https://keyuliu.me](https://keyuliu.me)
> 详细建站方案：[website-build-plan.md](website-build-plan.md)

## 1. 项目目标

### 核心目标

建立一个面向欧洲 UX Research、Interaction Design、Human–AI Interaction、Product / Data UX 等岗位的英文个人网站。网站需要让招聘者在短时间内理解：

1. Keyu 能够研究复杂问题；
2. 能够结合定性与定量证据形成判断；
3. 能够把判断转化为交互、系统或数据产品方案；
4. 具备真实企业项目的落地与跨团队推动经验。

### 统一叙事

**主题：Make the invisible visible**

> I uncover hidden friction in complex systems — and turn it into clear, human-centered interactions.

视觉和交互母题：

- **Node**：用户、系统、数据源或关键决策；
- **Path**：用户旅程、业务流程或研究过程；
- **Signal**：声音、触觉、情绪、实验数据和业务洞察；
- **Transformation**：从隐藏的复杂性，到可理解、可验证、可行动的结果。

### MVP 的目标用户

- UX / User Research 招聘者；
- Interaction Design / Human–AI Interaction 团队；
- Product、Data UX、Business Analysis 相关岗位；
- 希望快速判断候选人角色、方法和个人贡献的面试官。

## 2. 当前整体状态

| 维度 | 当前状态 | 完成度 | 说明 |
| --- | --- | ---: | --- |
| 域名与部署 | 已上线 | 100% | `keyuliu.me` 当前返回 HTTP 200，由 Vercel 提供服务 |
| 首页结构 | 已组件化 | 85% | Hero、项目列表、About、Contact 使用统一 BaseLayout，项目卡片已接入内容集合 |
| 统一叙事 | 方向已确定 | 55% | 文案已有基础，Node / Path / Signal 尚未完整进入视觉系统 |
| 项目列表 | 4 个主案例已接入 | 100% | 卡片由内容集合生成，并可进入对应独立案例页 |
| 案例页面 | 统一模板已建立 | 65% | 四个动态案例页已生成；后续继续补充完整正文与项目专属视觉节奏 |
| 项目素材 | 持续整理 | 45% | Workflow 已有匿名图片；EasyGO 原始图片资料丰富，待筛选、重绘并接入网站 |
| 微动画 | 有基础效果 | 35% | 已有滚动出现、卡片 spotlight 和 orbit，尚未服务于统一主题 |
| 响应式与无障碍 | 已完成基础 QA | 70% | 统一 heading、landmark、skip link、focus、alt text 和 reduced-motion；仍需精确断点与键盘全流程检查 |
| CV 母版 | 进行中 | 35% | Ericsson 版本仅作事实参考；不采用其 JD 或 forecasting 方向，网站暂不提供 CV 入口 |
| SEO / 分享信息 | 页面级 metadata 已建立 | 85% | BaseLayout 统一 title、description、canonical、OG 与 Twitter；案例页读取项目 SEO 数据 |

### 当前已经具备的资产

- Astro + Tailwind CSS 4 的静态站点；
- 自定义域名和 Vercel 部署；
- 英文首页文案骨架；
- 四个主案例的英文短摘要；
- Workflow Intelligence 中英文长案例；
- Workflow Intelligence 两张匿名化项目图；
- favicon 和 OG 分享图；
- 一份针对 Demand Forecasting 岗位的 Overleaf 简历材料。

### 当前主要风险

1. **案例证据不足**：除 Workflow Intelligence 外，其他项目只有摘要，没有足够过程图、测试数据和个人决策证据。
2. **第五个项目未确认**：当前代码和既有网站方案只明确了四个主案例。
3. **角色边界不清**：团队项目需要明确团队规模、个人职责和本人产出。
4. **事实验证**：所有结果、样本数量和测试结论必须从原始报告确认，不能为了版面补写。
5. **保密**：企业项目需要继续匿名，避免出现客户名称、个人姓名、账号或内部系统地址。
6. **视觉先行风险**：如果先投入复杂 3D 或大量动效，会推迟案例内容上线。

## 3. 今天的 MVP 发布范围

### Definition of Done

今天的初稿满足以下条件即视为完成：

- [ ] 首页使用统一的 “Make the invisible visible” 叙事；
- [ ] 首页清楚展示四个已确认项目，以及每个项目的角色、主题和方法；
- [ ] Workflow Intelligence 有一个可访问的英文案例页；
- [ ] 其他项目可以进入简短项目页，或明确标注为正在整理，而不是无反馈的死链接；
- [ ] About 能说明“企业数字化 → HCI”的转变逻辑；
- [ ] 提供邮箱和 LinkedIn；CV 在母版获认可前不加入网站；
- [ ] 桌面和手机均可正常阅读；
- [ ] 键盘焦点、语义标题和 reduced-motion 正常；
- [x] `npm run build` 通过；
- [ ] 部署到 `keyuliu.me` 并检查关键页面。

### 今天不纳入 MVP

- 完整 3D 场景；
- 自定义跟随光标；
- 中英文双语站；
- Work 标签筛选器；
- 五个项目全部写成长案例；
- 为缺少证据的项目编写未经确认的研究结果；
- Notes / Blog。

## 4. 五个项目的整理进度

> 说明：现有资料可以确认四个主案例。第五个项目暂时保留为待选项目位，先不阻塞 MVP。完成度同时考虑“内容”和“可展示素材”，不是单纯的视觉完成度。

### P1 — Workflow Intelligence

**定位**：复杂系统 / Data UX / 企业流程研究
**优先级**：P0，首个上线的完整案例
**当前完成度**：内容 80% / 素材 65% / 网页 10%

已有：

- [x] 中英文案例总结；
- [x] 项目背景、问题、方法、方案、结果和反思；
- [x] 关键结果：人工处理减少约 40%、流程效率提升约 11%、年度管理成本节约约 56 万元人民币；
- [x] 两张匿名化图片；
- [x] 已明确需要匿名处理；
- [x] 已更正：客户存在多个业务系统流程割裂，项目改善了流程时效可视化不足的问题。

欠缺或需要确认：

- [ ] 项目时间、团队规模和本人角色的准确英文表述；
- [ ] 关键过程图与指标口径说明；
- [ ] 40%、11% 和 56 万元的计算/来源口径，供面试时解释；
- [ ] 从原始流程图中选择 1–2 张最有叙事价值的图；
- [ ] 图片英文标注和 alt text；
- [ ] 对客户身份的最终匿名层级确认；
- [ ] Hero 图选择。

网站叙事重点：

> How fragmented workflow data became a shared operational view — revealing delays, handoffs and opportunities for action.

### P2 — EasyGO

**定位**：无障碍 / 多模态交互 / Human Factors
**优先级**：P1
**当前完成度**：内容 85% / 素材 70% / 网页 10%

已有：

- [x] 项目一句话介绍；
- [x] 已核对产品定位：面向轮椅使用者和行动不便人群的公共交通路线规划原型；
- [x] 方法标签：UX research、Prototyping、Accessibility。
- [x] 价值主张画布、Persona、七阶段用户旅程和故事板；
- [x] Figma 高保真原型、任务流程和组件文档；
- [x] 5 秒测试结果和筛选页迭代；
- [x] 21 份 UEQ 问卷结果及材料中记录的样本限制；
- [x] 中英文长案例初稿；
- [x] 已确认个人角色：核心成员，主导用户需求分析与后期测试数据分析；
- [x] 已建立 Discover、Define、Develop、Deliver and learn 的项目流程图；
- [x] 已完成网站叙事、段落结构、视觉证据和微动画规划；

欠缺或需要确认：

- [ ] 课程名称、准确项目时间和学校背景；
- [x] 目标用户和具体使用场景；
- [ ] 补充本人具体负责的 Persona、Journey、低保真和高保真页面；
- [x] 原始问题定义与设计问题；
- [ ] 是否开展过未记录在材料中的目标用户访谈、观察或文献研究；
- [x] 用户旅程、任务流程和界面结构；
- [ ] 到站提醒最终采用视觉、声音或振动的哪种组合；
- [x] 故事板和高保真原型截图；
- [ ] 5 秒测试的参与者数量和招募方式；
- [ ] UEQ 原始数据、计算方式和 benchmark 工具版本；
- [ ] 一段能够演示导航反馈的视频或 GIF；
- [ ] 团队作品公开许可。
- [ ] 更正现有网站中没有材料支持的“空间音频和触觉界面”描述。

网站叙事重点：

> Making route barriers and accessibility conditions visible before the journey begins.

### P3 — MindGarden

**定位**：UX Research / Interaction Design / 情绪反思
**优先级**：P1
**当前完成度**：内容 95% / 素材 90% / 网页 5%

已有：

- [x] 已核对项目背景：UPM 人机交互与设计硕士课程三人团队项目，2026 年 2–6 月；
- [x] 已核对九次半结构化访谈与回溯式情境观察；
- [x] 已核对三类 Persona、记录与回顾两类任务模型和三张 Journey Map；
- [x] 已核对两套竞争方案：Mobile Mind Garden 与 Tablet Multimedia Archive；
- [x] 已核对七人低保真对比测试：成功率、错误数、效率比、SUS、偏好与问题严重度；
- [x] 已核对八人高保真测试：任务时间、成功率、SUS 90.94、UEQ 六维和定性反馈；
- [x] 已完成中英文长案例底稿；
- [x] 已完成网站叙事、页面结构、转折文案、证据边界和微动画方案；
- [x] 已确认个人贡献：访谈与笔记、主责 Persona 与任务分析、参与两套原型、两轮测试、SUS / UEQ / 定性分析和改进建议；
- [x] 已准备四张匿名、可直接用于网站的 SVG：流程、研究到设计映射、LoFi 对比、HiFi 验证；
- [x] 已取得并优化四张高保真截图：测试启动、空花园、有记录花园、All Entries；
- [x] 已确定截图用途：有记录花园用于 Hero，空花园用于状态变化，All Entries 用于记录映射，测试启动页用于 Evaluation；
- [x] 已建立隐私与伦理边界：不公开同意书、签名、邮箱、逐人问卷和观察表；
- [x] 已更正项目定位：AI 摘要属于早期探索概念，现有材料不能证明最终实现和验证，因此不把本案例定位为 Conversational UX 或已验证的 Human–AI Interaction。
- [x] 已核对源代码：React 18、TypeScript、Vite、Tailwind、Dexie / IndexedDB、Zustand、PWA / Workbox；数据默认保存在本机并支持离线使用；
- [x] 已确认文字、语音、照片、日期导航、Garden、All Entries、Individual Entry 与内置可用性测试流程均有实际实现；
- [x] 已确认 All Entries 的长文本与 anxiety / melancholy / sadness 标签来自 1 月 15 日测试种子数据，不是参与者隐私内容；
- [x] 已确认 AI 情绪分析仅完成接口预留、当前未激活，植物由随机规则分配并持久化。

欠缺或需要确认：

- [ ] 与团队成员确认共同成果的公开许可和署名方式；
- [ ] 已取得 Garden 与 All Entries；继续导出文字保存、语音录制/回放、照片确认、Individual Entry 和展开后的 Calendar；
- [ ] 找回报告提到的两个低保真 MOV，或补充可用截帧；
- [ ] 确认 Railway 演示链接是否继续公开；
- [ ] 重绘三类 Persona 和两条任务模型，不使用原报告中的第三方人物照片；
- [ ] 决定是否需要把三张 Journey Map 简化为一张行为模式图；
- [ ] 补充一段 15–30 秒无参与者信息的功能录屏；
- [ ] 核对花朵插画、图标、字体和任何第三方视觉素材的公开授权；
- [ ] 将完整案例接入网站独立路由并完成移动端与无障碍 QA。

网站叙事重点：

> Turning fragmented emotional notes into a garden people can return to — while keeping privacy, interpretation and emotional control with the user.

### P4 — Evidence over Instinct

**定位**：Quantitative UX / Experiment Design / Statistics
**优先级**：P1
**当前完成度**：内容 90% / 素材 85% / 网页 5%

已有：

- [x] 项目一句话介绍；
- [x] 已核对实验问题：单页与三步移动端结账是否影响完成率和完成时间；
- [x] 已核对单因素、两水平、组间随机实验设计；
- [x] 已核对控制变量、自动填充机制、服务端记录和 R 分析流程；
- [x] 已核对 38 个有效会话：单页 18，三步 20；
- [x] 已核对核心结果：两组完成率均为 100%，时间 Wilcoxon p=.965，点击数 p=.096；
- [x] 已核对异常值敏感性：Hedges’ g 从 +0.44 反转为 −0.15；
- [x] 已核对统计功效约 0.27，以及中等效应约需 64 人/组；
- [x] 已确认正确结论为 inconclusive，而不是两种设计 equivalent；
- [x] 已确认个人贡献：负责研究问题设计、实验设计和数据分析；前端、服务器及数据库作为团队实验基础设施描述，不归为个人独立实现；
- [x] 已完成中英文短案例和网站叙事方案；
- [x] 已准备两张网站 SVG：实验结构与证据解释链。
- [x] 已核对实验源代码：Node.js / Express、SQLite、服务端随机分组、匿名会话、步骤时间戳、完成状态、触摸/点击计数、管理端汇总与 CSV 导出；
- [x] 已由真实源代码渲染四张移动端界面：One-page，以及 Three-step 的 Contact、Payment、Review。

欠缺或需要确认：

- [ ] 如需更细的贡献说明，补充本人负责的分析脚本、图表或报告章节；
- [ ] 确认实验代码、部署链接、原始 CSV 和 R 脚本是否可以公开；
- [ ] 与团队确认共同成果的署名和公开许可；
- [ ] 如果原始数据可用，重新绘制带原始点和中位数的时间分布图；
- [ ] 将短案例接入网站独立路由并完成移动端与无障碍 QA。

网站叙事重点：

> Turning interface preference into a testable question—and knowing when the evidence is not strong enough to choose.

### P5 — 第五项目待确认

**定位**：补足作品集能力结构，而不是重复现有案例
**优先级**：P2，不阻塞今天上线
**当前完成度**：选题 0%

候选方向：

| 候选项目 | 能补充的能力 | 主要问题 | 初步建议 |
| --- | --- | --- | --- |
| 在线评论有用性研究 | Python / Stata / 回归 / 理论模型 | 与 Evidence over Instinct 都偏量化 | 适合 Data / Research 岗位的补充卡片 |
| 制药企业生产运营管理 | 需求分析 / KPI / 数据产品 | 与 Workflow 都属于企业项目 | 适合 Business Analysis / Product 岗位 |
| 绩效贡献度量系统 | 复杂规则转化 / ETL / 多维分析 | 视觉和用户研究材料可能较少 | 适合作为短案例，不优先长案例 |
| CoastWatch | 新主题和研究场景 | 目前缺少可核验资料 | 收齐材料后再判断 |

选择标准：

- [ ] 有 2–3 张可以公开的真实证据；
- [ ] 能明确讲出个人完成的关键判断；
- [ ] 能补充现有四个项目没有体现的能力；
- [ ] 能在面试中持续讲 10–20 分钟；
- [ ] 不受保密限制，或能够合理匿名。

确定第五项目后需要补齐：

- [ ] 项目名称和一句话价值；
- [ ] 场景、时间、角色、团队；
- [ ] 问题、方法、关键决策、结果、反思；
- [ ] 过程图、结果图和可公开状态；
- [ ] 对应岗位方向。

## 5. 统一案例模板

每个主案例使用相同信息结构：

1. **Overview** — 一句话概述、时间、团队、角色、结果；
2. **Context** — 谁遇到了什么问题，为什么值得解决；
3. **Hidden friction** — 原本看不见或说不清的问题是什么；
4. **Investigation** — 选择了哪些研究/分析方法，为什么；
5. **Key decisions** — 2–3 个关键判断、转折或被推翻的想法；
6. **Intervention** — 原型、系统、数据模型或交互方案；
7. **Evidence** — 用户反馈、实验结果、业务指标或交付结果；
8. **Reflection** — 局限、下一步和个人学习。

每个案例至少需要：

- 1 张 Hero 图；
- 2–3 张过程证据；
- 1 张结果或系统结构图；
- 明确的 `My role`；
- 1 个可以被核验的结果；
- 1 个诚实的限制或反思；
- 所有图片的英文说明与 alt text。

## 6. 素材目录规范

建议每个项目最终遵循下面的结构：

```text
src/content/projects/<slug>.md
public/projects/<slug>/
  hero.webp
  process-01.webp
  process-02.webp
  outcome.webp
  demo.mp4            # 可选
  source/             # 不部署；原始材料放在仓库外或 gitignore 中
```

素材命名规则：

```text
<project>-<stage>-<description>-<version>.<ext>
```

例如：

```text
workflow-analysis-process-map-v2.webp
easygo-prototype-haptic-interface-v1.webp
mindgarden-flow-reflection-loop-v1.webp
```

## 7. 今日执行顺序

### Phase A — 内容与结构

- [x] 盘点现有网站和仓库；
- [x] 确认线上域名可访问；
- [x] 确认统一主题；
- [x] 建立本跟踪文档；
- [x] 验证当前 production build；
- [x] 建立项目内容数据结构；
- [x] 建立统一页面 Layout 和项目组件；
- [x] 把 Workflow Intelligence 英文内容转为案例页面；
- [x] 为其余项目建立诚实的简版页面。

### Phase B — 首页 MVP

- [ ] 将 Hero 文案与 “Make the invisible visible” 统一；
- [x] 让项目卡片成为真实链接；
- [ ] 把装饰性动画调整为 Node / Path / Signal 语言；
- [x] 确认 CV 暂不进入 Surface 或网站导航；
- [ ] 检查 About、邮箱和 LinkedIn。

### Phase C — 验证与发布

- [x] 运行 production build；
- [ ] 检查 320px、768px、1440px 布局；
- [ ] 检查键盘导航和 reduced-motion；
- [x] 为当前项目图片补充 alt text 和页面 metadata；
- [ ] 推送到 GitHub / Vercel；
- [ ] 检查线上首页和案例页；
- [ ] 在本文档记录发布版本和已知问题。

## 8. 上线后的迭代路线

### V1.1 — 补齐内容证据

- 完成 EasyGO、MindGarden、Evidence over Instinct 的项目资料收集；
- 每个项目提炼 2–3 个关键决策；
- 确认第五项目；
- 完成事实型 CV 母版；是否提供下载入口待 Keyu 审核后决定。

### V1.2 — 统一微动画

- Hero：混乱信号整理为清晰路径；
- Workflow：流程节点依次点亮；
- EasyGO：路线障碍节点、无障碍条件与到站提醒脉冲；
- MindGarden：节点生长为枝叶；
- Evidence：数据点收敛成结论；
- 增加 reduced-motion 等价体验。

### V1.3 — 视觉完善

- 建立完整字体、颜色、间距和组件规范；
- 统一项目图比例与图注；
- 重做 OG 图和项目分享图；
- 根据真实内容决定是否增加 WebGL / Canvas，而不是预先加入复杂 3D。

### V2 — 求职优化

- 根据岗位生成项目排序版本，而不是维护多套完全不同的网站；
- 增加可选的 Quantitative / HCI / Product 入口；
- 根据真实面试反馈调整首页和案例顺序；
- 评估是否增加 Notes 和中文版本。

## 9. 决策记录

| 日期 | 决策 | 原因 |
| --- | --- | --- |
| 2026-11-09 | 主站继续使用英文 | 目标岗位主要在瑞典和欧洲 |
| 2026-11-09 | 使用 “Make the invisible visible” 作为统一主题 | 能覆盖企业流程、无障碍、Human–AI 和量化研究 |
| 2026-11-09 | 今天优先内容完整的 MVP，不做复杂 3D | 缩短上线时间，保证招聘者可以快速阅读 |
| 2026-11-09 | Workflow Intelligence 作为首个完整案例 | 内容和匿名素材最完整，并能体现差异化企业经验 |
| 2026-11-09 | 第五项目暂不虚构 | 现有仓库和方案只明确四个主案例，需要基于真实材料选择 |

## 10. 更新规则

每次完成工作后更新以下内容：

1. 修改“最后更新”日期；
2. 更新整体状态和对应项目完成度；
3. 勾选今日执行项；
4. 新发现的资料缺口写入项目条目；
5. 重要范围变化写入“决策记录”；
6. 每次线上发布记录版本、URL、发布时间和已知问题。

### 发布记录

| 版本 | 日期 | 状态 | 内容 | 已知问题 |
| --- | --- | --- | --- | --- |
| Baseline | 2026-11-07 | 已上线 | 首页、四个项目摘要、About、Contact | 无案例页；视觉主题尚未系统化 |
| MVP v1 | 2026-11-09 | 进行中 | 统一叙事、首个完整案例、项目链接 | CV 暂不公开；待发布后填写 |
