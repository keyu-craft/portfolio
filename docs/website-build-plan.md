# Keyu Liu 个人网站建站方案

> 版本：2026-11-10
> 目标：先完成可求职、可访问、可持续扩展的英文个人网站，再增加潜水主题动画与视觉细节。

## 1. 最终目标

这个网站不替 Keyu 预先选择一个岗位名称，而是让招聘者通过四个不同项目看懂一套稳定的工作方式：

> Turn hidden human, operational and data signals into clearer product decisions.

潜水是这套方法的视觉隐喻：从表面现象出发，向下调查隐藏信号，形成判断，再带着证据返回水面。它必须先作为信息架构成立，然后才作为动画成立。

网站应同时支持以下求职方向：

- UX Research / Interaction Design；
- Product UX / Data UX / Business Analysis；
- Quantitative UX / Experimentation；
- Business & Data Analytics / Operations；
- Project / Delivery / Product Operations。

网站不设置“选择你的岗位方向”入口，也不为每种岗位维护一套不同网站。多版本简历用于具体投递；网站展示完整而一致的能力证据。

## 2. 已确认需求

### 内容

- 首页清晰展示四个主案例：EasyGO、Mind Garden、Workflow Intelligence、Evidence over Instinct；
- 可结构化的信息优先使用时间线、指标、映射、卡片或对照，不写成大段说明；
- 只有关键判断、证据解释、限制与反思保留短段落，因为这些内容不能被标签安全替代；
- 首页四个项目使用统一的核心信息：Problem、My role、Key decision；Evidence 保留在详情页；
- 项目页使用总—分—总结构，避免把所有活动按时间罗列；
- 强调设计判断、研究证据、个人贡献和落地过程；
- 团队成果与个人职责必须区分；
- 结果、参与者和业务数字必须可以解释，不补写未经确认的结论；
- 企业项目保持匿名；
- 主站使用英文；中文内容作为内容底稿，不在 MVP 中建立双语站。

### 视觉与叙事

- 使用“潜入问题深处”作为统一母题；
- 首页从水面进入水下，四个项目是不同的 dive sites；
- 使用 Keyu 已提供的一张潜水照片生成统一的插画角色；
- 风格采用克制的水彩叠色，辅以彩铅或蜡笔纹理，不使用可爱卡通或幼态比例；
- 色彩、字体、图标、图形语言和项目页面保持统一；
- 潜水员是引导者，项目证据始终是主角。

### 动效

- 水面允许轻微鼠标或触摸反馈；
- 正常滚动产生下潜感，但不劫持滚动；
- 潜水员可以在关键段落切换 preparing、descending、observing、recording、ascending 状态；
- 项目入口可以有微弱信号、气泡、光束或路线提示；
- 动画关闭后，内容、导航和项目入口必须全部可用；
- 不自动播放声音；BGM 不进入第一版。

### 无障碍

- 目标为 WCAG 2.2 AA，并对照 EN 301 549；
- 所有功能支持键盘、触屏和无 hover 场景；
- 提供 Skip to work；如果有较长开场动画，再提供 Skip animation；
- 支持 `prefers-reduced-motion`，且是静态替代而不是只加快动画；
- 正文对比度至少 4.5:1；交互控件和图形达到相应非文本对比度；
- 320 CSS px 下单列重排，200% 缩放仍可使用；
- 焦点清楚且不被固定元素遮挡；
- 装饰动画对读屏隐藏，项目视觉有 alt text 或正文等价内容；
- 自动持续超过五秒的运动必须可以暂停、停止或隐藏。

## 3. 当前状态与遗漏

| 需求 | 当前状态 | 需要补齐 |
| --- | --- | --- |
| 四项目数据结构 | 已完成 | 继续维护证据与公开边界 |
| 首页四项目摘要 | 已改为统一四项信息 | 后续接入海洋视觉系统 |
| 中立职业定位 | 部分完成 | Hero 仍显示三个岗位标签，需要移除 |
| 潜水故事线 | 只有方案 | 尚未形成线框、视觉和素材 |
| 统一视觉系统 | 未完成 | 当前仍是通用编辑风格和四种项目色 |
| 项目页总—分—总 | 部分完成 | Overview、Framing、Evidence 等内容重复，篇幅仍长 |
| 项目专属证据 | 原始资料丰富、网页接入不完整 | EasyGO 已有 Persona、Journey Map、Storyboard、原型和测试材料，下一步是筛选、重绘与接入 |
| CV 母版 | 正在建立内部事实母版 | Ericsson PDF 仅作事实与版式参考，其 JD 和 forecasting 方向不进入母版；网站暂不提供 CV 入口 |
| PMP / OW / AOW | 数据已知 | 尚未进入 About / Credentials |
| 无障碍基础 | 已有 skip、focus、alt、reduced motion | 尚未完成键盘、VoiceOver、320px、200% 和自动化审计 |
| 动画性能预算 | 未建立 | 需要确定首屏图片、字体、动画和总传输预算 |
| 团队公开许可 | 部分待确认 | EasyGO、Mind Garden、EIS 需要团队授权与署名方式 |
| 部署与版本管理 | GitHub remote 已存在 | 工作区尚有大量未提交内容；另有重复的 `orgin` remote 待清理 |
| 第五项目 | 未确定 | 不阻塞网站；先保持四个强案例 |

## 4. 网站信息架构

### 4.1 全局导航

始终提供直接入口：

- Work；
- About；
- Contact；
- Accessibility；
- Skip to work。

潜水深度刻度可以作为辅助进度和锚点导航，但不能替代以上文字入口。

### 4.2 首页

#### A. Surface — 立即理解

首屏在一个视口内完成：

- Keyu Liu；
- 一句只表达工作态度的核心主张；
- 一条可扫读的三节点经历轨迹；
- View selected work；
- 可选的事实信号：3+ years enterprise delivery、30+ projects、PMP、HCID MSc。

推荐不要再列三个目标职位。推荐核心主张：

> Better decisions begin by looking beneath the surface.

经历轨迹：

`B.Eng. Information Management & Information Systems → PMP-certified Project Manager, 2020–2024 → M.Sc. HCID, KTH × UPM, 2025–Present`

#### B. Descent — 展示共同方法

使用三步而不是岗位分类：

1. Observe — 找到表面现象与真实问题的差异；
2. Trace — 用研究、流程或数据追踪隐藏信号；
3. Decide — 将证据转化为设计、产品或交付决定。

这一段可以完成从水面到水下的视觉过渡，但正文保持静止。

#### C. Dive Sites — 四个项目

四个项目并列，不按岗位归类。每张卡片保持一致：

- Project / context；
- Problem；
- My role；
- Key decision；
- 进入完整案例。

项目区别可以使用编号、不同的水下坐标或图形标记，不再依赖四套完全不同的色彩。

#### D. About / Equipment — 能力与经历

不把技能做成关键词墙。按能够支持项目的四组能力呈现：

- Research & synthesis；
- Interaction & accessibility；
- Data & experimentation；
- Delivery & stakeholder alignment。

在这里说明：

- 三年以上企业数字化项目经历；
- EIT Digital HCID 双校硕士；
- PMP 与 FCP Senior BI Engineer；
- OW 与 AOW 是视觉主题的真实个人背景。

#### E. Resurface — 联系与下一步

- 一句话总结稳定的工作方式；
- Email；
- LinkedIn；
- 返回项目或顶部。

### 4.3 项目页

每个项目只保留三层内容。

#### 第一层：Dive Brief（30 秒）

一个视口尽量展示：

- 问题；
- 项目状态与场景；
- My role；
- 三条最强证据；
- Hero 图；
- 阅读时间；
- 原型或演示链接（如果可公开）。

#### 第二层：Investigation（3–4 个章节）

只保留改变结论的节点：

1. What was hidden?；
2. How did I investigate it?；
3. What changed?；
4. How was it validated or delivered?（仅在项目需要时）。

每章回答：发生了什么变化、为什么变化、证据是什么、Keyu 做了什么决定。

方法清单、完整表格、次要页面和原始统计输出使用 `<details>` 或附录渐进展开。

#### 第三层：Surface Notes

- Outcome；
- My contribution；
- Evidence boundary / limitation；
- What I would test next；
- Previous / next project。

### 4.4 CV 策略

当前网站不提供 CV 入口。先建立一份内部英文事实母版，待 Keyu 对内容和版式满意后，再决定是否公开通用 Portfolio CV。

Ericsson PDF 只作为已有经历和版式的参考。Ericsson JD、demand forecasting 和供应链方向不构成母版逻辑，也不进入网站叙事。

事实母版覆盖教育、企业经历、四个核心项目、研究经历、PMP/FCP 和能力分组。后续 CV-1 至 CV-5 从母版中选择内容，用于具体投递，但不反向改变网站结构。

## 5. 视觉系统

### 基础方向

- Surface：暖白、雾蓝、柔和反光；
- Descent：克制的 cyan 到 navy 过渡；
- Deep water：高对比深海军蓝，不使用纯黑；
- Signal：亮 aqua；
- Decision / CTA：少量 coral orange；
- Texture：克制的 watercolour 叠色，辅以 coloured-pencil / crayon 纹理；
- Geometry：水流线、深度线、气泡、潜水路线和观测标记。

### 字体

- 一套高可读 sans-serif 用于正文和 UI；
- 最多一套 display 字体用于大标题；
- 不在每个项目切换字体；
- 正文不使用手写体。

### 潜水员角色

先完成角色 model sheet，再生成页面姿态。至少需要：

1. preparing；
2. floating；
3. descending；
4. observing；
5. recording；
6. ascending。

角色采用克制的水彩或彩铅/蜡笔插画，不使用可爱卡通、chibi 或 mascot 比例。由于唯一照片中的面部被面镜和水下光线部分遮挡，人物识别主要依靠全身姿态、装备轮廓和色彩。装备、光线方向、比例和颜色必须保持一致。

### 项目视觉

项目自己的流程图、原型图和结果图是页面最大的视觉证据。海洋插画只负责框景、节奏和导航，不覆盖项目截图，也不放在长段正文背后。

## 6. 动效方案

| 效果 | 意义 | 实现建议 | 无动画替代 |
| --- | --- | --- | --- |
| 水面轻微波纹 | 进入个人世界 | CSS / Canvas 2D，小范围低频响应 | 静态水面插画 |
| 滚动下潜 | 从表象进入调查 | 正常文档滚动 + section intersection | 静态渐变与章节标题 |
| 潜水员姿态切换 | 引导阅读阶段 | 静态 poster + 懒加载 sprite | 对应静态姿态 |
| 深度刻度 | 进度与锚点 | 普通 anchor + 当前章节状态 | 文字导航 |
| 项目信号 | 指向四个案例 | SVG 脉冲或短循环 | 固定编号和名称 |
| 上浮收尾 | 回到行动 | 一次性短转场 | 普通 Contact 区域 |

不在第一版使用 WebGL、强制横向滚动、滚动锁定、自动声音或依赖鼠标路径的导航。

## 7. 技术实现原则

- 继续使用 Astro 与现有 content collection；
- YAML 保持为首页和案例页的唯一项目数据源；
- 先完成无动画的语义化 HTML / CSS 版本；
- 海洋层优先使用响应式图片、SVG 和 CSS，必要时才使用 Canvas 2D；
- 首屏不加载项目视频和全部 sprite；
- 首屏插画提供移动与桌面尺寸，优先 WebP / AVIF；
- 下方项目素材使用 lazy loading；
- 字体控制在两套以内，并使用 WOFF2 子集；
- 所有动画有稳定占位，避免 layout shift；
- 正式开发前建立版本分支和可回退基线；
- 发布前清理重复 Git remote、检查 secrets、提交可复现 build。
- MVP 不加入追踪 Cookie；如果后续增加 analytics，优先选择隐私友好配置，并根据实际数据处理方式补充隐私说明与同意机制；
- Footer 提供简短 Accessibility statement，说明标准目标、已知限制和反馈联系方式。

建议性能预算：

- 首屏关键图片尽量控制在 250 KB 左右；
- 首次页面压缩传输目标不超过约 1.5 MB；
- 首屏内容不等待动画脚本即可显示；
- 在中低性能手机上保持稳定滚动；
- Core Web Vitals 作为上线验收项，而不是上线后再处理。

## 8. 实施里程碑

### M0 — 需求冻结与安全基线

输出：本方案、Git 基线、公开边界清单。
完成标准：四项目、主张、导航、CV 公开策略和素材授权范围均明确。

### M1 — 无动画信息架构版

工作：

- 移除首页岗位标签；
- 完成 Surface / Descent / Dive Sites / About / Resurface 线框；
- 压缩四个案例页为 Dive Brief / Investigation / Surface Notes；
- 修正项目内容重复。

完成标准：关闭 JavaScript 后仍可完整阅读和导航。

### M2 — 静态视觉系统

工作：

- 确认 moodboard 与 style frame；
- 建立颜色、字体、间距、插画、图形和组件 token；
- 生成水面与水下分层背景；
- 用真实项目图完成四个案例的主要视觉；
- 在真实响应式页面中确认，而不是只看单独插画。

完成标准：没有动画也能看出统一潜水主题，且正文对比度和阅读节奏合格。

### M3 — 潜水员与微动画

工作：

- 基于照片制作角色 model sheet；
- 先测试一个静态姿态；
- 再制作下潜、观察和上浮的关键姿态或 sprite；
- 加入水面波纹、深度进度和项目信号；
- 完成 reduced-motion 版本。

完成标准：动画不遮挡内容、不造成布局跳动、键盘和触屏体验完整。

### M4 — 内容证据完善

工作：

- EasyGO 从现有 Persona、Journey Map、Storyboard、原型和测试材料中筛选、重绘并接入网页，同时补充本人页面与测试样本信息；
- Workflow 补充过程图和业务指标口径；
- Mind Garden 补充缺失状态和授权确认；
- EIS 补充分布图和代码/数据公开范围；
- 所有图片完成 caption、alt text、匿名和授权检查。

完成标准：每个案例至少有一个 Hero、两到三项过程证据、一个结果证据和一个明确限制。

### M5 — 无障碍、性能与发布

测试：

- 320、768、1440 宽度；
- 键盘全流程；
- VoiceOver 或 NVDA；
- 200% 缩放；
- reduced motion；
- 触屏无 hover；
- axe / Lighthouse + 人工检查；
- 慢速网络和低性能设备；
- Open Graph、canonical、404、外部链接和所有项目路由。
- `lang`、sitemap、robots、项目状态标签与 Accessibility statement。

完成标准：production build 通过，主要 WCAG 2.2 AA 检查通过，线上关键路由逐一验证。

## 9. 需要 Keyu 现在提供的内容

### 已确认，不再需要 Keyu 重复提供

1. **潜水照片**
   已收到一张完整水下全身照片，可用于姿态、装备、比例和环境光参考。原图已保存到被 Git 忽略且不会部署的 `private/references/keyu-diving-reference.jpg`。

2. **角色风格**
   已确认使用水彩、彩铅或蜡笔质感，不使用可爱卡通风格。面部不虚构，以姿态和装备形成识别。

3. **CV 策略**
   已确认建立事实母版；不参考 Ericsson JD，不使用 forecasting 叙事，在 Keyu 满意前不放入网站。

### 仍需 Keyu 确认

4. **公开信息确认**
   确认网站是否公开：城市、电话号码、工作许可 / relocation、邮箱、LinkedIn。邮箱和 LinkedIn 当前已有，其他信息尚未确认。

### 最好尽快提供，但不阻塞静态首页

5. **团队授权与署名**
   确认 EasyGO、Mind Garden、EIS 的共同成果是否可公开，以及希望如何署名团队。

6. **EasyGO**
   原始图文素材已经充足；仍需确认本人主要负责的 Persona、Journey、LoFi / HiFi 页面、五秒测试人数与招募方式，以及最终提醒形式。

7. **Workflow Intelligence**
   选择 1–2 张可以匿名重绘的过程图；说明 40%、11% 和 560,000 RMB 的计算口径或资料来源。

8. **Mind Garden**
   文字保存、语音、照片、Individual Entry、展开 Calendar 的截图；LoFi 视频或截帧；字体、图标和花朵素材授权。

9. **Evidence over Instinct**
    可公开的原始分布图、R 脚本 / CSV / 代码范围，以及团队署名方式。

### 可以后补

- 第五个项目；
- 中文版本；
- BGM；
- Notes / Blog；
- 为不同岗位自动调整项目顺序；
- WebGL 或复杂 3D。

## 10. Keyu 可以直接回复的模板

```text
1. 可公开信息：城市___；电话 是/否；工作许可/relocation___
2. 团队项目公开许可：EasyGO___；Mind Garden___；EIS___
3. EasyGO 中我明确主责的页面/材料：___
4. 我希望第一版优先完成：首页 / 首页+四个简版案例 / 首页+一个完整案例
```

## 11. 推荐的下一步

不立即制作复杂动画。下一步先完成 M1：无动画首页线框和一个项目页模板压缩，同时建立内部 CV 事实母版。线框确认后，使用已提供照片制作一张 Surface-to-Descent 水彩/彩铅 style frame；只有这张图在真实页面中成立后，再批量生成角色、背景和动画素材。
