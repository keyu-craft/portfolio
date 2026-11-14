import type { CollectionEntry } from "astro:content";

export type Locale = "en" | "zh";
export type Project = CollectionEntry<"projects">;
export type ProjectData = Project["data"];

type ProjectTranslation = Pick<
  ProjectData,
  | "title"
  | "subtitle"
  | "eyebrow"
  | "summary"
  | "capabilities"
  | "period"
  | "context"
  | "team"
  | "role"
  | "contribution"
  | "methods"
  | "tools"
  | "challenge"
  | "approach"
  | "outcome"
  | "narrative"
  | "evidence"
  | "sections"
  | "limitations"
  | "nextSteps"
  | "seo"
> & {
  mediaText?: Record<string, { alt: string; caption?: string }>;
};

export const ui = {
  en: {
    lang: "en",
    localeName: "English",
    switchLabel: "中文",
    nav: { work: "Work", about: "About", contact: "Contact" },
    home: {
      title: "Keyu Liu — Looking Beneath the Surface",
      description: "Keyu Liu combines information management, enterprise project delivery and human-computer interaction to make clearer, evidence-led decisions.",
      eyebrow: "KEYU LIU · PORTFOLIO",
      statement: "Better decisions begin by looking beneath the surface.",
      credentials: ["BSc Information Systems", "PMP-certified Project Manager · 2020–2024", "MSc HCID · KTH × UPM"],
      dive: "Dive into the work",
      surface: "Surface",
      nowViewing: "Now viewing",
      pause: "Pause motion",
      play: "Play motion",
      diveSite: "Dive site",
      question: "The question",
      contribution: "My contribution",
      decision: "The decision",
      explore: "Explore the case",
      about: "About",
      aboutTitle: "About me",
      aboutNote: "I work across research, data and delivery to make complex systems easier to understand and act on.",
      aboutItems: [
        { title: "How I think", body: "I trace problems across people, workflows and data before choosing a solution." },
        { title: "How I work", body: "Three-plus years across 30+ enterprise projects taught me to connect evidence, stakeholders and delivery." },
        { title: "Beyond the work", body: "OW and AOW diving certifications make the ocean a personal practice—not just a visual metaphor." },
      ],
      contact: "Contact",
      contactTitle: "Let’s talk.",
      contactMe: "Contact me",
      credit: "Sea icons by OpenMoji, used under CC BY-SA 4.0.",
    },
    case: {
      back: "Selected work",
      brief: "Dive brief",
      briefTitle: "The project in 30 seconds.",
      context: "Context",
      period: "Period",
      team: "Team",
      role: "My role",
      methods: "Methods",
      hidden: "What was hidden",
      visible: "What became visible",
      decision: "Decision",
      signals: "Strongest signals",
      investigation: "Investigation",
      contribution: "My contribution",
      contributionTitle: "What I was responsible for.",
      boundaries: "Evidence boundaries",
      boundariesTitle: "What this project does not prove.",
      next: "Next test",
      nextTitle: "What I would test next.",
      previous: "Previous case",
      nextCase: "Next case",
      allProjects: "All projects",
      returnOverview: "Return to overview",
      readingPath: "Case study chapters",
    },
  },
  zh: {
    lang: "zh-CN",
    localeName: "简体中文",
    switchLabel: "EN",
    nav: { work: "项目", about: "关于我", contact: "联系我" },
    home: {
      title: "刘可钰｜从表象之下寻找答案",
      description: "刘可钰结合信息管理、企业项目交付与人机交互研究，让复杂问题变得清晰、可验证并能够落地。",
      eyebrow: "刘可钰 · 个人作品集",
      statement: "更好的决策，始于看见表象之下的问题。",
      credentials: ["信息管理与信息系统学士", "PMP 项目经理 · 2020–2024", "人机交互与设计硕士 · KTH × UPM"],
      dive: "下潜查看项目",
      surface: "水面",
      nowViewing: "当前章节",
      pause: "暂停动画",
      play: "播放动画",
      diveSite: "项目",
      question: "核心问题",
      contribution: "我的贡献",
      decision: "关键决策",
      explore: "查看完整案例",
      about: "关于我",
      aboutTitle: "关于我",
      aboutNote: "我在研究、数据与交付之间工作，让复杂系统更容易被理解并转化为行动。",
      aboutItems: [
        { title: "我如何思考", body: "在选择解决方案前，我会沿着用户、流程和数据追踪真正的问题。" },
        { title: "我如何协作", body: "三年多、30 余个企业项目让我学会连接证据、利益相关者与实际交付。" },
        { title: "工作之外", body: "OW 与 AOW 潜水经历让海洋成为真实的个人实践，而不只是视觉隐喻。" },
      ],
      contact: "联系我",
      contactTitle: "聊聊你的问题。",
      contactMe: "发送邮件",
      credit: "海洋图标来自 OpenMoji，采用 CC BY-SA 4.0 许可。",
    },
    case: {
      back: "返回项目列表",
      brief: "项目速览",
      briefTitle: "30 秒了解这个项目。",
      context: "项目背景",
      period: "时间",
      team: "团队",
      role: "我的角色",
      methods: "方法",
      hidden: "被隐藏的问题",
      visible: "被呈现的信息",
      decision: "关键决策",
      signals: "核心证据",
      investigation: "分析与设计过程",
      contribution: "我的贡献",
      contributionTitle: "我具体负责了什么。",
      boundaries: "证据边界",
      boundariesTitle: "这个项目不能证明什么。",
      next: "下一步验证",
      nextTitle: "如果继续，我会验证什么。",
      previous: "上一个项目",
      nextCase: "下一个项目",
      allProjects: "全部项目",
      returnOverview: "返回项目概览",
      readingPath: "案例章节导航",
    },
  },
} as const;

const projectZh: Record<string, ProjectTranslation> = {
  easygo: {
    title: "EasyGO",
    subtitle: "让无障碍公共交通路线在出发前可判断",
    eyebrow: "无障碍设计 · 出行服务",
    summary: "一套公共交通路线规划概念，将楼梯、坡度、电梯、坡道和车辆无障碍条件提前呈现，帮助行动不便者判断一条路线是否真正可用。",
    capabilities: ["用户需求分析", "无障碍交互", "评估数据分析"],
    period: "2025–2026",
    context: "研究生团队设计项目",
    team: "四人研究生团队",
    role: "核心成员，主导用户需求分析与评估数据分析",
    contribution: [
      "主导从行动约束到路线规划需求的用户需求综合。",
      "将 Persona、旅程和关键场景连接到筛选、路线比较与到站提醒。",
      "分析五秒测试和 21 份 UEQ 数据，并据此提出层级与可发现性改进。",
    ],
    methods: ["价值主张画布", "Persona 与用户旅程", "Storyboard", "低保真与高保真原型", "五秒测试", "UEQ"],
    tools: ["Figma", "统计分析"],
    challenge: "常规路线规划强调时间和距离，却经常遗漏决定一条路线是否可通行的无障碍条件。",
    approach: "团队梳理完整出行旅程，将分散的障碍转化为可比较的路线属性，并通过五秒测试与 UEQ 调整信息层级。",
    outcome: "完成高保真 Figma 原型与基于证据的迭代计划；概念尚未接入实时交通或无障碍数据。",
    narrative: {
      hidden: "障碍分散在站点、车辆、换乘和最后一段步行中，最快路线并不一定可用。",
      madeVisible: "通过路线筛选、无障碍等级、坡度信息和提前到站提醒呈现可通行性。",
      decision: "强化筛选项的可发现性与信息层级，并由目标用户继续验证。",
    },
    evidence: [
      { id: "five-second-test", label: "五秒测试", value: "理解页面目的；具体筛选项记忆较弱", interpretation: "总体功能能够被识别，但无障碍选项需要更清晰的视觉层级。" },
      { id: "ueq", label: "UEQ", value: "21 份回答", interpretation: "参与者总体评价积极，但样本并非目标用户群体。" },
    ],
    sections: [
      { id: "framing", eyebrow: "发现与定义", title: "让路线是否可用变得可判断", summary: "如果楼梯、坡度或车辆条件缺失，最快路线也可能无法完成。", paragraphs: ["团队借助 Persona、用户旅程和 Storyboard 追踪完整出行中的障碍，而不是把无障碍简化成一个筛选项。这个综合过程将楼梯、坡度、电梯、换乘和最后一段步行等隐藏约束，转化为出发前可以比较的路线需求。"], evidence: [], media: ["research-trail"] },
      { id: "evaluation", eyebrow: "评估与迭代", title: "区分看懂页面与记住筛选项", summary: "测试显示参与者理解页面目的，却无法稳定回忆具体筛选条件，推动团队重新调整层级。", paragraphs: ["五秒测试帮助我们区分“理解这是路线规划页面”和“记住具体无障碍控制项”。21 份 UEQ 支持概念具有吸引力，但样本并非目标用户，因此更负责任的决定是先强化信息层级，再由真正面对这些障碍的人验证术语和优先级。"], evidence: ["five-second-test", "ueq"], media: [] },
    ],
    limitations: ["现有材料没有记录对轮椅使用者或行动不便者开展的一手研究。", "原型没有说明实时无障碍与运力数据的来源。"],
    nextSteps: ["与目标用户验证需求、术语和筛选优先级。", "在中断、拥挤和设施状态变化的真实条件下测试路线比较。"],
    mediaText: {
      "research-trail": { alt: "EasyGO 设计路径：从用户画像、用户旅程和故事板到无障碍路线比较。", caption: "公开重构图：呈现团队从研究到原型的逻辑；共享源文件在获得许可前保持私密。" },
    },
    seo: { title: "EasyGO｜无障碍公共交通规划案例", description: "一个让出行障碍和无障碍条件在出发前可见的 UX 案例。" },
  },
  "mind-garden": {
    title: "Mind Garden",
    subtitle: "一种更温和的记录与回顾方式",
    eyebrow: "用户研究 · 交互设计",
    summary: "一款将文字、语音和照片记录转化为可浏览花园的移动日记，同时把解释权和情绪控制保留给用户。",
    capabilities: ["研究综合", "任务建模", "可用性评估"],
    period: "2026 年 2–6 月",
    context: "UPM 人机交互硕士课程项目",
    team: "三人研究生团队",
    role: "核心成员，负责研究综合、任务建模与评估分析",
    contribution: [
      "将九次情境研究综合为三类行为 Persona 和两套任务模型。",
      "参与两套竞争概念与可运行高保真原型的设计。",
      "设计并分析两轮可用性研究，综合任务数据、SUS、UEQ 与定性证据。",
    ],
    methods: ["半结构化访谈", "回溯式情境走查", "Persona 与任务分析", "对比可用性测试", "Think-aloud", "SUS 与 UEQ"],
    tools: ["Figma", "React 与 TypeScript", "Dexie 与 IndexedDB", "Vite PWA"],
    challenge: "反思既私密又敏感；人们需要低摩擦的记录方式，却可能因为习惯中断、隐私顾虑或不愿重温负面内容而停止。",
    approach: "团队研究真实反思习惯，对比移动花园与平板档案两种心智模型，并在第二轮研究中评估可运行的移动 PWA。",
    outcome: "完成离线优先的可运行原型和较强的短任务可用性证据，同时形成隐私、保存反馈、检索与可靠性的改进清单。",
    narrative: {
      hidden: "碎片化记录、脆弱的习惯以及重新阅读负面内容的心理负担。",
      madeVisible: "每条记录成为一株植物，并与原始文字、语音或照片及日期连接。",
      decision: "保留花园隐喻，但不宣称自动情绪理解，并加强隐私、检索和保存反馈。",
    },
    evidence: [
      { id: "contextual-research", label: "情境研究", value: "9 次", interpretation: "隐私、习惯中断和情绪回顾比空白页焦虑更重要。" },
      { id: "lofi-study", label: "低保真对比研究", value: "7 人 · 任务完成率 100%", interpretation: "移动花园更符合即时记录与轻量反馈的预期。" },
      { id: "hifi-study", label: "高保真可用性研究", value: "8 人 · SUS 90.94", interpretation: "两项任务均完成，但隐私说明、保存反馈和可靠性仍需改进。" },
    ],
    sections: [
      { id: "research", eyebrow: "研究决策", title: "在不越界的前提下研究私密行为", summary: "回溯式走查帮助团队理解情境，同时尊重参与者的情绪与隐私边界。", paragraphs: ["我们没有在人们记录敏感内容时进行观察，而是邀请他们重构最近一次反思经历。九次研究反复出现的矛盾并非缺少提示，而是隐私、习惯容易中断，以及重新打开未消化记录的情绪成本；这些发现决定了记录与回顾模型。"], evidence: ["contextual-research"], media: ["research-to-design"] },
      { id: "concepts", eyebrow: "竞争概念", title: "即时释放，还是结构化归档？", summary: "两套原型检验不同产品假设，而不只是比较视觉风格。", paragraphs: ["移动花园优先满足即时记录和轻量情绪反馈，平板档案则强调结构化的多媒体回顾。七名参与者完成两套概念的任务后，花园更符合当下记录的需要，因此团队选择推进这一心智模型，而不是强行合并两种相互冲突的体验。"], evidence: ["lofi-study"], media: ["lofi-comparison"] },
      { id: "validation", eyebrow: "功能原型", title: "验证隐喻，但不夸大结果", summary: "第二轮研究支持可用性和吸引力，不等同于心理健康效果或自动情绪理解。", paragraphs: ["离线优先的可运行 PWA 让八名参与者测试真实的保存和检索流程。SUS 与任务完成支持短任务可用性，同时也暴露了隐私措辞、保存确认和可靠性风险；这些结果不能证明长期幸福感，也不能支持 AI 情绪理解的主张。"], evidence: ["hifi-study"], media: ["garden", "validation"] },
    ],
    limitations: ["研究周期较短，没有测量长期习惯形成或幸福感。", "AI 情绪分析尚未启用；当前植物为随机分配。", "界面中的情绪标签是测试固定内容，不是自动推断结果。"],
    nextSteps: ["与目标用户开展两到四周日记研究。", "加强隐私说明、保存确认与内容检索。", "未来若加入 AI，需要单独评估错误、越界与用户控制。"],
    mediaText: {
      garden: { alt: "Mind Garden 界面：木质花坛中生长着三条花朵记录。" },
      "research-to-design": { alt: "记录、隐私与回顾相关研究发现到设计响应的映射。" },
      "lofi-comparison": { alt: "移动花园与平板多媒体档案两套低保真概念对比。" },
      validation: { alt: "高保真可用性结果与待改进问题摘要。" },
    },
    seo: { title: "Mind Garden｜反思与日记体验案例", description: "一个将个人记录转化为可回顾花园的研究驱动型移动日记案例。" },
  },
  "workflow-intelligence": {
    title: "Workflow Intelligence",
    subtitle: "跨系统企业流程分析平台",
    eyebrow: "产品策略 · 数据体验",
    summary: "一套将多个业务系统中的流程时效统一呈现，并从管理趋势下钻到具体流程、节点和组织原因的分析平台。",
    capabilities: ["需求研究", "数据产品设计", "交付管理"],
    period: "2021–2022",
    context: "企业客户交付项目",
    team: "客户业务与数字化团队，以及数据、报表、设计和测试成员",
    role: "需求研究、方案设计、交付协调、数据验证与试运行支持",
    contribution: [
      "访谈总部、区域和城市公司的关键用户，梳理流程分析与决策需求。",
      "定义指标、维度、下钻路径与权限规则。",
      "协调交付，并将页面结果与源系统和线下报表逐项验证。",
    ],
    methods: ["利益相关者访谈", "指标定义", "数据探查", "原型迭代", "功能与数据验证", "试运行"],
    tools: ["FineBI 与 FineReport", "SQL 与数据仓库建模", "问题与交付管理"],
    challenge: "流程数据分散在多个业务系统，指标口径不一致，静态报表能显示延迟，却难以定位到流程、节点或组织原因。",
    approach: "团队先统一指标语义，再设计分析页面；建立从集团趋势到流程和审批节点的逐级下钻，并将组织映射与权限从分析查询中分离。",
    outcome: "上线覆盖总览、流程明细、个人分析、管理配置与月度信息推送的生产分析平台。",
    narrative: {
      hidden: "流程时效、协同摩擦和指标不一致分散在多个系统与组织层级中。",
      madeVisible: "统一指标，并从集团趋势逐级下钻到具体流程和审批节点。",
      decision: "从割裂报表转向可追溯诊断和有针对性的管理行动。",
    },
    evidence: [
      { id: "metric-system", label: "指标规格", value: "28 项分析指标", interpretation: "统一定义使后续界面与数据验证决策可追溯。" },
      { id: "release-scope", label: "上线范围", value: "16 项分析与配置内容", interpretation: "平台同时覆盖看板、明细、配置和信息推送。" },
      { id: "validation", label: "归档测试证据", value: "52/52 用例通过 · 13/13 缺陷验证关闭", interpretation: "功能、数据、易用性与兼容性检查支持试运行。" },
    ],
    sections: [
      { id: "metrics", eyebrow: "首要原则", title: "先统一指标语言，再设计看板", summary: "漂亮的界面无法解决起始时间、组织边界或计算逻辑之间的冲突。", paragraphs: ["利益相关者访谈显示，不同团队对同一流程问题使用了不同的起始时间、组织映射和计算规则。因此，28 项指标规格本身就是产品决策：只有定义达成一致并可追溯，后续可视化比较才值得信任。"], evidence: ["metric-system"], media: ["overview"] },
      { id: "diagnosis", eyebrow: "信息架构", title: "连接管理概览与问题诊断", summary: "逐级下钻让不同角色从趋势定位到导致延迟的流程、节点或人员。", paragraphs: ["信息架构需要平衡两种经常冲突的需求：管理者快速扫描整体表现，以及业务人员追踪到具体原因。受权限控制的逐级下钻把集团趋势连接到流程、审批节点和个人分析，同时避免所有角色看到所有层级。"], evidence: ["release-scope"], media: ["individual-analysis"] },
      { id: "validation", eyebrow: "交付闭环", title: "让数据结果真正进入使用场景", summary: "问题只有在修复结果与源数据核对并通过试运行流程后才会关闭。", paragraphs: ["仅通过界面验收并不足够。结果需要与源系统及线下报表核对，缺陷则保持开启，直到修复后的数据与行为重新验证完成；归档的 52 个通过用例与 13 个已验证修复说明的是上线准备度，而非个人独立完成。"], evidence: ["validation"], media: [] },
    ],
    limitations: ["客户名称、业务标签和真实数值必须保持匿名。", "项目由跨职能团队共同交付，不能表述为个人独立完成。"],
    nextSteps: ["补充连接数据源、指标、分析页面和管理决策的系统图。", "在公开材料中继续使用重构界面与合成数据。"],
    mediaText: {
      overview: { alt: "匿名化流程绩效总览，使用合成标签与数值。", caption: "公开重构图：保留分析结构，替换客户信息。" },
      "individual-analysis": { alt: "匿名化个人流程效率分析，使用合成标签与数值。", caption: "公开重构图：保留原有分析关系。" },
    },
    seo: { title: "Workflow Intelligence｜企业数据体验案例", description: "一个将割裂流程数据连接到可追溯管理决策的企业分析案例。" },
  },
  "evidence-over-instinct": {
    title: "Evidence over Instinct",
    subtitle: "不显著结果究竟说明了什么",
    eyebrow: "量化用户研究 · 实验设计",
    summary: "一项随机移动结账实验，展示简单任务、极端观测和低统计功效为何会让“没有差异”成为不安全的设计结论。",
    capabilities: ["研究问题定义", "实验设计", "数据分析"],
    period: "2026 年 4–6 月",
    context: "交互系统评估课程项目",
    team: "三人研究生团队",
    role: "负责研究问题、实验设计与数据分析",
    contribution: ["将界面偏好转化为可检验研究问题。", "定义随机组间实验、条件、控制变量和指标。", "分析完成率、时间与点击数据，包括敏感性与功效分析。"],
    methods: ["随机组间实验", "Wilcoxon 秩和检验", "Welch t 检验", "效应量与敏感性分析", "统计功效分析"],
    tools: ["R", "Node.js 与 Express", "SQLite", "HTML、CSS 与 JavaScript"],
    challenge: "产品团队经常把不显著结果理解为两个界面等价，即使任务和样本根本无法检测有意义的差异。",
    approach: "团队保持字段、产品、视觉和自动填充一致，随机分配单页与三步结账条件，并用稳健分析和敏感性分析检查完成率、时间与点击。",
    outcome: "试点无法回答哪种方案更优，却成功揭示任务、样本和指标设计的弱点，并验证了实验流程。",
    narrative: {
      hidden: "一个 p 值背后的不确定性，以及天花板效应、异常值和低统计功效的影响。",
      madeVisible: "将中位数、极端会话、效应量反转和实际功效组织为一条证据链。",
      decision: "不宣布胜者或等价；重新设计任务，并为下一轮实验配置足够样本。",
    },
    evidence: [
      { id: "sample", label: "有效会话", value: "38 次 · 单页 18 · 三步 20", interpretation: "每个条件只有 18–20 次有效会话。" },
      { id: "completion", label: "完成率", value: "两组均为 100%", interpretation: "天花板效应使计划中的完成率比较失效。" },
      { id: "time", label: "完成时间", value: "中位数 26.41 秒 vs 22.68 秒 · p=.965", interpretation: "典型表现接近，但两次超长会话显著扭曲均值。" },
      { id: "power", label: "实际功效", value: "约 0.27", interpretation: "试点无法证明等价；检测中等效应约需每组 64 人。" },
    ],
    sections: [
      { id: "experiment", eyebrow: "实验", title: "把偏好转化为受控比较", summary: "随机分配与一致内容将差异聚焦在单页和三步信息架构。", paragraphs: ["团队保持商品、字段、视觉样式与自动填充一致，并在服务器端随机分配会话，使比较聚焦于信息架构。我的职责是定义研究问题、控制变量、指标与分析方案；实验网站由团队成员协作实现。"], evidence: ["sample"], media: ["experiment-design", "one-page", "three-step-contact", "three-step-payment"] },
      { id: "interpretation", eyebrow: "解释", title: "缺少证据，不等于证明等价", summary: "完成率天花板、异常值敏感效应和低功效限制了数据能够支持的结论。", paragraphs: ["两组完成率均为 100%，两次异常长会话改变了平均效应的方向，而实际统计功效只有约 0.27。因此 Wilcoxon p=.965 只能说明试点没有检测到差异，不能证明两种设计等价。"], evidence: ["completion", "time", "power"], media: ["evidence-ladder"] },
      { id: "decision", eyebrow: "决策", title: "把这轮研究视为试点", summary: "下一轮需要更真实的任务、预注册规则和更大样本。", paragraphs: ["有依据的产品决定是不宣布胜者，而是用本轮结果改进研究设计。后续实验应加入真实决策成本，预注册排除与异常值规则，并根据事前功效分析招募足够样本。"], evidence: [], media: ["three-step-review"] },
    ],
    limitations: ["任务过于简单，无法检验完成率差异。", "小规模便利样本功效不足，也不能代表更广泛消费者。", "远程无监督环境允许中断，可能夸大完成时间。"],
    nextSteps: ["先进行功效分析并扩大样本。", "加入真实决策成本与参与度检查。", "预注册排除标准和异常值处理规则。"],
    mediaText: {
      "experiment-design": { alt: "内容一致、随机分配到两种界面条件的结账实验设计。" },
      "evidence-ladder": { alt: "从天花板效应、异常值敏感性和低功效推导到结论不确定。" },
      "one-page": { alt: "实验中的单页移动结账条件。" },
      "three-step-contact": { alt: "三步移动结账中的联系与配送步骤。" },
      "three-step-payment": { alt: "三步移动结账中的支付步骤。" },
      "three-step-review": { alt: "三步移动结账中的复核与确认步骤。" },
    },
    seo: { title: "Evidence over Instinct｜量化 UX 实验", description: "一个说明不显著结果为何不能证明界面等价的移动结账实验。" },
  },
};

export function getLocalizedProject(project: Project, locale: Locale): ProjectData {
  if (locale === "en") return project.data;

  const translation = projectZh[project.id];
  if (!translation) return project.data;

  return {
    ...project.data,
    ...translation,
    media: project.data.media.map((item) => ({
      ...item,
      ...(translation.mediaText?.[item.id] ?? {}),
    })),
  };
}

export function homePath(locale: Locale): string {
  return locale === "zh" ? "/zh/" : "/";
}

export function projectPath(id: string, locale: Locale): string {
  return locale === "zh" ? `/zh/work/${id}/` : `/work/${id}/`;
}

export function alternatePath(pathname: string, locale: Locale): string {
  if (locale === "zh") return pathname.replace(/^\/zh/, "") || "/";
  return pathname === "/" || pathname === "/design-review-demo/" ? "/zh/" : `/zh${pathname}`;
}
