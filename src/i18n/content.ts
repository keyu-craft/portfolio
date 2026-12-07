import type { CollectionEntry } from "astro:content";

export type Locale = "en" | "zh";

/** Chinese pages still build, but stay hidden (no switch, no hreflang, noindex) until the translation is ready. */
export const chineseEnabled = false;
export type Project = CollectionEntry<"projects">;
export type ProjectData = Project["data"];

type ProjectTranslation = Pick<
  ProjectData,
  | "title"
  | "subtitle"
  | "eyebrow"
  | "summary"
  | "teaser"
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
      description: "Keyu Liu bridges human-centred UX research, product design and enterprise project delivery to turn complex workflows and analytics tools into clear, trustworthy experiences.",
      eyebrow: "Product designer & UX researcher",
      statement: "Better decisions begin by looking beneath the surface.",
      lead: "I turn complex enterprise systems into tools people can understand and trust.",
      availability: "Available from mid-January 2027 for an internship or Master’s thesis, anywhere in Europe.",
      availabilityFacts: ["Available from mid-January 2027", "Internship or Master’s thesis", "Anywhere in Europe"],
      diverHello: "Hi, I’m Keyu",
      credentials: [
        { years: "2016 to 2020", role: "B.Sc. Information Management and Information Systems", place: "Dalian University of Technology" },
        { years: "2020 to 2024", role: "Project manager, enterprise analytics (PMP)", place: "FanRuan Software" },
        { years: "2025 to 2027", role: "M.Sc. Human-Computer Interaction and Design", place: "EIT Digital double degree, KTH Sweden and UPM Spain" },
      ],
      downloadCv: "CV",
      downloadPortfolio: "Portfolio PDF",
      portfolioLink: "Portfolio",
      emailLabel: "Email Keyu Liu",
      linkedinLabel: "LinkedIn profile",
      dive: "Scroll to the work",
      surface: "Surface",
      nowViewing: "Now viewing",
      pause: "Pause motion",
      play: "Play motion",
      diveSite: "Dive site",
      question: "The hidden friction",
      contribution: "My role",
      decision: "Key outcome",
      explore: "Read the case study",
      ongoing: "Ongoing",
      ongoingEyebrow: "In Progress · Working Notes",
      ongoingTitle: "Ongoing explorations",
      ongoingNote: "Projects I am building and testing right now, with progress notes inside.",
      ongoingLatest: "Latest",
      ongoingRead: "Read progress notes",
      about: "About",
      aboutTitle: "Who I am",
      aboutMore: "More about me",
      meetNav: "Contact",
      backToTop: "Back to the surface",
      deeperNav: "More work",
      deeperEyebrow: "Deeper finds",
      deeperTitle: "More projects",
      aboutNote: "I ran enterprise analytics projects for more than three years, then moved into HCI to design for the people inside those systems.",
      aboutItems: [
        {
          title: "Data & human systems",
          body: "Before sketching interfaces or dashboards, I trace where user habits, business rules and fragmented data actually collide.",
        },
        {
          title: "Research to production",
          body: "30+ enterprise BI projects, PMP governance and hands-on UX research let me speak fluently across executives, designers and engineers.",
        },
        {
          title: "Calm under depth",
          body: "As an OW and AOW diver, I value methodical observation and composure in complex environments. The ocean is a personal practice, not just a metaphor.",
        },
      ],
      contact: "Contact",
      contactTitle: "Contact",
      contactRole: "Product designer and UX researcher",
      contactAvailability: [
        { label: "Available from", value: "Mid-January 2027" },
        { label: "Looking for", value: "Internship or Master’s thesis, full-time or part-time" },
        { label: "Where", value: "Anywhere in Europe, open to relocate" },
        { label: "Best fit", value: "Product design, UX research, human-AI interaction" },
      ],
      contactMe: "Email me",
      credit: "Custom animated 2D sea illustrations. Diving mask cursor by OpenMoji (CC BY-SA 4.0).",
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
      boundaries: "Scope & boundaries",
      boundariesTitle: "Honest boundaries of this work.",
      next: "Next step",
      nextTitle: "What I would test next.",
      previous: "Previous case",
      nextCase: "Next case",
      allProjects: "All projects",
      returnOverview: "Return to overview",
      readingPath: "Case study chapters",
    },
    about: {
      title: "About Keyu Liu",
      description: "Keyu Liu, product designer and UX researcher: background, work, education and life off the clock.",
      name: "Keyu Liu",
      intro: [
        "I’m Keyu, a product designer and UX researcher in the 28DIGITAL (formerly EIT Digital) HCI master’s programme, now at KTH in Stockholm after a first year at UPM in Madrid.",
        "Before that I spent more than three years as a project manager for enterprise analytics at FanRuan, shipping dashboards and data products that large companies use every day. I want to work on how AI changes complex systems at work, and test whether it really helps the people inside them.",
      ],
      contactTitle: "CV and contact",
      resume: "CV",
      portfolio: "Portfolio",
      open: "Open",
      download: "Download",
      email: "Email",
      copyEmail: "Copy email address",
      copied: "Copied",
      linkedin: "LinkedIn",
      workTitle: "Work",
      educationTitle: "Education",
      work: [
        { org: "FanRuan Software", role: "Project manager, enterprise analytics", years: "2020–2024", logo: "/images/logos/fanruan.png" },
        { org: "DiDi International", role: "Quality and analytics intern, Australia launch", years: "2018–2019", logo: "/images/logos/didi.png" },
      ],
      education: [
        { org: "28DIGITAL Master School (formerly EIT Digital)", role: "Human-Computer Interaction and Design master’s programme", years: "2025–2027", logo: "/images/logos/28digital.png" },
        { org: "KTH Royal Institute of Technology", role: "M.Sc. Human-Computer Interaction and Design, year 2", years: "2026–2027", logo: "/images/logos/kth.png" },
        { org: "Universidad Politécnica de Madrid", role: "M.Sc. Human-Computer Interaction and Design, year 1", years: "2025–2026", logo: "/images/logos/upm.png" },
        { org: "Dalian University of Technology", role: "B.Sc. Information Management and Information Systems", years: "2016–2020", logo: "/images/logos/dut.png" },
      ],
      photosTitle: "Off the clock",
      photoFilter: "Show photos by topic",
      photoGroups: [
        { id: "all", label: "All" },
        { id: "sport", label: "Sport" },
        { id: "travel", label: "Travel" },
        { id: "campus", label: "Campus" },
      ],
      photos: [
        { src: "/images/about/diving.jpg", group: "sport", pos: "50% 50%", caption: "Diving × Bohol, Philippines", alt: "Keyu scuba diving off Bohol beside a deep blue reef wall, bubbles rising above." },
        { src: "/images/about/camino.jpg", group: "travel", pos: "50% 60%", caption: "Finishing the Camino de Santiago", alt: "Keyu sitting in front of Santiago de Compostela Cathedral with a backpack and a pilgrim certificate." },
        { src: "/images/about/frisbee-team.jpg", group: "sport", pos: "72% 50%", caption: "Ultimate frisbee team × Malmö", alt: "Selfie of Keyu and ultimate frisbee teammates sitting on an indoor pitch." },
        { src: "/images/about/highway-1.jpg", group: "travel", pos: "50% 50%", caption: "Road trip × California Highway 1", alt: "Keyu standing above the Big Sur coastline in California." },
        { src: "/images/about/kth-welcome.jpg", group: "campus", pos: "50% 45%", caption: "KTH welcome party × Stockholm", alt: "Keyu on a rooftop terrace in Stockholm at sunset, holding a glass." },
        { src: "/images/about/valencia.jpg", group: "travel", pos: "68% 50%", caption: "Cycling × Valencia", alt: "Keyu with a bicycle in front of the white curved opera house in Valencia." },
        { src: "/images/about/frisbee.jpg", group: "sport", pos: "50% 50%", caption: "Throwing a frisbee in the woods", alt: "Keyu holding up a pink frisbee on a forest path." },
        { src: "/images/about/eit-kickoff.jpg", group: "campus", pos: "50% 55%", caption: "EIT Digital opening ceremony", alt: "Keyu with EIT Digital classmates in front of a pink event backdrop." },
        { src: "/images/about/gym.jpg", group: "sport", pos: "50% 50%", caption: "Gym days in Stockholm", alt: "Keyu taking a mirror photo in a gym." },
        { src: "/images/about/beach.jpg", group: "travel", pos: "50% 55%", caption: "Beach days × Maldives", alt: "Keyu in a yellow dress walking in clear shallow sea water in the Maldives." },
      ],
      nextPhoto: "Next photo",
      photoPending: "Photo to add",
      backToWork: "Back to the work",
    },
  },
  zh: {
    lang: "zh-CN",
    localeName: "简体中文",
    switchLabel: "EN",
    nav: { work: "项目", about: "关于我", contact: "联系我" },
    home: {
      title: "刘可钰｜潜入表象之下，看见真实问题",
      description: "刘可钰连接以人为本的 UX 研究、产品设计与企业级项目交付，把复杂业务流程与分析工具转化为清晰、直观且值得信赖的产品体验。",
      eyebrow: "产品设计 · UX 研究",
      statement: "更好的决策，始于看见表象之下的问题。",
      lead: "我把复杂的企业系统，变成人们看得懂、信得过的工具。",
      availability: "2027 年 1 月中旬起可入职，寻找实习或硕士毕设机会，欧洲任意城市均可。",
      availabilityFacts: ["2027 年 1 月中旬起可入职", "实习或硕士毕设", "欧洲任意城市"],
      diverHello: "你好，我是可钰",
      credentials: [
        { years: "2016 至 2020", role: "信息管理与信息系统 理学学士", place: "大连理工大学" },
        { years: "2020 至 2024", role: "企业数据分析项目经理（PMP）", place: "帆软软件" },
        { years: "2025 至 2027", role: "人机交互与设计硕士", place: "EIT Digital 双学位，KTH 瑞典与 UPM 西班牙" },
      ],
      downloadCv: "简历",
      downloadPortfolio: "作品集 PDF",
      portfolioLink: "作品集",
      emailLabel: "发送邮件给刘可钰",
      linkedinLabel: "访问 LinkedIn 主页",
      dive: "向下查看项目",
      surface: "水面",
      nowViewing: "当前章节",
      pause: "暂停动画",
      play: "播放动画",
      diveSite: "潜点",
      question: "表象之下",
      contribution: "我的角色",
      decision: "核心成果",
      explore: "阅读完整案例",
      ongoing: "进行中",
      ongoingEyebrow: "正在探索 · 阶段进展",
      ongoingTitle: "进行中的项目",
      ongoingNote: "我正在做、正在测试的项目，点进去可以看阶段进展。",
      ongoingLatest: "最新动态",
      ongoingRead: "查看进展笔记",
      about: "关于我",
      aboutTitle: "我是谁",
      aboutMore: "了解更多关于我",
      meetNav: "联系我",
      backToTop: "回到水面",
      deeperNav: "更多项目",
      deeperEyebrow: "更深处的发现",
      deeperTitle: "更多项目",
      aboutNote: "我做了三年多企业数据分析项目，之后转向人机交互，为系统里真正使用它的人做设计。",
      aboutItems: [
        {
          title: "数据与人的交汇处",
          body: "在画界面或做看板之前，我习惯先沿着用户行为、业务规则和底层数据找出真正的卡点。",
        },
        {
          title: "从研究到落地交付",
          body: "30+ 个企业数字化项目、PMP 全周期治理与多轮可用性研究，让我能在业务方、设计师和工程师之间顺畅推进落地。",
        },
        {
          title: "深潜中的冷静观察",
          body: "OW 与 AOW 潜水经历让我习惯在复杂环境中保持专注与克制，海洋对我而言是真实的个人实践，而不只是视觉隐喻。",
        },
      ],
      contact: "联系我",
      contactTitle: "联系我",
      contactRole: "产品设计师与 UX 研究员",
      contactAvailability: [
        { label: "可入职时间", value: "2027 年 1 月中旬起" },
        { label: "目标机会", value: "实习或硕士毕设，全职或兼职均可" },
        { label: "工作地点", value: "欧洲任意城市，接受搬迁" },
        { label: "擅长方向", value: "产品设计、UX 研究、人机与 AI 交互" },
      ],
      contactMe: "发送邮件",
      credit: "2D 动态海洋生物为定制矢量动画；潜水镜光标来自 OpenMoji（CC BY-SA 4.0）。",
    },
    case: {
      back: "返回项目列表",
      brief: "项目速览",
      briefTitle: "30 秒看懂这个项目。",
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
      boundaries: "适用边界",
      boundariesTitle: "这个项目的客观边界。",
      next: "下一步计划",
      nextTitle: "如果继续，我会验证什么。",
      previous: "上一个项目",
      nextCase: "下一个项目",
      allProjects: "全部项目",
      returnOverview: "返回项目概览",
      readingPath: "案例章节导航",
    },
    about: {
      title: "关于刘可钰",
      description: "刘可钰，产品设计与 UX 研究：工作、教育经历，以及工作之外的生活。",
      name: "刘可钰",
      intro: [
        "我是刘可钰，正在读 28DIGITAL（原 EIT Digital）人机交互双学位硕士，第一年在马德里理工大学（UPM），现在在斯德哥尔摩的 KTH。",
        "在这之前，我在帆软做了三年多企业数据分析项目经理，交付的看板和数据产品被大型企业每天使用。接下来我想研究 AI 如何改变工作中的复杂系统，并验证它是否真的帮到了身处其中的人。",
      ],
      contactTitle: "简历与联系方式",
      resume: "简历",
      portfolio: "作品集",
      open: "打开",
      download: "下载",
      email: "邮件",
      copyEmail: "复制邮箱地址",
      copied: "已复制",
      linkedin: "LinkedIn",
      workTitle: "工作经历",
      educationTitle: "教育经历",
      work: [
        { org: "帆软软件", role: "企业数据分析项目经理", years: "2020–2024", logo: "/images/logos/fanruan.png" },
        { org: "滴滴国际化", role: "质量与数据分析实习生，澳洲上线", years: "2018–2019", logo: "/images/logos/didi.png" },
      ],
      education: [
        { org: "28DIGITAL 硕士学院（原 EIT Digital）", role: "人机交互与设计硕士项目", years: "2025–2027", logo: "/images/logos/28digital.png" },
        { org: "瑞典皇家理工学院（KTH）", role: "人机交互与设计硕士，第二年", years: "2026–2027", logo: "/images/logos/kth.png" },
        { org: "马德里理工大学（UPM）", role: "人机交互与设计硕士，第一年", years: "2025–2026", logo: "/images/logos/upm.png" },
        { org: "大连理工大学", role: "信息管理与信息系统 理学学士", years: "2016–2020", logo: "/images/logos/dut.png" },
      ],
      photosTitle: "工作之外",
      photoFilter: "按主题查看照片",
      photoGroups: [
        { id: "all", label: "全部" },
        { id: "sport", label: "运动" },
        { id: "travel", label: "旅行" },
        { id: "campus", label: "校园" },
      ],
      photos: [
        { src: "/images/about/diving.jpg", group: "sport", pos: "50% 50%", caption: "潜水 × 菲律宾薄荷岛", alt: "可钰在菲律宾薄荷岛的深蓝色礁壁旁潜水，头顶有气泡上升。" },
        { src: "/images/about/camino.jpg", group: "travel", pos: "50% 60%", caption: "走完西班牙朝圣之路", alt: "可钰背着背包、拿着朝圣证书，坐在圣地亚哥大教堂前。" },
        { src: "/images/about/frisbee-team.jpg", group: "sport", pos: "72% 50%", caption: "飞盘队 × 马尔默", alt: "可钰和飞盘队友在室内场地上的合影自拍。" },
        { src: "/images/about/highway-1.jpg", group: "travel", pos: "50% 50%", caption: "自驾美国 1 号公路", alt: "可钰站在加州大苏尔的海岸线上方。" },
        { src: "/images/about/kth-welcome.jpg", group: "campus", pos: "50% 45%", caption: "KTH 迎新晚会 × 斯德哥尔摩", alt: "日落时分，可钰在斯德哥尔摩的屋顶露台上举着酒杯。" },
        { src: "/images/about/valencia.jpg", group: "travel", pos: "68% 50%", caption: "骑行 × 瓦伦西亚", alt: "可钰推着自行车，站在瓦伦西亚白色弧形歌剧院前。" },
        { src: "/images/about/frisbee.jpg", group: "sport", pos: "50% 50%", caption: "林间飞盘", alt: "可钰在林间小路上举着粉色飞盘。" },
        { src: "/images/about/eit-kickoff.jpg", group: "campus", pos: "50% 55%", caption: "EIT Digital 开学典礼", alt: "可钰和 EIT Digital 同学在粉色背景板前合影。" },
        { src: "/images/about/gym.jpg", group: "sport", pos: "50% 50%", caption: "在斯德哥尔摩健身", alt: "可钰在健身房对镜自拍。" },
        { src: "/images/about/beach.jpg", group: "travel", pos: "50% 55%", caption: "海边度假 × 马尔代夫", alt: "可钰穿着黄色连衣裙走在马尔代夫清澈的浅海里。" },
      ],
      nextPhoto: "下一张照片",
      photoPending: "照片待添加",
      backToWork: "回到项目",
    },
  },
} as const;

const projectZh: Record<string, ProjectTranslation> = {
  "workflow-intelligence": {
    title: "Workflow Intelligence",
    subtitle: "把分散在 ERP 与 BPM 中的审批日志，转化为可追溯的流程决策平台",
    eyebrow: "企业数据产品 · PMP 交付",
    summary: "一套打通 ERP、BPM 与 HR 主数据的企业级流程分析平台，串联「权责线上化 → 审批执行 → 数据分析」全生命周期闭环，通过 PC 端 5 级下钻看板与移动端月度审批小结，帮助组织真正区分“流程设计低效”与“个人负荷过重”。",
    teaser: "统一大企业分散的审批记录，帮管理者查清流程卡顿源于冗余步骤还是人员过载。",
    capabilities: ["需求研究", "数据产品设计", "项目交付"],
    period: "2021 年 8 月 – 2022 年 12 月",
    context: "企业客户交付项目（帆软软件）",
    team: "客户运营与数字化团队，以及数据、BI、UI 与测试工程师",
    role: "产品与交付负责人，主导多层级调研、28 项 KPI 规格、架构与数据血缘对齐及端到端数据对账",
    contribution: [
      "访谈总部、区域与城市公司关键用户，将 8 项核心业务需求结构化收敛为 6 个 PC 与移动端数据应用。",
      "统一冲突的统计起点与组织映射口径，沉淀 28 项标准化 KPI 规格及跨系统主数据映射规则。",
      "设计 5 级渐进式下钻体验，协同数仓团队梳理并调度 16 条 ODS → DWD → ADS 数据链路。",
      "主导源日志到界面的端到端对账、试运行易读性迭代及 BPM 单点登录集成，彻底取代手工月报汇总。",
    ],
    methods: ["利益相关者访谈", "指标语义建模", "数据血缘与调度", "分级权限治理", "源数据到界面对账", "分期试运行"],
    tools: ["FineBI 与 FineReport", "企业数据湖（DAYU / Hive）", "SQL 与 ETL 映射", "BPM 单点登录集成"],
    challenge: "审批记录散落在互不相通的 ERP 与 BPM 系统中，缺乏统一主数据。过去每月手工导数拼 Excel，即使平均耗时超 80 小时，也分不清是节点冗余还是个人审批负荷过重。",
    approach: "打通权责、审批与数据中心闭环，通过 16 条调度链路统一 28 项 KPI，并将分角色 PC 下钻看板与移动端月度主动推送结合。",
    outcome: "上线覆盖 16 条数据链路与 6 大核心应用的生产平台，取代手工月报，一期按期交付获客户正式表扬。",
    narrative: {
      hidden: "分散在 ERP 与 BPM 中的审批阻塞、冗余节点与冲突的统计口径。",
      madeVisible: "28 项标准化 KPI、16 条调度数据链路与 5 级下钻，把集团趋势连到具体节点与移动端月度小结。",
      decision: "先统一指标语义与跨系统主数据，再通过 PC 5 级下钻与移动端推送拆解“流程低效”与“个人负荷”。",
    },
    evidence: [
      { id: "metric-system", label: "标准化 KPI", value: "28 项", interpretation: "在视觉设计前先统一效率、质量与数量三类口径，消除跨部门争议。" },
      { id: "pipelines", label: "生产调度链路", value: "16 条", interpretation: "15 条每日 05:00 批处理支撑 PC 端 T+1 查询，1 条每月 1 日 05:15 汇总推送移动端。" },
      { id: "drill-down", label: "渐进式下钻", value: "5 级穿透", interpretation: "集团 → 区域/城市 → 部门 → 个人 → 审批节点，按工号 UID 绑定行级权限。" },
    ],
    sections: [
      {
        id: "problem",
        eyebrow: "问题背景",
        title: "核心痛点：只看平均耗时，分不清是“流程的问题”还是“人的问题”",
        summary: "手工月报能看到平均审批超时，却无法追责到具体冗余节点或过载岗位。",
        paragraphs: [
          "在一家拥有数万名员工的多区域大型企业里，日常审批散落在互不相通的 ERP 与 BPM 系统中，且缺乏统一主数据。员工和领导每天耗费大量时间机械点击，甚至要在聊天群里反复追问进度。",
          "改造前，业务分析师只能每个月手动从各系统导数、用 Excel 拼出“集团 → 子公司”的静态月报。当某月单条流程平均耗时突破 80 小时时，管理层依然无法判断根因：到底是流程节点设计冗长、跨系统重复审批，还是某些关键审批人负荷过重？",
        ],
        bullets: [
          "宏观感知：让个人、组织与业务模块随时掌握审批效率脉搏，不再苦等月末手工通报。",
          "多维洞察：支持按主题多维度逐层穿透，辅助各单位自纠自查定位具体阻塞节点。",
          "赋能管理：按事项类型动态调整审批时效规范，精准识别并精简低效流程。",
          "数据触达：通过移动端主动推送月度审批小结，大幅降低管理层看数门槛。",
        ],
        evidence: [],
        media: [],
      },
      {
        id: "requirements",
        eyebrow: "用户与需求",
        title: "用户画像与业务需求拆解",
        summary: "三类核心用户面对同一套审批数据，需要截然不同的阅读入口与颗粒度。",
        paragraphs: [
          "通过对总部运营、区域/城市公司运营和高频审批领导的调研，我们把分散的诉求收敛为 8 条明确业务需求，并一一映射到 6 个生产级数据应用，确保每个界面都有清晰的使用场景。",
        ],
        table: {
          headers: ["核心业务需求", "主要用户", "对应数据应用"],
          rows: [
            ["自动晾晒关键指标，支持同级单位横向对比", "总部流程分析师", "综合效率分析看板"],
            ["按事务与业务模块分类对比关键时效指标", "总部与各业务条线", "综合效率 & 业务模块明细"],
            ["各单位流程超时可溯源，逐级下钻至单条明细", "区域/城市运营人员", "审批效率明细（各单位）"],
            ["明细报表可导出，直接支撑每月 OA 发文总结", "总部与区域运营", "审批效率明细导出"],
            ["分析领导各个审批角色的负荷，助力减负授权", "高频审批领导与运营", "个人效率与审批负荷分析"],
            ["个人查看审批效率与高峰时段，实现自纠自查", "一线审批人", "个人行为分析看板"],
            ["降低查阅门槛，定时便捷触达单位负责人", "单位负责人与高管", "移动端月度审批小结推送"],
          ],
          caption: "来源：用户培训手册核心需求蓝图——将业务痛点直接对应到 6 类数据产品。",
        },
        evidence: [],
        media: [],
      },
      {
        id: "architecture",
        eyebrow: "技术架构与决策",
        title: "四层技术架构与三个关键权衡",
        summary: "用清晰解耦的四层架构，打通源系统日志、数据湖治理、指标语义与双端单点登录。",
        paragraphs: [
          "我们没有直接在业务库上堆砌零散报表，而是将平台划分为四个解耦层级：源系统层（ERP、BPM 与 UIS 身份系统）、数据湖与治理层（STG → ODS → DWD → ADS 及主数据/权限控制）、应用语义层（3 大指标支柱 + 6 大分析能力），以及绑定工号 UID 单点登录的 PC 与移动端展现层。",
        ],
        bullets: [
          "先锁 28 项指标口径，再画可视化：调研暴露出各单位对起始时间与组织边界的理解冲突。把指标语义和共享主数据作为首要产品决策锁死，图表对比才真正可信。",
          "5 级下钻 + 分级权限，把“事”与“人”拆开：通过目录权限与行级数据权限隔离，既支持管理层定位流程瓶颈，又避免个人效率数据被越权查看。",
          "绕开老旧 IE 门户，直连 BPM 单点登录：客户原有统一门户基于极低版本 IE 且短期不升级，导致看板渲染极差。通过直接集成进用户每天高频使用的 BPM 审批系统，既缩短工期，又实现了“审批 ↔ 看数”无缝切换。",
        ],
        evidence: [],
        media: ["architecture-diagram"],
      },
      {
        id: "data-flow",
        eyebrow: "数据血缘与调度",
        title: "数据流转血缘与 16 条批处理调度",
        summary: "打通 20 余张 ERP、BPM 与 HR 主数据（MDS）源表，支撑 T+1 每日诊断与月初自动推送。",
        paragraphs: [
          "传统大企业数据落地的最大难点之一，是跨系统缺乏统一主数据——ERP 与 BPM 中的组织树、角色编码和人员主键互不一致。我协同数据工程师梳理了完整血缘映射：将 20 余张 ODS 源表与 HR 主数据（MDS）在 DWD 层清洗为全量一致维度表与增量审批事实表（其中用户审批行为表跨系统融合了 13 张 ERP 与 BPM 源表）。",
          "调度层面共配置 16 条生产作业：15 条每日凌晨 05:00 定时跑批，保证上班前 PC 端 T+1 看板就绪；每月 1 日凌晨 05:15 触发月度汇总任务，聚合上游 5 张 ADS 表（效率、角色、用户、组织、业务系统）生成「月度审批小结表」，自动触发移动端推送。",
        ],
        evidence: [],
        media: ["data-flow-diagram"],
      },
      {
        id: "solution",
        eyebrow: "最终方案",
        title: "双端数据产品方案与真实脱敏界面",
        summary: "4 个交互式 PC 看板、2 类可导出明细报表与 1 套移动端主动推送，形成完整诊断闭环。",
        paragraphs: [
          "每个应用模块都直接回应调研中的真实卡点，让用户能自然地从宏观对标滑向微观归因与被动触达。",
        ],
        features: [
          {
            label: "综合效率分析看板",
            body: "横向晾晒各单位与各业务模块的事项数、单条平均时长、节点耗时及实际/标准节点数对比，一眼定位异常瓶颈单位。",
          },
          {
            label: "个人效率与审批负荷下钻",
            body: "按审批角色、流程类型与事项来源部门拆解个人负荷，帮助管理者识别不合理的挂靠角色与冗余审批环节。",
          },
          {
            label: "审批效率明细导出",
            body: "支持从汇总图直接穿透至单条超时流程明细并按单位/模块导出，直接服务月度 OA 督办发文。",
          },
          {
            label: "移动端月度审批小结",
            body: "每月 1 日自动推送个人卡片——处理总数、高峰时段、最多角色、最多事项与主要来源，零门槛建立数据感知。",
          },
        ],
        evidence: [],
        media: ["individual-analysis", "mobile-digest"],
      },
      {
        id: "validation",
        eyebrow: "验证与成果",
        title: "端到端对账验证与上线成果",
        summary: "跨团队的数据信任，来自逐项源日志核对与试运行期的务实范围治理。",
        paragraphs: [
          "试运行阶段，区域团队对任何与过往手工台账有出入的数字都会保持高度警惕。我们逐项将看板数字与 ERP/BPM 源日志及历史线下 Excel 对账，排查并修复开发与生产环境表结构差异，最终用可追溯证据建立起跨部门数据信任。",
          "针对试运行中暴露的密集柱状图易读性与总计行穿透痛点，我们将高优先级易读性修改纳入一期快速闭环，同时将复杂扩展需求沉淀为二期规划。一期最终按期上线取代手工月报，获客户正式表扬信并促成高层拍板二期立项。",
        ],
        evidence: [],
        media: [],
      },
    ],
    limitations: [
      "所有界面截图与架构图中的客户名称、内部门户名称与子公司标签均已彻底脱敏；4K 原型图中的数值为演示占位数据。",
      "项目由跨职能团队协同交付：本人主导业务调研、28 项指标与权限规格、架构与血缘对齐、数据对账及试运行推进；底层 Hive ETL 脚本由数据工程师协作开发。",
    ],
    nextSteps: [
      "如果今天结合 HCI 训练重做（更早引入轻量化可用性测试）：当时受限于紧工期，密集柱状图和穿透路径的阅读摩擦直到试运行才暴露；现在我会在开发前用可点击原型做 5 人小规模 Think-aloud 测试，提前把信息层级调顺。",
      "如果今天结合 HCI 训练重做（前置心理安全与隐私叙事）：调研中一线团队对“个人效率追踪”天然存在被监控焦虑；现在我会更早把权限透明提示和“聚焦流程减负、而非惩罚个人”的界面文案纳入设计，从源头降低采纳阻力。",
    ],
    mediaText: {
      overview: { alt: "脱敏后的 4K 综合效率分析看板原型图，展示事项数、平均审批时长、趋势图及 U01–U26 同级单位对标。", caption: "综合效率分析看板（4K 原始原型脱敏版，已将子公司名替换为 U01–U26，点击查看高清大图）。" },
      "architecture-diagram": { alt: "四层技术架构图：从 ERP、BPM 与 UIS 源系统经数据湖与 28 项 KPI 语义层到达 PC 看板与移动端推送。", caption: "基于生产架构蓝图翻译与脱敏重绘的四层技术架构图（点击查看高清大图）。" },
      "data-flow-diagram": { alt: "数据血缘与调度流程图：展示 ODS 源表、DWD 维表与增量事实表、15 条每日 05:00 与 1 条每月 05:15 ADS 调度链路。", caption: "基于血缘与调度文档整理的 16 条生产 ETL 数据流程图（点击查看高清大图）。" },
      "individual-analysis": { alt: "脱敏后的 4K 个人效率分析原型图，展示角色流程树、趋势对比及事项来源 Top 部门。", caption: "个人效率与审批负荷分析（4K 原始脱敏原型图，点击查看高清大图）。" },
      "mobile-digest": { alt: "脱敏后的移动端 ERP&BPM 月度审批小结卡片，展示处理总数、高峰时段、最多角色、最多事项与来源。", caption: "每月 1 日自动推送的移动端月度审批小结（真实界面脱敏版，点击查看高清大图）。" },
    },
    seo: { title: "Workflow Intelligence｜企业级流程数据产品案例", description: "打通 ERP、BPM 与 HR 主数据的企业流程分析平台案例，包含四层技术架构、16 条 ETL 血缘调度与双端脱敏真图。" },
  },
  "incentive-sensitivity": {
    title: "经营业绩贡献度与敏感性分析看板",
    subtitle: "面向区域管理层的实时奖金追踪与交互式 What-If 模拟平台",
    eyebrow: "数据可视化 · 可配置分析系统",
    summary: "一套双端企业经营绩效平台，将跨越销售与持有物业的四大交叉奖金体系转化为移动端实时看板与交互式 What-If 敏感性模拟器，并配套 PC 端审计报表与可配置规则后台。",
    teaser: "把复杂线下奖金规则搬到手机与电脑端，支持实时追踪业绩与模拟测算奖金变化。",
    capabilities: ["数据可视化", "业务规则建模", "双端产品设计"],
    period: "2022 年 5 月 – 8 月",
    context: "企业客户交付项目（帆软软件）",
    team: "区域运营管理部及 BI、Informatica ETL 与 Greenplum 数仓工程师",
    role: "项目经理与方案审核人，主导需求调研协调、双端蓝图会签、7 大源系统数据对齐、权限治理与企业移动单点登录落地",
    contribution: [
      "协同大区运营部与一线项目总梳理销售与持有物业四大交叉奖金体系，将复杂的线下规则沉淀为可审计公式与数据字典。",
      "主导双端产品架构拆分：移动端承载 9 个高频决策界面（达成追踪 + What-If 模拟），PC 端承载 7 张审计/排名报表与 3 个后台治理模块。",
      "拉通 7 大业务系统的数据资产视图与 4 条 Informatica ETL 调度流（小时级/天级），完成 Greenplum 与 MySQL 应用层对接。",
      "通过 10 周 5 阶段里程碑推进蓝图确认、系统联调与企业移动 SSO 集成上线，彻底取代手工季度 PPT/Excel 汇报。",
    ],
    methods: ["业务与数据调研", "财务激励规则建模", "双端信息架构", "ETL 血缘与字典对齐", "分级权限治理", "里程碑交付管理"],
    tools: ["FineBI 与 FineReport", "Informatica ETL", "Greenplum 与 MySQL", "企业移动门户 SSO"],
    challenge: "区域奖金规则横跨销售与持有物业四大交叉体系，涉及动态利润、现金流阶段、成本 2 倍奖惩、8 大节点与 NOI/EBITDA 等复杂口径。过去每季度靠人工手工拼 Excel 和 PPT，滞后且无法试算经营动作对奖金的影响。",
    approach: "将四大规则固化为数据资产视图与小时/天级自动化 ETL，把移动端实时模拟与 PC 端审计核算清晰拆分，并将总部易变的业绩兑现系数解耦进后台参数配置层。",
    outcome: "以覆盖 19 个功能模块的双端自助平台取代手工季报，让一线管理者实时感知经营杠杆，同时让系统免受总部政策调整的反复返工。",
    narrative: {
      hidden: "晦涩的多层奖金规则与滞后的季度手工报表，让管理者看不清成本、进度或出租率杠杆如何影响激励结果。",
      madeVisible: "四大奖金池实时达成、3 个移动端交互式 What-If 模拟器，以及与代码解耦的参数配置后台。",
      decision: "在移动端与 PC 端分别服务决策模拟与运营审计，并将易变的总部兑现系数移出硬编码 SQL 放入配置后台。",
    },
    evidence: [
      { id: "bonus-schemes", label: "统一奖金体系", value: "4 大体系", interpretation: "打通销售/持有物业的绩效与效益贡献度计算口径，形成透明可审计规则。" },
      { id: "source-systems", label: "打通源业务系统", value: "7 个系统", interpretation: "串联成本、运营、计划、营销、预算、财务与全周期系统，通过 4 条 Informatica 流程自动取数。" },
      { id: "dual-terminal", label: "双端应用规模", value: "移动 9 屏 · PC 7 表", interpretation: "移动端 6 个达成页 + 3 个 What-If 模拟器，PC 端 4 张明细表 + 3 张排名表 + 3 个后台管理模块。" },
    ],
    sections: [
      {
        id: "problem",
        eyebrow: "问题背景",
        title: "核心痛点：季度手工报表只看后视镜，无法试算当下该推哪个杠杆",
        summary: "当季报汇总出来时季度已经结束了，管理者既看不到实时进度，也算不清提前开业或降本到底值多少绩点。",
        paragraphs: [
          "在一个同时运营销售型住宅和持有型商业（购物中心、写字楼、酒店）的区域集团里，管理层激励横跨四大交叉奖金体系——计算口径涉及签约额、动态利润、现金流回正阶段、成本 2 倍奖惩、开业节点以及开业后 NOI 与 EBITDA。",
          "过去只能靠区域运营部每季度手工从多个系统导数、在 Excel 和 PPT 里汇总汇报。不仅严重滞后，项目总也无法在线回答最实际的经营问题：如果把开业提前一个月、压缩可控成本或提升出租率，到底能多贡献多少绩点？更麻烦的是，总部随时可能调整业绩兑现系数，每次变动都会让静态表格失效返工。",
        ],
        evidence: [],
        media: [],
      },
      {
        id: "schemes",
        eyebrow: "业务规则拆解",
        title: "四大奖金体系与对应的经营牵引杠杆",
        summary: "在画界面之前，必须先把四大绩点池背后真正想牵引的管理动作拆解清楚。",
        paragraphs: [
          "不同业态关注的核心矛盾截然不同：销售物业重在平衡签约规模、毛利与现金流周转速度，持有物业则重在开业前严控建安成本与节点、开业后提升出租率与经营收益；四大绩点池最终统一乘以总部可配置的业绩兑现系数。",
        ],
        table: {
          headers: ["贡献度体系", "核心考核指标与杠杆", "背后想牵引的管理导向"],
          rows: [
            ["销售物业 · 绩效贡献度", "签约额、签约面积、操盘权与权益比", "全力促签约，保量前提下稳价格、争操盘与权益"],
            ["销售物业 · 效益贡献度", "签约利润、销管费用、现金流阶段与投后得分", "保毛利、控费用，加快开发实现早回正、早结算"],
            ["持有物业 · 绩效贡献度", "目标/动态成本（2 倍奖惩）与 8 大考核节点", "严控建安成本，保节点按期达成并力争提前开业"],
            ["持有物业 · 效益贡献度", "出租率、多经收入、运营成本与 NOI / EBITDA", "提升开业后持续创利能力，严控非资本化改造支出"],
          ],
          caption: "源自项目蓝图方案：将复杂的线下激励制度结构化为四大可计算贡献度池。",
        },
        evidence: [],
        media: [],
      },
      {
        id: "functional-design",
        eyebrow: "产品架构与决策",
        title: "功能架构蓝图与三个关键产品决策",
        summary: "按角色拆分为移动端决策、PC 端审计与后台治理三个清晰工作区，避免做成谁都不好用的大杂烩。",
        paragraphs: [
          "城市总、项目总、区域运营分析师与 IT 运维的使用场景完全不同。我们没有把密密麻麻的核对明细硬塞进手机，也没有让高管去翻 PC 端复杂报表，而是做了彻底的场景分层。",
        ],
        bullets: [
          "移动端做轻决策，PC 端做深审计：城市总与项目总在手机上随时按“大区 → 城市 → 项目”查达成并做 What-If 模拟（9 屏轻应用）；运营部在 PC 端使用 4 张明细表与 3 张排名汇总表完成筛选核对与导出。",
          "把易变的政策系数从 SQL 代码里解耦：总部会不定期调整项目、业态、城市与通用指标四个粒度的兑现系数。专门设计参数配置后台与期初数批量导入功能，让业务/运维人员在界面上即可安全生效，无需改代码。",
          "借助企业移动门户单点登录兼顾安全与体验：经营贡献度属于高敏感财务数据，直接嵌入企业移动办公门户实现身份打通，既保障大区/城市/项目分级权限隔离，又免去高管二次登录的麻烦。",
        ],
        evidence: [],
        media: ["functional-architecture"],
      },
      {
        id: "data-architecture",
        eyebrow: "数据架构与调度",
        title: "五层数据架构、自动化 ETL 与并行规则通道",
        summary: "整合 7 大源业务系统与 4 条 Informatica 小时/天级调度流，同时为手工系数与期初数留出独立审计通道。",
        paragraphs: [
          "为了让敏感性测算建立在可信的实时底座上，我们拉通了成本 BI、运营、计划、营销、预算、财务与全周期 7 个业务系统，协同各模块数据对接人梳理了 7 个标准化数据资产视图与底层勾稽关系。",
          "4 条 Informatica ETL 工作流将视图数据加工至 Greenplum 数仓并推送到 MySQL 应用库：变化快的销售绩效与持有绩效每 1 小时自动刷新，现金流效益与项目主数据每日刷新。同时，总部兑现系数与历史期初资金成本走右侧独立的“填报/治理通道”进入应用库，保持自动化链路干净可追溯。",
        ],
        evidence: [],
        media: ["data-architecture"],
      },
      {
        id: "solution",
        eyebrow: "最终方案",
        title: "移动端高保真体验与交互式 What-If 模拟器",
        summary: "管理者从区域占比总览一路钻取到单项目经营指标，再直接动手调整关键杠杆看模拟结果。",
        paragraphs: [
          "整套移动端采用清晰的视觉层级，让忙碌的一线管理者一眼区分“已实现”与“全年预计”，并顺畅切换到敏感性试算。",
        ],
        features: [
          {
            label: "大区与城市贡献度总览",
            body: "一键切换「已实现」与「全年预计」，在一张紧凑矩阵里直观对比各城市销售/持有物业的绩效、效益与整体贡献占比。",
          },
          {
            label: "单项目经营指标拆解",
            body: "顶部突出已实现与预计总贡献度，下方成对呈现实际 vs. 目标卡片（签约额、签约面积、签约利润、资金成本、项目阶段与投后得分）。",
          },
          {
            label: "交互式 What-If 敏感性模拟器",
            body: "在高亮输入框中直接调整经营假设（如签约额、利润、资金成本或阶段），点击测算即可用分组柱状图并排对比「已实现 / 敏感分析 / 全年预计」。",
          },
          {
            label: "PC 端明细审计与参数后台",
            body: "为运营团队提供 4 张明细表、3 张排名表与 4 粒度参数管理后台，支撑精准对账与政策快速切换。",
          },
        ],
        evidence: [],
        media: ["project-detail", "sensitivity-sim"],
      },
      {
        id: "delivery",
        eyebrow: "交付与成果",
        title: "10 周五阶段里程碑治理与落地成果",
        summary: "用明确的数据对接责任制和阶段里程碑确认，稳步打通 7 个上游系统的跨部门协作。",
        paragraphs: [
          "项目最大的交付风险在于跨 7 个源系统的数据取数依赖。从立项起，我们为每个上游模块明确了数据对接人，召开启动暨蓝图会锁定双端范围，通过 5 个正式里程碑文档把控节奏，并提前组织关键用户开展功能、数据准确性与移动端权限联调。",
          "上线后彻底取代了滞后的手工季度 PPT/Excel 核算，实现了区域经营业绩贡献度的在线化集中管理、自动化报表生成与一线管理层自助敏感性模拟。",
        ],
        evidence: [],
        media: [],
      },
    ],
    limitations: [
      "所有界面截图与架构图中的客户品牌、大区、城市与项目名称均已彻底脱敏；高保真原型中的数字为示意占位值。",
      "项目与客户数据中台及 BI 开发团队协同落地：本人担任项目经理与方案审核人，负责调研协调、蓝图会签、跨系统数据对齐、权限方案与上线推进。",
    ],
    nextSteps: [
      "如果今天结合 HCI 视角重做（移动端交互减负）：当时手机端敏感性试算需要用户在 6 行表格里手动输入数字再点「测算结果」；现在我会把数字输入配合触控滑块/百分比微调按钮与合理区间校验，并实现参数一动、下方柱状图实时联动刷新。",
      "如果今天结合 HCI 视角重做（上线后行为验证）：除验收计算公式准确性外，我会跟进观察项目总在月度经营复盘中真实使用模拟器的频次，验证可视化敏感性分析是否真正改变了他们在“控成本 vs. 抢进度”上的决策方式。",
    ],
    mediaText: {
      "hero-outcomes": { alt: "项目成果总览图：展示数据测算在线化、数据管理集中化、数据收集去手工化与数据报表自动化四大核心成果。", caption: "项目核心成果图：从季度手工报表升级为在线测算、集中治理、自动取数与双端报表（点击查看高清大图）。" },
      "functional-architecture": { alt: "功能架构图：将四大交叉奖金体系映射为 9 屏移动端应用、7 张 PC 端审计排名表与 3 个后台治理模块。", caption: "基于蓝图方案翻译与脱敏重绘的功能架构图（点击查看高清大图）。" },
      "data-architecture": { alt: "五层系统与数据架构图：串联 7 大源系统、7 个数据资产视图、4 条 Informatica ETL、Greenplum 数仓、MySQL 应用库及右侧独立规则通道。", caption: "自动化小时/天级 ETL 与可配置规则通道并行的系统数据架构图（点击查看高清大图）。" },
      "project-detail": { alt: "英文重构版移动端单项目经营指标拆解界面（扁平炭黑、森绿与赭石配色），保留原版总贡献度与各项财务/进度对比卡片结构。", caption: "单项目经营指标拆解页：合规英文重构版，保留原版信息层级与核心指标（点击查看高清大图）。" },
      "sensitivity-sim": { alt: "英文重构版移动端销售物业 What-If 敏感性模拟器，含 6 行可编辑输入与三色分组柱状对比图。", caption: "销售物业交互式 What-If 敏感性模拟器：合规英文重构版（点击查看高清大图）。" },
    },
    seo: { title: "经营业绩贡献度与敏感性分析看板｜企业数据体验案例", description: "将四大交叉房地产奖金体系转化为移动端交互式 What-If 敏感性模拟、PC 审计报表与可配置参数后台的企业 BI 案例。" },
  },
  "mind-garden": {
    title: "Mind Garden",
    subtitle: "多模态反思与象征式情绪可视化应用",
    eyebrow: "用户研究 · 交互设计",
    summary: "一款本地优先的移动日记应用，降低情绪捕捉门槛，将文字、语音和照片回忆转化为木质花坛中生长的花朵，让私密反思变得温和且有成就感。",
    teaser: "用语音、图文轻松记录情绪，把每段记忆化作生长的花朵，让回顾更温和无负担。",
    capabilities: ["用户研究", "交互设计", "可用性评估"],
    period: "2026 年 2–6 月",
    context: "UPM 人机交互硕士项目（含 10 月微信小程序延展规划）",
    team: "三人研究生团队",
    role: "UX 研究员与产品设计师，主导 Persona 与任务建模、平板低保真原型设计、可用性评估指标、高保真 UEQ/问题分诊分析与产品演进规划",
    contribution: [
      "协同开展 9 场回溯式情境访谈（不侵入真实写日记现场），并独立输出三类核心人物画像（Maya、Alex、Lucía）与双任务组织模型。",
      "设计竞争性低保真方案「平板多媒体档案」与测试指标方案；7 人对比测试暴露出平板端 6.7 倍错误率与 22.5 分 SUS 落差，推动团队果断转向手机花园方案。",
      "协同开发本地优先 React PWA 真机应用，并主导 8 人高保真 UEQ、主观反馈与可用性问题分诊分析（SUS 90.9，UEQ 5/6 项 Excellent），将可控性短板转化为 v1 修复清单。",
      "课后独立延展撰写微信小程序 PRD（v0.3），补齐草稿/已种植状态分离与隐私优先、用户主动授权的 AI 摘要构想。",
    ],
    methods: ["回溯式情境访谈 (n = 9)", "Persona、旅程图与任务建模", "竞争性低保真原型", "对比可用性测试 (n = 7)", "React PWA 真机测试 (n = 8)", "Think-aloud、SUS 与 UEQ"],
    tools: ["Figma", "React 渐进式网页应用（本地存储）", "SUS 与 UEQ 定量基准分析"],
    challenge: "人们渴望通过反思整理情绪，但生活节奏变动、打卡负担、隐私顾虑以及重读负面原文带来的二次情绪冲击，往往让日记习惯迅速崩塌。",
    approach: "采用回溯式情境访谈守住私密边界；在低保真阶段拿两种截然不同的心智模型（手机花坛 vs. 平板多媒体档案）真刀真枪对比；将胜出方案落地为本地存储的 React PWA 真机应用验证，并把诊断出的短板转化为 v1 修复清单与微信小程序规格。",
    outcome: "验证了温和高效的移动优先反思模型：真机任务完成率 100%、SUS 90.9（前 10% 梯队）、UEQ 五项维度达 Excellent，并精准锁定「隐私可视化提示」与「保存按钮语义」作为 v1 首要改进项。",
    narrative: {
      hidden: "脆弱的记录习惯、引发自我审查的隐私焦虑，以及让人抗拒翻看过去负面原文的「尴尬/痛苦门槛（Cringe Barrier）」。",
      madeVisible: "每段文字、语音或照片记录都在当日木质花坛中长成一朵象征性花朵，用温和的视觉层缓冲情绪回顾。",
      decision: "依据低保真对比测试暴露的 6.7 倍错误率与 22.5 分 SUS 落差果断放弃平板档案，并将 v1 精力聚焦于保存反馈清晰度与可见的本地隐私保障。",
    },
    evidence: [
      { id: "inquiry-scale", label: "使用情境调研", value: "9 场访谈 · 3 类画像", interpretation: "5 场线下 + 4 场线上回溯式情境访谈，在不侵入隐私现场的前提下梳理出三种反思节奏与两类核心任务。" },
      { id: "lofi-pivot", label: "低保真对比转向", value: "SUS 91.1 vs. 68.6 · 错误率低 6.7 倍", interpretation: "7 人对比测试中手机端完成率 100% 且获 6/7 偏好；平板端「先上传再附加」引发灾难级任务失败。" },
      { id: "hifi-benchmarks", label: "高保真真机评估", value: "SUS 90.9 · UEQ 5/6 项 Excellent", interpretation: "8 人 React PWA 真机测试中清晰度（2.50）与吸引力（2.44）表现优异，同时通过 Dependability（1.56, Good）精准定位隐性隐私顾虑。" },
    ],
    sections: [
      {
        id: "problem",
        eyebrow: "核心痛点",
        title: "为什么多数反思习惯，开始之后很快就会中断",
        summary: "绝大多数受访者把情绪反思视为高优先级，但近八成的人都曾开启又放弃过写日记。",
        paragraphs: [
          "直接旁观用户写私密日记既越界又会扭曲真实行为。因此我们采用回溯式情境访谈（n = 9，5 场线下 + 4 场线上），请参与者还原最近一次消化强烈情绪的完整过程。",
          "用户对反思的需求十分明确：78% 给「有意识地留出反思时间」打出 4/5 的高重要性评分，67% 至少每周产生一次整理情绪的需要；但与此同时，78% 的人曾开始写日记却中途放弃。四个反复出现的摩擦点揭示了原因：",
        ],
        bullets: [
          "习惯断层与坚持负担：搬家、旅行或高强度学业/工作极易打断脆弱习惯，日记逐渐变成一项带来内疚感的心理负担。",
          "极简胜过堆功能：55% 最看重速度与简单，功能繁杂的笔记工具让人却步；44% 的人已经习惯第一时间掏出手机录语音或记关键词。",
          "重读原文的「Cringe 门槛」：直接翻看未经过滤的负面旧记录会让人感到尴尬甚至「糟糕透顶」，22% 的受访者为了保护当下心情干脆拒绝回顾。",
          "隐私焦虑导致自我审查：只要担心内容可能被他人看到或上传到不明位置，用户就会下意识自我审查，失去坦诚表达的意义。",
          "预想与发现：我们最初假设「空白页焦虑」会是主要障碍。实际调研中，多数人放弃并不是因为它，但也有用户提到每次开始动笔都不太容易，所以记录从一个可以快速输入文字、语音或照片的底部输入栏开始，而不是一整页空白。",
        ],
        evidence: [],
        media: [],
      },
      {
        id: "users",
        eyebrow: "用户、画像与任务建模",
        title: "三种反思节奏，两条核心任务流",
        summary: "用差异化人物画像锚定设计，避免产品只服务于每天坚持写日记的少数人。",
        paragraphs: [
          "基于 9 场访谈资料，我梳理并撰写了三类典型人物画像（Maya、Alex、Lucía）以及两套分层任务模型，完整覆盖「当下情绪捕捉（Task 1）」与「温和回看往事（Task 2）」两个闭环。",
        ],
        table: {
          caption: "基于 9 场回溯式情境访谈提炼的三类核心用户画像。",
          headers: ["用户画像", "反思节奏", "核心诉求", "主要阻碍"],
          rows: [
            ["Maya · 仪式型反思者", "每日晚间固定身心仪式（纸质本 + 语音/AI 尝试）", "私密、无评判的倾诉空间，厘清内在思绪", "担心日记被他人窥见而产生自我审查"],
            ["Alex · 创意消化者", "不定时、由情绪触发（诗歌、歌词、贴纸与视觉创作）", "摆脱死板纯文本，用多模态创作把沉重情绪转化为可驾驭的形式", "强结构模板扼杀表达欲；抗拒重看原始痛苦记录"],
            ["Lucía · 阈值倾倒者", "情绪满溢时突发式记录几行要点，几周后又中断", "极低门槛入口（语音、短句、要点）与看得见的情绪变化", "断更带来的愧疚感，以及害怕翻开灰暗旧记录"],
          ],
        },
        evidence: [],
        media: ["journey-map", "task-models"],
      },
      {
        id: "concepts",
        eyebrow: "竞争性低保真对比",
        title: "两种心智模型正面交锋，数据给出清晰转向",
        summary: "我们没有在单一界面上微调配色，而是拿「手机花坛」和「平板多媒体档案」做了严格对照测试。",
        paragraphs: [
          "调研中暴露出一个真实张力：约三分之一的用户习惯白天用手机速记、晚上再整理，这引出了一个关键产品抉择——Mind Garden 应该优先服务手机端的单手即时情绪释放，还是平板端的结构化多媒体归档？",
          "我们构建了两套截然不同的低保真原型，并采用平衡顺序开展了 7 人 Think-aloud 对比测试（21–30 岁，覆盖全部三类画像）。方案一（手机花坛）围绕单一木质花坛展开，文字、语音或照片记录直接种成花朵；方案二（平板档案，由我设计）采用分屏日历 + 富文本编辑器 + 独立媒体库布局。",
          "测试结果毫无悬念：在 Task 1（用文字、语音与照片记录一天的起伏）中，平板端「先上传媒体库、再附加到正文」的两步流导致 1 位受试者任务失败（灾难级问题），单人最高出现 26 次误操作，平均错误率高达手机端的 6.7 倍，SUS 落后 22.5 分。6/7 的参与者明确偏好手机端（0 人选择平板），5/7 特别赞赏花朵隐喻让记录沉重情绪变成了一件温和、有正向反馈的事。",
        ],
        table: {
          caption: "低保真双原型对比可用性测试结果（n = 7，平衡顺序 Think-aloud）。",
          headers: ["评估指标", "方案一（手机 · 花坛）", "方案二（平板 · 多媒体档案）"],
          rows: [
            ["Task 1 完成率", "100% (7 / 7)", "85.7% (6 / 7，1 人失败)"],
            ["Task 1 平均错误数", "2.14 次", "14.43 次（高出 6.7 倍）"],
            ["Task 1 效率比", "1.19x 最优路径", "2.35x 最优路径"],
            ["Task 2 完成率与错误数", "100% · 0.86 次", "100% · 0.14 次"],
            ["系统可用性量表 (SUS)", "91.1（Excellent，SD 4.0）", "68.6（OK，SD 18.9）"],
            ["用户最终偏好", "6 / 7 人选择", "0 / 7（1 人无明显偏好）"],
            ["最高问题严重级别", "仅轻微 / 外观级", "1 项灾难级，2 项严重级"],
          ],
        },
        evidence: [],
        media: ["lofi-phone", "lofi-tablet", "lofi-mistakes"],
      },
      {
        id: "solution",
        eyebrow: "信息架构与高保真方案",
        title: "围绕单一主屏打造的本地优先 React PWA 应用",
        summary: "我们干脆放弃了平板档案，仅吸收其唯一优势（清晰月历），并把手机花坛做成了可真实运行的渐进式网页应用。",
        paragraphs: [
          "为了避免静态 Figma 点击原型掩盖真实手机键盘、录音和相机交互中的摩擦，团队直接用 React 将 Mind Garden 实现为可运行的 PWA 应用。所有文字、语音和照片均 100% 存储在用户本地设备，无需服务器上传，从底层架构呼应隐私诉求。",
          "信息架构刻意保持扁平：一切操作以「花坛主视图（Garden View）」为单一中心，仅向下展开一层——全部记录（All entries）、单条详情（Individual entry）、月历（Calendar）与照片详情（Photo details）。",
        ],
        features: [
          {
            label: "零门槛多模态捕捉",
            body: "文字输入框、相机与语音按钮常驻花坛底部，贴合用户日常在聊天软件里给自己发语音/短句的肌肉记忆，无需层层菜单或富文本排版。",
          },
          {
            label: "象征式花朵情绪可视化",
            body: "每次保存都在当日木质花坛中长出一株独特植物（如蓟花对应焦虑、风铃草对应忧郁、勿忘我对应低落），让用户先看到温和的情绪肌理，而不必一上来直面大段负面原文。",
          },
          {
            label: "渐进式温和回顾",
            body: "点击顶部日期胶囊即可打开带有记录圆点的月历；选中往日日期后先恢复当天的花坛，原始正文收在「read all entries」抽屉中，由用户自主决定是否展开阅读。",
          },
          {
            label: "默认本地优先隐私",
            body: "以无后端服务器的浏览器 PWA 运行，免去账号注册门槛并避免数据离开本机，让私密情绪记录始终掌握在用户自己手中。",
          },
        ],
        evidence: [],
        media: ["navigation-map", "hifi-capture", "hifi-reflection"],
      },
      {
        id: "validation",
        eyebrow: "高保真验证与问题诊断",
        title: "真机测试拿到高分，但更有价值的是暴露出的短板",
        summary: "8 人真机测试验证了核心体验，也用精准数据指出了 v1 必须修复的信任与引导缺口。",
        paragraphs: [
          "我们在真实手机浏览器上用同一套双任务脚本测试了 8 位参与者（22–34 岁，覆盖 2 位 Maya、2 位 Alex 与 4 位 Lucía）。全员独立完成两项任务，Task 1 平均误操作比低保真再降一半以上（2.14 → 1.00），SUS 稳定在 90.94（前 10% 梯队，8/8 认为易学、易用且有信心）。",
          "在 26 题 UEQ 基准评估中，清晰度（2.50）、吸引力（2.44）、效率（1.97）、刺激性（1.94）与新颖性（1.69）五项全部落入 Excellent 区间；唯有可控/可靠性（Dependability）落在 1.56（Good）——深入质性分析很快找到了根因。",
        ],
        table: {
          caption: "高保真 React PWA 真机可用性测试汇总（n = 8）。",
          headers: ["评估维度", "高保真结果", "基准等级与诊断解读"],
          rows: [
            ["任务完成率 (T1 & T2)", "100% (8 / 8)", "所有受试者均在无协助下完成捕捉与回顾"],
            ["Task 1 平均错误数", "1.00 次（较 Lo-Fi 2.14 下降）", "迁移至真实移动界面后，捕捉阶段错误减少 53%"],
            ["Task 2 平均错误数", "1.12 次（Lo-Fi 为 0.86）", "主要来自用户在真机上好奇探索花坛，而非迷路"],
            ["任务效率（时长 / 步数）", "T1 1.4x / 1.8x · T2 1.3x / 1.6x", "主流程顺畅，少量停顿集中在保存与展开入口"],
            ["系统可用性量表 (SUS)", "90.94 (SD 7.90)", "Excellent（前 10% 梯队），8/8 感到操作有把握"],
            ["UEQ 五项核心维度", "清晰度 2.50 · 吸引力 2.44 · 效率 1.97 · 刺激性 1.94 · 新颖性 1.69", "五项维度全部达到官方基准 Excellent 等级"],
            ["UEQ 可控/可靠性", "1.56 (Good)", "六项中最低，主要被「安全性（secure）」单题拉低"],
          ],
        },
        bullets: [
          "「Plant」按钮语义模糊（4/8 人）：一半参与者在保存语音或文字时犹豫了一下，不确定点击「Plant」是真正保存还是装饰动作。",
          "本地隐私架构「看不见」（4/8 人）：尽管数据从未离开本机，但界面上缺少清晰的隐私说明，导致用户担心数据安全，直接拉低了 UEQ Dependability 得分。",
          "往期记录展开提示偏弱（4/8 人）：Task 2 中一半人走了更长的有效路径，因为浅灰色的「read all entries」文案与花朵本身缺乏足够明显的可点击视觉提示。",
          "真机代码边界缺陷：纯静态原型不会暴露的细节（如文本换行异常、语音回放小故障）在真实浏览器测试中浮现，被列入首批修复。",
        ],
        evidence: [],
        media: ["ueq-benchmark"],
      },
      {
        id: "roadmap",
        eyebrow: "产品演进",
        title: "从诊断修复清单到微信小程序产品规格",
        summary: "将可用性证据转化为优先级明确的 v1 工程修复单与零安装移动产品方案。",
        paragraphs: [
          "团队据此排定了四项 v1 优先修复：解决 PWA 音频与文本输入缺陷、在界面中增加明确的本地存储说明与数据导出设置、为「Plant」按钮补齐清晰保存语义与首次引导提示，以及增强花朵与「read all entries」的可点击视觉层级。",
          "课程结束后，我进一步独立撰写了微信小程序 PRD（v0.3）。许多中文用户在情绪波动时原本就习惯在微信里给自己发消息，零安装小程序恰好消除了下载独立 App 的最后门槛。规格书明确拆分了「草稿态 vs. 已种植态」、轻量标签机制，以及一项用户主动授权、边界透明的 AI 反思摘要概念（明确界定为未来概念，不做静默后台推理）。",
        ],
        evidence: [],
        media: [],
      },
    ],
    limitations: [
      "短周期实验室/线上可用性测试验证了初次上手易学性、效率与情绪吸引力，尚未覆盖数周尺度的真实长期留存或心理健康效果。",
      "把可自由探索的真实 React PWA 与受引导的低保真线框图直接对比存在方法论张力：真机用户会出于好奇点击非任务区域，客观上略微拉高了 Task 2 的点击计数。",
      "微信小程序 PRD 与用户主动授权的 AI 摘要流程目前属于明确界定隐私边界的产品规格与概念设计，而非已上线推理功能。",
    ],
    nextSteps: [
      "如果今天重做（让隐私保障在第一屏就可见）：做好本地优先底层只是第一步；重做时我会在首屏引导与设置页直接给出清晰的「数据仅存于本机」信任提示，让用户的安全感与真实技术架构对齐。",
      "如果今天重做（跨语言与长周期验证）：在马德里全英文环境下招募非 UX 背景测试者让我深切体会到语言与社交圈对用研成本的深刻影响。下一步我会开展 2 至 4 周母语日记研究，验证当新鲜感褪去后，花朵隐喻是否仍能支撑持续反思。",
    ],
    mediaText: {
      "hero-evolution": {
        alt: "Mind Garden 从低保真手机线框图演进为本地优先 React PWA 真机应用的对比图，展示木质花坛中盛开的花朵。",
        caption: "从低保真移动概念（SUS 91.1）到可运行的本地优先 React PWA（SUS 90.9）（点击查看大图）。",
      },
      "journey-map": {
        alt: "Alex 的用户旅程图：呈现情绪触发、整理思绪、创意表达到视觉回顾四个阶段，情绪曲线从崩溃愤怒逐步过渡到平静反思。",
        caption: "Alex 用户旅程图：展示视觉与创意表达如何帮用户从「情绪过载」过渡到「安全回顾」（点击查看大图）。",
      },
      "task-models": {
        alt: "两套分层任务模型：左侧为日记与反思（涵盖纸质与数字多模态路径），右侧为按日期或关键词回顾往期记录。",
        caption: "基于使用情境访谈输出的双任务分层模型：日常记录与往期回顾（点击查看大图）。",
      },
      "lofi-phone": {
        alt: "方案一（手机 · Mind Garden）四屏低保真线框图：含底部快速输入与 Plant 按钮、月历选择器、花坛视图与单日正文。",
        caption: "方案一（手机 · Mind Garden）低保真线框图：主打单手即时捕捉与象征式花坛反馈（点击查看大图）。",
      },
      "lofi-tablet": {
        alt: "方案二（平板 · 多媒体档案）低保真线框图：含左侧月历、右侧富文本工具栏、Save 按钮与独立 Media 标签页。",
        caption: "方案二（平板 · 多媒体档案）低保真线框图：检验结构化归档与多步骤媒体上传的真实体验（点击查看大图）。",
      },
      "lofi-mistakes": {
        alt: "低保真双原型错误数对比柱状图：手机端每人 0 至 6 次，平板端 Task 1 最高达 26 次误操作。",
        caption: "7 位参与者在两套低保真原型中的误操作次数对比：平板端两步媒体上传造成 6.7 倍错误落差（点击查看大图）。",
      },
      "navigation-map": {
        alt: "扁平星型导航架构图：以 Garden View 为中心，直接分支至 All entries、Individual entry、Calendar 与 Photo details。",
        caption: "扁平单层导航结构图：所有功能围绕花坛主视图展开，避免深层跳转打断情绪（点击查看大图）。",
      },
      "hifi-capture": {
        alt: "高保真 React PWA Task 1 四屏真实截图：语音录制与 Plant 按钮、文字输入、原生拍照与种下三朵花后的当日花坛。",
        caption: "高保真 Task 1 真机捕捉流程：语音、文字与拍照记录直接种成当日花坛中的花朵（点击查看大图）。",
      },
      "hifi-reflection": {
        alt: "高保真 React PWA Task 2 四屏真实截图：当日花坛、2026 年 1 月日历选择、1 月 15 日往期花坛与 All entries 抽屉列表。",
        caption: "高保真 Task 2 真机回顾流程：经由月历圆点回到往日花坛，按需展开 Thistle / Bluebell / Forget-me-not 原文（点击查看大图）。",
      },
      "ueq-benchmark": {
        alt: "UEQ 六维度结果表与官方基准折线图：清晰度 2.50、吸引力 2.44、效率 1.97、刺激性 1.94、新颖性 1.69 均达 Excellent，可控性 1.56 为 Good。",
        caption: "高保真 UEQ 官方基准剖面（n = 8）：五项维度达 Excellent，并定位 Dependability 隐私信任短板（点击查看大图）。",
      },
    },
    seo: {
      title: "Mind Garden｜用户研究与交互设计案例",
      description: "通过回溯式情境访谈、低保真双方案对比转向与 React PWA 真机 SUS/UEQ 评估验证的本地优先反思花园案例。",
    },
  },
  "evidence-over-instinct": {
    title: "ShopLab",
    subtitle: "单页滚动还是分步渐进？移动结账交互摩擦的受控实证评估",
    eyebrow: "量化用户研究 · 受控实验",
    summary: "一项包含 66 个随机智能手机会话的组间受控实验，严格隔离品牌与打字速度干扰，结合非参数估计、五层敏感性分析与包容性设计权衡，拆解移动结账结构对效率的真实影响。",
    teaser: "在受控虚拟手机网店中对比单页与三步结账，验证分步布局对速度与准确性的影响。",
    capabilities: ["实验设计", "量化用户研究", "统计分析与去偏"],
    period: "2026 年 9–11 月",
    context: "KTH 皇家理工学院硕士实证研究（II2202）",
    team: "两人研究生团队",
    role: "联合主研，负责文献立题、组间实验方案设计、ShopLab 移动测试平台验证、Python 非参数与敏感性统计分析及论文撰写",
    contribution: [
      "系统梳理电商结账与移动问卷文献缺口，锁死商店品牌、€28.98 预置商品、10 个一致表单字段与点击自动填充，纯粹隔离页面布局结构。",
      "协同搭建并验证远程移动测试商店（ShopLab），在显式知情同意与零 PII/IP 采集下完成 66 个随机手机会话（60 个完单）。",
      "在分析前发现首尾两批导出数据的时间戳精度差异，改用毫秒级 duration_ms 统一口径，并在 Python 中构建 5 层透明分析集（Wilcoxon 秩和检验、Bootstrap Vargha–Delaney Â、长尾/点击异常敏感性检查、共斜率 OLS 与功效曲线）。",
      "在宽置信区间与无显著速度差异的前提下拒绝草率下结论，从屏幕放大可访问性、核对防错与退货物流浪费维度提出平衡的产品判断。",
    ],
    methods: ["随机组间受控实验 (N = 66)", "干扰变量严格隔离（点击填充与一致 UI）", "Wilcoxon 秩和检验与 Vargha–Delaney Â", "五层异常值与点击敏感性分析", "共斜率 OLS 与统计功效曲线"],
    tools: ["Python (pandas, NumPy, SciPy, statsmodels)", "受控移动网页实验平台 (ShopLab)", "隐私最小化事件埋点"],
    challenge: "产品团队常凭直觉认为「多两步结账一定更慢」，但过往研究常把布局差异与品牌熟悉度、视觉样式或题目跳链混在一起；同时，远程测试中少数被打断的超长会话极易拉偏原始均值。",
    approach: "我们搭建单一受控移动商店（ShopLab），保持品牌、商品、10 个表单字段与点击填充完全一致，将 66 个远程手机会话随机分配至单页滚动或三步渐进式披露，并用 Python 完成五层透明非参数与敏感性分析。",
    outcome: "实测中位耗时为三步 21.58 秒 vs. 单页 28.47 秒（U = 492.0, p = 0.519, Â = 0.451, 95% CI 0.296–0.603），表明短流程中增加两步切换并未带来明显速度惩罚，同时暴露了长尾拉偏均值、低于最小点击数的埋点异常与样本功效边界。",
    narrative: {
      hidden: "混入品牌差异的跨站基准对比，以及被极端远程长会话拉偏的原始平均数。",
      madeVisible: "五层透明非参数与敏感性分析，将中位数、Vargha–Delaney 胜率概率、埋点异常与统计功效曲线一并摊开。",
      decision: "拒绝唯速度论的草率结论；短流程中三步复核几乎不牺牲速度，却能切实保护谨慎消费者与辅助技术用户避免误下单。",
    },
    evidence: [
      { id: "sample-control", label: "受控移动样本", value: "66 分配 · 60 完单", interpretation: "在受试者本人智能手机上平衡随机分流（单页 32、三步 34），锁死品牌、10 字段与点击填充。" },
      { id: "primary-time", label: "主指标效率信号", value: "中位数 21.58 秒 vs. 28.47 秒 (p = 0.519)", interpretation: "三步组观测中位数略快，Vargha–Delaney Â = 0.451（95% CI 0.296–0.603），未见两步切换导致明显减速。" },
      { id: "sensitivity-power", label: "敏感性与功效审计", value: "5 层分析集 · 中效应功效 48%", interpretation: "4 条 ≥100 秒长尾会话将均值拉偏至 78.09 秒 vs. 29.54 秒；功效曲线表明稳定检出中效应需约 64 例/组。" },
    ],
    sections: [
      {
        id: "problem",
        eyebrow: "问题与文献缺口",
        title: "为什么现有结账基准，依然让移动团队无所适从",
        summary: "过往关于「单页滚动 vs. 分步翻页」的研究结论互相冲突，根源在于布局结构常与品牌信任、视觉规范或极端页数纠缠在一起。",
        paragraphs: [
          "结账是移动电商转化链路中最关键的临门一脚：用户需要在窄小的触屏视口内确认商品、填写十余项收货与支付信息并完成提交。产品团队常面临经典抉择——把所有字段铺在单页里免去页面跳转，还是采用渐进式披露拆成几步以降低单屏视觉密度？",
          "系统梳理前人移动问卷与电商结账研究后，我们发现直觉之所以靠不住，是因为以往实验要么在不同条件间改变了实际内容、要么把翻页拉长到 17 屏、要么直接拿两家不同真实电商网站对比，导致品牌熟悉度与视觉细节严重干扰了布局本身的影响。",
        ],
        table: {
          caption: "ShopLab 与三项代表性前人实证研究的对照定位。",
          headers: ["既有研究", "实验场景与变量操纵", "核心发现", "ShopLab 补齐的实验缺口"],
          rows: [
            ["Peytchev et al. (2006)", "桌面网页问卷（>10,000 人；滚动 vs. 分页）", "退出率无显著差异；滚动组耗时略长", "分页组自动跳题逻辑导致两组内容并不一致"],
            ["Mavletova & Couper (2014)", "移动网页问卷（2,110 会话；2 屏滚动 vs. 17 屏分页）", "滚动组显著更快且技术报错更少", "17 屏问卷的跳转开销远重于 3 步电商结账"],
            ["Belk et al. (2015)", "实验室测试（38 人；Nordstrom 单页 vs. Amazon 分步）", "页面布局对完成时间无整体主效应", "直接借用两家真实网站，混入品牌信任与 UI 差异"],
            ["ShopLab (2026)", "远程智能手机结账（66 会话；单页 vs. 三步）", "未见明显减速（中位数 21.58 秒 vs. 28.47 秒，p = 0.519）", "同一商店、商品、10 字段与点击填充，纯粹隔离布局"],
          ],
        },
        evidence: [],
        media: [],
      },
      {
        id: "protocol",
        eyebrow: "实验设计",
        title: "在隐私最小化的移动测试平台中，纯粹隔离页面结构",
        summary: "除页面结构外锁死一切变量，并在分析前公开界定五层检验口径。",
        paragraphs: [
          "我们构建了模拟移动商店 ShopLab，让受试者在自己的智能手机上远程完成测试以保留自然触控习惯。勾选首页显式知情同意框后，系统按平衡随机策略分配至条件 A（单页滚动，结构最小点击数 10 次）或条件 B（三步渐进式披露：收货 → 支付 → 只读复核，结构最小点击数 12 次）。",
          "为了避免手机打字速度淹没布局导航时间，点击任一输入框都会自动填入预置虚拟数据（国家预设为 Spain，共需 9 次字段点击 + 提交按钮）。采用组间设计确保每条记录都是真实的初次使用表现，避免二次作答的学习效应；导出数据仅保留前端生成 UUID，不采集任何个人身份信息、IP 或设备指纹。",
        ],
        bullets: [
          "分析前的数据质量纠偏：核查原始导出表发现，第一批 38 条记录仅含完单会话且起止时间戳被科学计数法四舍五入，第二批 28 条才保留精确毫秒时间戳与 6 条未完单记录。改用 duration_ms / 1000 统一计算，保障全部 60 条完单记录的毫秒级精度一致。",
          "Python 五层透明分析集：不挑选单一「好看」的子集，而是并行报告五层口径——全量分配完单率（N = 66）、主指标耗时与点击（N = 60）、剔除 ≥100 秒长尾的敏感性检验（N = 56）、满足最小点击数的多余点击分析（N = 54）以及双重清洗后的探索性 OLS（N = 51）。",
        ],
        evidence: [],
        media: ["protocol-diagram"],
      },
      {
        id: "results",
        eyebrow: "核心结果",
        title: "多两步切换并未明显拖慢速度，而极端长尾彻底拉偏了均值",
        summary: "60 条完单会话的中位数略微偏向三步结账，而 4 条超长会话把原始组间均值拉开了近 50 秒。",
        paragraphs: [
          "在全部 60 条完单会话中（单页 28 条、三步 32 条），单页组中位完成时间为 28.47 秒（IQR 29.17 秒），三步组为 21.58 秒（IQR 11.70 秒）。双侧 Wilcoxon 秩和检验 U = 492.0（p = 0.519），Bootstrap 估计的 Vargha–Delaney 胜率概率 Â = 0.451（95% CI 0.296–0.603）横跨 0.50 中性线，说明两步额外切换并未造成明显速度损失，但置信区间仍允许任一方向存在较小差异。",
          "对数坐标分布图（图 1a）直观揭示了只看均值的危险：有 4 条远程会话耗时达到或超过 100 秒——单页组 3 条（178.81、456.08 与 820.43 秒）与三步组 1 条（109.00 秒），直接把原始均值拉扯到 78.09 秒（SD 169.02 秒）vs. 29.54 秒（SD 20.68 秒）。剔除这 4 条长尾后，均值立刻回落至中位数附近（29.25 秒 vs. 26.98 秒；Â = 0.489, p = 0.895）。",
          "次级指标呈现出一致信号：全量分配完单率为单页 87.5%（28/32）vs. 三步 94.1%（32/34，Fisher 精确检验 p = 0.420）；在 61 条至少产生一次点击的会话中，完单率分别高达 100.0%（28/28）与 97.0%（32/33）。尽管三步结构多出两次 Continue 点击，但两组总点击中位数仅差半次（14.50 vs. 15.00），超出结构最小值的多余点击中位数反而是三步组略低（4.00 vs. 5.00）。",
        ],
        table: {
          caption: "Python 复现脚本（reproduce_analysis.py）输出的五层分析集完整汇总。",
          headers: ["指标 / 分析集", "条件 A（单页）", "条件 B（三步）", "效应量估计 (95% CI)", "p 值"],
          rows: [
            ["完成时间 (秒)，主分析 (N = 60)", "28.47 (IQR 29.17), n = 28", "21.58 (IQR 11.70), n = 32", "Â = 0.451 (0.296, 0.603)", "0.519"],
            ["完成时间 (秒)，< 100 秒检验 (N = 56)", "25.01 (IQR 20.03), n = 25", "21.38 (IQR 11.56), n = 31", "Â = 0.489 (0.325, 0.648)", "0.895"],
            ["完成时间 (秒)，双重清洗 (N = 51)", "27.80 (IQR 21.53), n = 23", "21.83 (IQR 11.70), n = 28", "Â = 0.477 (0.309, 0.644)", "0.784"],
            ["完单率，全量分配 (N = 66)", "28 / 32 (87.5%)", "32 / 34 (94.1%)", "−6.6 pp (−22.8, +8.6)", "0.420"],
            ["记录点击数 (N = 60)", "14.50 (IQR 6.75), n = 28", "15.00 (IQR 4.00), n = 32", "Â = 0.405 (0.260, 0.555)", "0.206"],
            ["多余点击数，有效下限 (N = 54)", "5.00 (IQR 8.00), n = 25", "4.00 (IQR 4.00), n = 29", "Â = 0.546 (0.387, 0.703)", "0.570"],
          ],
        },
        evidence: [],
        media: ["fig1-distributions"],
      },
      {
        id: "diagnostics",
        eyebrow: "探索建模与功效审计",
        title: "点击-耗时建模、埋点异常与功效曲线共同说明了什么",
        summary: "严谨对待「无显著差异」的关键，在于同步审视统计功效与埋点边界，而非草率宣称两者完全等价。",
        paragraphs: [
          "在对 51 条双重清洗会话建立的探索性共斜率 OLS 模型中（图 2a），每多一次记录点击平均对应 +2.25 秒完成时长（95% CI +1.65 至 +2.85 秒，p < 0.001；R² = 0.542），组内 Spearman 秩相关亦予以印证（A 组 ρ = 0.647，B 组 ρ = 0.471）。但我们明确将其界定为相关性而非因果惩罚：犹豫或卡顿的会话本身就会同时累积更多点击与更长时间。",
          "图 2b 的参考功效曲线揭示了样本规模的真实边界：每组约 30 例完单样本对大效应（d = 0.80）具备约 85% 的检出功效，但对中等效应（d = 0.50）仅有约 48% 功效——要以 80% 功效检出中等效应需要每组约 64 例。因此，我们的宽置信区间（Â = 0.296–0.603）足以排除三步结账存在大幅减速，同时也诚实界定了当前样本的检验上限。",
        ],
        bullets: [
          "低于结构最小值的点击异常（6 条完单记录）：单页组有 3 条（1、1、5 次 < 10）与三步组有 3 条（5、5、8 次 < 12）在低于理论下限时完成了下单，推测源自浏览器原生自动填充或触控事件漏计。",
          "静置中断 vs. 真实交互：有条会话历时 820.43 秒却仅记录 10 次点击，明显属于远程环境打断而非界面卡顿——这也直接指向后续实验必须引入 Page Visibility API 前后台状态埋点。",
        ],
        evidence: [],
        media: ["fig2-ols-power"],
      },
      {
        id: "judgement",
        eyebrow: "包容性产品判断与伦理",
        title: "超越「快几秒」：把可访问性、防错与伦理放进决策天平",
        summary: "当两种方案的速度差异微弱时，防错能力与包容性就成为更扎实的产品判据。",
        paragraphs: [
          "如果只用「完成耗时」衡量移动结账，就会系统性边缘化依赖屏幕放大、辅助技术或习惯仔细核对订单的消费者。既然在短流程中增加两步切换并未明显牺牲速度，带有独立只读 Review 页的渐进式披露便展现出更实在的价值：单屏更克制、视觉密度更低，且在扣款前提供一次清晰的防错缓冲。",
          "这一判断同样延伸到商业运营与可持续性：过度追求「零摩擦秒下单」导致的误拍与地址填错，在真实电商中会直接转化为客服负担与退换货物流浪费。最后，伦理复盘也帮我们揪出一个细微却重要的透明度教训——欢迎页知情同意虽明示了时长与步骤追踪，但未来文本还应把「点击次数」明确列在同意条款里，确保受试者知晓每一项被记录的指标。",
        ],
        evidence: [],
        media: [],
      },
    ],
    limitations: [
      "点击自动填充干净地隔离了布局导航与打字速度，但也刻意排除了真实手机键盘输入、表单报错恢复、地址检索与真实付款心理压力。",
      "在受试者本人手机上远程测试保留了生态真实感，但也带来视口不统一、环境中途打断（最长 820.43 秒）以及 6 条疑因浏览器自动填充导致的低点击异常。",
      "28 与 32 条完单样本对大效应（d = 0.80）拥有约 85% 功效，但对中等效应（d = 0.50）仅有约 48% 功效，较小差异的置信区间仍较宽。",
    ],
    nextSteps: [
      "如果扩展为正式生产 A/B 测试或硕士论文（先做埋点与试测）：正式招募前先做跨浏览器小规模预实验，引入 Page Visibility API 区分活跃操作与切屏中断，记录粗粒度视口档位而非设备指纹，并在知情同意书中明列点击数。",
      "如果继续深化（引入真实输入摩擦与报错恢复）：将点击填充替换为真实手动打字与行内表单校验报错，检验当真实输入出错时，渐进式披露是否比长单页更利于错误定位与恢复。",
      "如果继续深化（以业务有意义的时间差规划样本量）：先界定足以触发改版的最小耗时阈值，再基于非参数分布规划样本量（中等效应参考每组约 64 例以上），而非受限于课程排期。",
    ],
    mediaText: {
      "hero-comparison": {
        alt: "ShopLab 移动结账对比界面：左侧为条件 A（单页滚动，含全部 10 个字段），右侧为条件 B（三步渐进式披露：收货、支付与复核确认）。",
        caption: "ShopLab 受控移动测试界面：条件 A（单页滚动，最小 10 次点击）对比条件 B（三步渐进，最小 12 次点击），保持商品、视觉与点击填充完全一致（点击查看大图）。",
      },
      "protocol-diagram": {
        alt: "ShopLab 四阶段实验与分析流程图：从远程同意与变量隔离、66 会话平衡随机分配，到 Python 五层统计分析集。",
        caption: "受控实验协议、干扰变量隔离与五层 Python 分析管线全览（点击查看大图）。",
      },
      "fig1-distributions": {
        alt: "论文图 1：左图为对数坐标下的任务完成时间分布（标出 100 秒阈值与 4 条长尾异常值），右图为点击数分布与结构最小下限（10 vs. 12）及 6 条低点击异常。",
        caption: "终稿报告图 1：60 条完单会话的对数耗时分布（左）与记录点击数对照结构下限（右）（点击查看大图）。",
      },
      "fig2-ols-power": {
        alt: "论文图 2：左图为 51 条双重清洗会话的点击-耗时共斜率 OLS 回归图（R² = 0.542），右图为 α = 0.05 下的参考统计功效曲线。",
        caption: "终稿报告图 2：51 条清洗会话的点击-耗时探索性 OLS 回归（左）与样本量参考功效曲线（右）（点击查看大图）。",
      },
    },
    seo: {
      title: "ShopLab｜移动结账量化 UX 受控实验",
      description: "一项包含 66 个随机智能手机会话的受控结账实验，通过非参数估计、五层敏感性检验与功效曲线对比单页滚动与三步渐进式披露。",
    },
  },
  easygo: {
    title: "EasyGO",
    subtitle: "多模态无障碍公共交通规划：从痛点共情到 V2 迭代的完整设计链路",
    eyebrow: "无障碍设计 · 端到端 UX 思考链路",
    summary: "一款围绕完整人机交互思考链路展开的无障碍城市出行规划应用：从痛点发现与价值主张、轮椅通勤者 7 阶段旅程、点投草图与故事板、情绪板视觉体系，到 Figma 组件原型、21 人 UEQ + 五秒测试双轨评估与 V2 证据驱动改版。",
    teaser: "为行动不便者对比路线坡度、电梯、拥挤度与轮椅空位的无障碍公交规划应用。",
    capabilities: ["无障碍设计", "用户旅程地图", "视觉设计"],
    period: "2025 年 9 月–2026 年 1 月",
    context: "UPM 人机交互硕士设计项目（Team 06）",
    team: "四人研究生团队",
    role: "UX 研究与交互设计师，串联价值主张定义、7 阶段旅程映射、草图故事板收敛、情绪板视觉规范、Figma 原型协作及五秒测试 + UEQ 诊断分析",
    contribution: [
      "突破传统地图「有无台阶」的二元开关，通过价值主张画布、核心画像（Fran Costa）与 7 阶段通勤旅程图，锁定候车不确定性与拥挤车厢内双手护车无法看屏两大核心痛点。",
      "协作开展纸面草图头脑风暴与贴点投票，将胜出的「坡度可视路线比选」与「提前一站智能提醒」收敛进 6 格核心故事板。",
      "借助情绪板将温和可靠的品牌性格转化为无障碍视觉规范（#03588C 沉稳蓝低眩光配色、Saira + Lato 字体、实心图标与圆角几何）并共建公开的 Figma Community 组件库。",
      "将 21 份 UEQ 评估（KPI 1.95，5/6 维度 Excellent）与五秒记忆测试（仅 12.5% 准确回忆具体筛选项）交叉印证，主导 V1 → V2 筛选页视觉降噪改版并规划自我实现社区演进方向。",
    ],
    methods: ["价值主张画布与电梯演讲", "人物画像与 7 阶段用户旅程图", "点投纸面草图与 6 格故事板", "情绪板到视觉规范转译", "Lo-Fi → Hi-Fi Figma 组件原型", "五秒记忆测试与 UEQ 基准 (n = 21)"],
    tools: ["Figma 与 Figma Community 组件库", "情绪板与视觉 Token 规范", "UEQ 官方基准分析工具"],
    challenge: "主流导航应用往往只提供一个「轮椅无障碍」勾选框，却忽略了真实出行中的致命变量：进站公交是否有坡道、仅有的 1–2 个轮椅位是否已被占满、步行段暗藏的陡坡楼梯，以及在嘈杂拥挤的车厢里双手必须扶稳轮椅而无法低头看手机。",
    approach: "比起直接追求高保真视觉，我们更重视完整可追溯的六阶段 UX 思考链路：从价值主张与 Fran 的 7 阶段旅程出发，经由纸面草图投票、核心故事板、情绪板视觉系统到 Figma 组件原型，再通过五秒测试与 21 份 UEQ 双轨评估反推 V2 改版与未来演进。",
    outcome: "交付公开可复用的 Figma 原型与组件系统，在 UEQ 五项维度拿到行业前 10%（Excellent，总 KPI 1.95，单项「Supportive」达 2.5）；同时借五秒测试捕捉到筛选细节记忆盲区，完成 V1 → V2 界面重构并提出提升新颖性的社区共创蓝图。",
    narrative: {
      hidden: "被二元「无障碍」开关掩盖的坡道、轮椅位与拥挤车内盲区，以及高分问卷背后隐藏的五秒细节记忆缺口。",
      madeVisible: "完整六阶段 UX 思考链路，把真实通勤焦虑一步步转化为坡度路线卡、提前一站提醒与证据驱动的 V1 → V2 界面升级。",
      decision: "用熟悉的地图范式守住低焦虑与可预测性（理性权衡 Novelty 得分），同时针对五秒测试盲区大刀阔斧优化筛选层级并规划社区赋能路线。",
    },
    evidence: [
      { id: "thinking-chain", label: "端到端思考链路", value: "6 大阶段 · 7 步旅程", interpretation: "将价值主张、7 阶段旅程、点投草图、情绪板规范、Figma 组件与双轨评估串成环环相扣的决策链。" },
      { id: "ueq-benchmark", label: "UEQ 基准评估 (n = 21)", value: "KPI 1.95 · 5/6 项 Excellent", interpretation: "21 份 100% 有效问卷在吸引力（2.19）、清晰度（2.12）、效率（2.08）、可控性（2.08）与刺激性（1.89）均达行业前 10%，单项「Supportive」最高 2.5。" },
      { id: "recall-gap", label: "五秒测试诊断", value: "仅 12.5% 准确记住筛选项", interpretation: "受试者一眼看懂页面用途，但 62.5% 仅模糊记住部分、25% 完全记不住细节，直接触发 V2 图标、文案与 CTA 重构。" },
    ],
    sections: [
      {
        id: "process-chain",
        eyebrow: "完整思考链路",
        title: "为什么完整的 UX 推导过程，比单张好看的界面更重要",
        summary: "EasyGO 的核心价值在于环环相扣的六阶段设计推导——屏幕上每个元素都能回溯到上游痛点或评估证据。",
        paragraphs: [
          "这个项目最宝贵的并不是最终原型有多炫目，而是我们完整走通了以人为本的设计闭环。常规路线规划默认以「最快到达」为目标，但对轮椅使用者、行动不便的老人和照护者而言，一段看似只走 5 分钟的捷径可能暗藏长楼梯或陡坡，一班标注无障碍的公交也可能没有空余轮椅位。",
          "我们从价值主张画布（Value Proposition Canvas）起步，把通勤者的核心任务、痛点与期待对应到「无障碍定制时刻表、实时坡道与空位提醒、避阶避坡规划」，并串起六大连续阶段，确保后续每一步设计决策都有据可依。",
        ],
        evidence: [],
        media: ["design-chain"],
      },
      {
        id: "empathy",
        eyebrow: "画像与旅程映射",
        title: "拆解 Fran 的 7 阶段通勤旅程，定位真正的「关键时刻」",
        summary: "顺着一次普通上班通勤走完 7 个环节，情绪波谷自然暴露出最值得发力的设计切口。",
        paragraphs: [
          "为了让团队始终锚定真实处境，我们塑造了核心人物画像 Fran Costa——一位独立、守时的轮椅通勤者，她的心声直击本质：「我只想和所有人一样顺利、安全地去上班，不必一路向别人求助。」",
          "把她的日常通勤拆解为 7 个阶段（规划路线 → 前往车站 → 候车 → 上车 → 乘车 → 下车 → 抵达终点）后，两个「关键时刻（Moments of Truth）」以及第 5 阶段一个极易被忽视的痛点浮出水面：拥挤嘈杂的公交车上听不清报站，同时双手必须扶稳轮椅根本没法举着手机看地图。这一洞察直接把产品从「静态查路线」拓展到了「行中免视提醒」。",
        ],
        bullets: [
          "阶段 1–3（规划与候车）：不确定下一班车是否有无障碍坡道或空余轮椅位，在还没上车前就已积攒焦虑。",
          "阶段 4（关键时刻 1 · 顺利登车）：车辆准点且坡道可用，决定了独立出行能否真正成立。",
          "阶段 5（行中焦虑峰值）：车厢拥挤遮挡站牌、噪音淹没语音播报，且双手被轮椅占用——直接催生了「提前一站」的震动与语音智能提醒。",
          "阶段 7（关键时刻 2 · 最后一公里）：绕行无障碍路径可能更长或遇到暗坡，因此出发前就必须清晰呈现坡度与轻松度权衡。",
        ],
        evidence: [],
        media: ["journey-map"],
      },
      {
        id: "ideation",
        eyebrow: "发散收敛与故事板",
        title: "纸面头脑风暴、贴点投票，聚焦最核心的一条用户故事",
        summary: "在打开 Figma 之前，我们先用贴在窗玻璃上的纸面草图与投票筛选出最关键的交互场景。",
        paragraphs: [
          "带着旅程图暴露的痛点，团队在纸面上快速绘制多组概念草图并通过贴点投票（Dot Voting）收敛出呼声最高的两大核心能力：① 结合坡度变化与实景街景预览的「最轻松路线比选（Choose the easiest route）」；② 覆盖前方楼梯/陡坡警示、无障碍公交进站与「目的站前一站提前预警」的 Smart Alerts 系统。",
          "随后我们将胜出方案浓缩进 6 格核心故事板（Storyboard）：从筛选无楼梯路线、确认 10 分钟后有带坡道公交、顺利上车，到在拥挤车厢中依靠提前预警从容下车并准时抵达——完整定格了产品要交付的体验瞬间。",
        ],
        evidence: [],
        media: ["sketches-voting", "storyboard"],
      },
      {
        id: "visual-system",
        eyebrow: "情绪板与视觉系统",
        title: "借情绪板提炼风格，把「温和可靠」转译成无障碍 UI 规范",
        summary: "进入高保真前，我们通过情绪板系统定义了低眩光配色、易读字体、实心图标与可复用 Figma 组件库。",
        paragraphs: [
          "面向出行焦虑场景的工具，界面绝不能刺眼杂乱或过度炫技。通过情绪板（Moodboard）研讨，我们围绕「共情、包容、可靠、支持、沉稳、精准」六个关键词确立了整套视觉语言。",
          "配色上选用沉稳蓝（#03588C）传递安全信任、暖珊瑚红（#D74A49）标记警示与定位、柔灰白（#F4F4F4）降低户外强光眩光、深炭灰（#2E2E2E）保障舒适对比度，并以琥珀黄（#F4C542）高亮坡度与行动提示；字体搭配 Saira（标题）+ Lato（正文），全套采用视觉辨识速度更快的实心图标与亲和圆角，并沉淀为公开的 Figma 组件系统支撑「筛选 → 比选 → 导航」三大任务。",
        ],
        evidence: [],
        media: ["visual-system"],
      },
      {
        id: "evaluation",
        eyebrow: "双轨评估与诊断",
        title: "21 人量化评估拿到前 10%，但五秒测试揪出了隐藏盲区",
        summary: "UEQ 证实核心实用性与支持感极强（KPI 1.95），五秒回忆测试则精准暴露了筛选页的信息层级问题。",
        paragraphs: [
          "为了既衡量整体体验又检验第一眼扫读效率，我们邀请 21 位测试者完成了标准化用户体验问卷（UEQ，100% 有效问卷），并叠加五秒第一印象记忆测试与定性建议访谈。",
          "UEQ 量化结果十分亮眼：总 KPI 达 1.95（SD 0.64），全部 5 项实用与吸引力维度均进入行业前 10%（Excellent），单题最高分落在「Supportive（支持感 2.5）」「Friendly（友好 2.5）」与「Good（2.5）」——对无障碍工具而言这是极有力的印证。唯有 Novelty（新颖性 1.01，Above Average，SD 高达 1.195）相对偏低：这背后是有意识的权衡（对焦虑通勤者而言，熟悉的地图范式更能降低心理负担），同时也反映出受试者在「理念很新颖」与「地图界面偏常规」之间的分化。",
          "更有价值的反转来自五秒测试：虽然大家一眼就认出这是「无障碍筛选页」，但五秒后仅有 12.5% 能准确说出具体筛选项（62.5% 仅模糊记得一部分，25% 完全记不住细节）。页面传达到了「类别」，却没让「关键细节」立住。",
        ],
        table: {
          caption: "21 份有效 UEQ 基准评估（总 KPI = 1.95, SD = 0.64）与五秒记忆测试对照汇总。",
          headers: ["评估维度", "实测结果", "基准等级与诊断解读"],
          rows: [
            ["UEQ · 吸引力 (Attractiveness)", "2.19", "Excellent（前 10%）——单项 Supportive 2.5、Friendly 2.5 最高"],
            ["UEQ · 清晰度 (Perspicuity)", "2.12", "Excellent（前 10%）——整体任务逻辑清晰易懂"],
            ["UEQ · 效率 (Efficiency)", "2.08", "Excellent（前 10%）——搜索 → 筛选 → 比选流顺畅"],
            ["UEQ · 可控/可靠性 (Dependability)", "2.08", "Excellent（前 10%）——交互可预测，有效降低出行焦虑"],
            ["UEQ · 刺激性 (Stimulation)", "1.89", "Excellent（前 10%）——核心无障碍价值令人振奋"],
            ["UEQ · 新颖性 (Novelty)", "1.01 (SD 1.195)", "Above Average——刻意保留熟悉地图范式，理念 vs. 界面评价分化"],
            ["五秒第一印象测试", "12.5% 准确 · 62.5% 部分 · 25% 未记住", "戳破高分问卷盲区：图标混杂与次要文案过多削弱了细节记忆"],
          ],
        },
        evidence: [],
        media: ["ueq-benchmark"],
      },
      {
        id: "refinement",
        eyebrow: "证据驱动迭代与未来方向",
        title: "从 V1 到 V2 界面降噪，以及面向「社区赋能」的新颖性演进",
        summary: "把评估暴露的每一项短板，直接落成看得见的 UI 改版与清晰的下一阶段演进策略。",
        paragraphs: [
          "针对五秒测试揪出的层级与记忆问题，我们第一时间完成了筛选页的 V1 → V2 改版：将原本色彩风格割裂的混杂图标统一为沉稳蓝线性/实心体系，精简每张卡片下冗余的说明长句（改用渐进式 `?` 提示承接），并大幅强化底部 `Apply Filters` 主按钮尺寸、字重与投影层级。",
          "而针对 UEQ 唯一偏弱的 Novelty（1.01），我们没有为了求新去破坏熟悉的地图交互，而是引入「自我实现（Self-Actualization）」视角，规划了从「被动工具」迈向「社区共创」的演进方向：",
        ],
        features: [
          {
            label: "赋能式抵达反馈文案",
            body: "将冰冷的系统提示（「Navigation Ended」）重塑为肯定个人与社区价值的表达（「Route Verified! You are a Trailblazer, Alex!」），让每一次顺利抵达都成为对安全路径的真实核验。",
          },
          {
            label: "轻量众包验证与徽章认可",
            body: "把日常出行轨迹转化为无障碍路况众包数据，呈现具象贡献（「本次行程为无障碍地图新增 1.3 km 核验路径」）并配以 Community Scout、Pathfinder 等克制徽章，帮助用户从被动受助者转为积极贡献者。",
          },
          {
            label: "市政实时交通数据对接",
            body: "面向后续落地，对接城市公交与地铁实时接口，把坡道状态、车厢轮椅位余量与电梯故障预警从静态概念升级为实时保障。",
          },
        ],
        evidence: [],
        media: ["before-after"],
      },
    ],
    limitations: [
      "本轮 21 人评估采用便利抽样（以同学、朋友与家人为主），整体偏年轻且更熟悉数字产品，尚不能完全代表广泛通勤群体。",
      "课程阶段尚未直接招募真实轮椅使用者或行动不便群体开展实地跟随测试，真实户外光线、单手操控与辅助技术兼容性仍待实测验证。",
      "实时公交坡道状态、轮椅位占用率及社区众包路况核验目前属于清晰界定的未来演进规划，而非已接入市政 API 的上线功能。",
    ],
    nextSteps: [
      "如果继续推进实地验证（与真实残障通勤者共创）：招募轮椅使用者、老年乘客与低视力用户，在真实马德里 EMT 公交线路上验证筛选术语、户外高对比度可读性以及提前一站震动/语音提醒的触发时机。",
      "如果验证 V2 改版成效（复测五秒回忆）：对重构后的 V2 筛选页复测五秒记忆与任务走查，用前后对比数据确认统一图标、精简文案与强化 CTA 是否把具体筛选项记忆率显著提升至 12.5% 以上。",
      "如果验证社区赋能方向（把关尊重感与分寸）：邀请残障用户共同评审「Trailblazer」文案与徽章机制，确保游戏化激励真正带来实用共创价值，避免流于说教或刻板赞美。",
    ],
    mediaText: {
      "hero-process": {
        alt: "EasyGO 高保真四屏手机框流程展示：依次呈现无障碍搜索、约束条件筛选、多维路线比选与分段坡度及无障碍公交到站详情。",
        caption: "EasyGO 核心四屏高保真 Figma 原型流程：搜索 → 约束筛选 → 多维路线比选 → 分段坡度与无障碍车次详情（点击查看大图）。",
      },
      "design-chain": {
        alt: "EasyGO 六阶段端到端 UX 思考链路图：串联痛点与价值主张、7 阶段旅程、点投草图与故事板、情绪板视觉体系、Figma 组件原型与双轨评估迭代。",
        caption: "端到端六阶段 UX 思考链路全览：呈现每个设计产出如何承接上游洞察并反馈至 V2 改版（点击查看大图）。",
      },
      "journey-map": {
        alt: "轮椅通勤者 Fran Costa 的 7 阶段用户旅程图，完整覆盖规划、去车站、候车、上车、乘车、下车与抵达终点，标出情绪波谷与两个关键时刻。",
        caption: "Fran Costa 的 7 阶段用户旅程图：定位候车不确定性与拥挤嘈杂车厢两大痛点峰值（点击查看大图）。",
      },
      "sketches-voting": {
        alt: "贴在工作室窗玻璃上的两张纸面草图与圆点投票记录，分别展示最轻松路线坡度比选与障碍/到站智能提醒。",
        caption: "真实纸面草图与团队贴点投票：收敛出坡度路线比选与提前一站 Smart Alerts 两大核心构想（点击查看大图）。",
      },
      storyboard: {
        alt: "六格手绘核心故事板，描绘轮椅通勤者筛选避阶路线、搭乘带坡道公交、在拥挤车厢收到到站预警并准时抵达的全过程。",
        caption: "六格核心故事板：将胜出概念落地为一次完整、可共情的无障碍通勤故事（点击查看大图）。",
      },
      "visual-system": {
        alt: "由情绪板转译的 EasyGO 无障碍视觉规范：含五组精准色值、Saira 与 Lato 字体搭配、实心图标原则、圆角几何与 Figma 组件清单。",
        caption: "从情绪板到无障碍视觉规范与可复用 Figma 组件体系（点击查看大图）。",
      },
      "ueq-benchmark": {
        alt: "21 份有效问卷的官方 UEQ 基准柱状折线图：吸引力、清晰度、效率、可控性与刺激性五项落入深绿 Excellent 前 10% 区间，新颖性为 Above Average。",
        caption: "官方 UEQ 基准剖面（n = 21，KPI 1.95）：五项维度达行业前 10%，并清晰呈现新颖性的理性权衡（点击查看大图）。",
      },
      "before-after": {
        alt: "EasyGO 筛选页 V1（改版前）与 V2（改版后）并排手机框对比：展示统一蓝色图标、移除冗余长句并增设问号提示、放大底部主按钮。",
        caption: "证据驱动的 V1 → V2 筛选页改版对比：直接解决五秒测试暴露的视觉噪点与细节记忆薄弱问题（点击查看大图）。",
      },
    },
    seo: {
      title: "EasyGO｜端到端无障碍公共交通 UX 思考链路案例",
      description: "完整展示从价值主张、7 阶段旅程、点投草图、情绪板视觉体系到 Figma 原型、21 人 UEQ + 五秒测试与 V2 改版的无障碍出行 UX 案例。",
    },
  },
  "cheeky-chair": {
    title: "Cheeky Chair",
    subtitle: "一把会打招呼、会抗议、会打断你的手形椅子，让日常家具变得有趣",
    eyebrow: "实体交互设计 · 实物原型",
    summary: "一个团队实体交互项目，从一个问题出发：如果家具不再乖乖配合会怎样？我们从 World Café 和身体风暴出发，做了三种粗糙的椅子形态，在评图中选定手形椅，画出它的情绪旅程和使用场景，为每个行为设计传感器和电机，最终在展览上展出一把人可以坐上去、手指会动的全尺寸纸板椅。",
    teaser: "会用机械手指招手或调皮挡座的手掌造型座椅，探索日常家具的趣味实体互动。",
    capabilities: ["交互设计", "实物原型", "传感器与执行器"],
    period: "2026 年 9–10 月",
    context: "KTH 硕士课程项目，Physical Interaction Design & Realization（DH2400）",
    team: "Group 6 研究生团队",
    role: "交互设计，主导用户需求、情绪旅程、场景故事板，以及椅子行为背后的传感器与电机设计",
    contribution: [
      "主导前期交互设计：从用户需求和痛点出发，画出「开心的椅子」和「不开心的椅子」的情绪旅程，以及三个场景故事板。",
      "负责交互中的硬件设计：决定每个行为需要哪些传感器和电机，以及它们如何连接到单片机。",
      "设计单片机控制逻辑：让舵机拉动手指里的线，根据人的动作让椅子收拢、跳舞或推开东西。",
      "参与未来设计：用传感和导电触点让全尺寸椅子能自己做出反应。",
    ],
    methods: ["World Café 与身体风暴", "草图与粗糙形态原型", "同伴评图与投票", "情绪旅程图", "场景故事板", "传感器与执行器映射", "Wizard of Oz 展览演示"],
    tools: ["Arduino 单片机与舵机", "运动、光线与触摸传感", "纸板、弹簧、拉线与布料"],
    challenge: "人们习惯家具被动、听话。课程题目是机器人，我们想做一件有性格的日常物件：人需要注意它、回应它、和它「商量」，同时它永远不能造成伤害。",
    approach: "我们用 World Café 和身体风暴发散想法，在评图中比较三种粗糙的椅子形态，画出椅子的情绪如何随人的行为变化，把每个行为转化为一个传感器输入和一个电机动作，再把手指机构从迷你模型迭代到全尺寸纸板椅。",
    outcome: "一把足够结实、可以坐上去的全尺寸纸板椅，手指会弯曲、推开东西、轻拍后背。展览上它以 Wizard of Oz 方式演示，旁边展出单片机与舵机原型、迷你客厅场景，以及一部展示椅子行为的短片。",
    narrative: {
      hidden: "日常家具从不回应我们怎样对待它，所以人们很少注意到每天依赖的物件。",
      madeVisible: "一把手形椅子：你靠近时它打招呼，你把外套丢在它身上它会推开，它不开心时需要你安慰。",
      decision: "尽管机构更难做，仍选择表现力最强的手形椅，并让每个手势都有一个人能学会的明确触发方式。",
    },
    evidence: [
      { id: "forms", label: "比较的形态", value: "3", interpretation: "摇椅、花朵椅和手形椅，在评图中以粗糙原型展示。" },
      { id: "behaviours", label: "传感器触发的行为", value: "4", interpretation: "靠近时收拢、被拍拍时张开、开心时跳舞、甩开座位上的东西。" },
      { id: "scale", label: "最终原型", value: "全尺寸", interpretation: "一把手指会动的纸板椅，展览上观众可以坐上去。" },
    ],
    sections: [
      {
        id: "brief",
        eyebrow: "起点",
        title: "如果家具不再乖乖配合，会发生什么？",
        summary: "课程题目是机器人。World Café 上一张「捣蛋的桌子」把它变成了一个关于日常物件态度的问题。",
        paragraphs: [
          "World Café 上，一个想法让全组都记住了：一张会逗你、抗拒你、给你惊喜的桌子。椅子不会跑开，抽屉也不会跟你玩游戏。我们想做一件有性格的普通家具，让人不得不和它互动、和它商量。",
          "那些家居物件活过来的故事给了我们灵感：烛台可以很迷人，时钟可以很焦虑，衣柜可以很戏剧化。我们问自己：如果一把椅子活过来，它会是什么性格？答案是：有点调皮。",
        ],
        bullets: [],
        features: [],
        evidence: [],
        media: ["film"],
      },
      {
        id: "ideation",
        eyebrow: "发散",
        title: "先用身体演出来，再画出三种「捣蛋」方式",
        summary: "身体风暴帮我们体会哪些互动是好玩的、哪些只是烦人，并由此得到三种椅子形态。",
        paragraphs: [
          "我们用身体风暴模拟人和一把不情愿的椅子之间可能的互动，然后画出三个方向：该静止时却会摇的摇椅；花瓣开合、挡住座位的花朵椅；手指会动、可以欢迎、拒绝或推开人的手形椅。",
        ],
        bullets: [],
        features: [],
        evidence: [],
        media: ["sketches"],
      },
      {
        id: "critique",
        eyebrow: "评图",
        title: "手形椅赢得投票，也带来了最难的问题",
        summary: "我们展示了三个粗糙原型。同学们认为手指最有表现力，也提醒了机构的难度。",
        paragraphs: [],
        bullets: [
          "表现力强：手指能表达情绪，比如被冒犯时竖中指，开心时比个耶。",
          "难度高：会动的手指会是最难实现的部分。",
          "谁在控制：早期设想用魔杖指挥椅子，但这可能削弱椅子自己的性格，于是我们转而关注人和椅子之间的关系。",
        ],
        features: [],
        evidence: [],
        media: ["lofi-three"],
      },
      {
        id: "behaviour",
        eyebrow: "旅程与场景",
        title: "在做任何动作之前，先画出椅子的情绪",
        summary: "我画出人的行为会怎样改变椅子的情绪，再用三个场景把这种情绪表现出来。",
        paragraphs: [
          "情绪旅程跟随一个人：看到椅子、走近、坐下或把外套丢在上面、然后停留。开心的椅子会随着你走近而变得热情；不开心的椅子在你坐下或丢下外套时情绪下降，等你和它互动后再恢复。这些曲线告诉我们哪些时刻需要椅子做出反应。",
        ],
        bullets: [
          "回家欢迎：椅子蜷着手指等你，你走近时它张开手指热情地打招呼。",
          "不是衣架：把外套丢在它身上，它会生气地把外套推开；拿走外套，它就平静下来。",
          "休息一下：你坐得太久，它会拍拍你的背；站起来摸摸它，它又会邀请你坐回来。",
        ],
        features: [],
        evidence: [],
        media: ["journey", "storyboard"],
        mediaLayout: "pair",
      },
      {
        id: "interaction",
        eyebrow: "传感器与电机",
        title: "让每个手势都有一个人能学会的触发方式",
        summary: "我把每个行为转化为一个传感器输入和一个电机动作，并设计了各个元件如何连接到单片机。",
        paragraphs: [
          "单片机读取传感器，并转动舵机拉动手指里的线。每个行为只有一个明确的原因，人们可以摸清椅子会对什么做出反应，并和它玩起来。",
        ],
        bullets: [],
        features: [],
        table: {
          headers: ["人做了什么", "传感器", "椅子的反应"],
          rows: [
            ["椅子不开心时有人走近", "运动传感器", "手指收拢，挡住座位"],
            ["拍拍、安慰椅子", "触摸", "手指重新张开"],
            ["椅子开心时有人走近", "运动传感器", "手指拍动、跳舞"],
            ["把外套或包放在座位上", "光线传感器被遮住", "手指把它甩开"],
          ],
          caption: "短片和原型背后的交互映射。",
        },
        evidence: [],
        media: ["electronics", "film-dance", "film-coat"],
        mediaLayout: "one-over-two",
      },
      {
        id: "mechanism",
        eyebrow: "机构",
        title: "一拉就弯，一松就回",
        summary: "每根手指由一节节纸板组成，拉线穿过内侧的吸管导向，外侧的弹簧把手指拉回原位。",
        paragraphs: [
          "我们参考机械手的做法，先做了一个迷你模型验证想法：最早用橡皮筋当弹簧，分段的吸管让每个关节依次弯曲。之后迷你模型包上了黄色格纹布和红色的中指，这也成了椅子的视觉标志。",
        ],
        bullets: [],
        features: [],
        evidence: [],
        media: ["mechanism", "mini-progress"],
        mediaLayout: "one-over-two",
      },
      {
        id: "exhibition",
        eyebrow: "放大与展览",
        title: "一把可以坐上去的全尺寸椅子",
        summary: "我们把机构放大到一把纸板椅，结实到观众可以坐上去和它互动。",
        paragraphs: [
          "展览当天，一位组员在全尺寸椅子后面拉线控制手指，这种 Wizard of Oz 的方式让观众在真人尺度上体验椅子的行为。旁边展出了单片机与舵机原型、迷你客厅场景、三幕短片和过程海报。",
        ],
        bullets: [],
        features: [],
        evidence: [],
        media: ["exhibition-chair", "exhibition-table"],
        mediaLayout: "pair",
      },
    ],
    limitations: [
      "展览上的全尺寸椅子由人在后面手动控制；传感器和舵机控制在单独的原型上运行，还没有装进全尺寸椅子。",
      "这是团队项目，本页描述的是小组的过程；我个人负责的部分见「我的角色」。",
      "我们没有做结构化的用户研究，反馈来自评图和展览观众。",
    ],
    nextSteps: [
      "把传感器和舵机控制装进全尺寸椅子，先完整实现一个手势，并检验它看起来仍然是调皮而不是机械。",
      "和观众一起测试每个手势是否被理解成我们想表达的意思，比如推开外套是否让人读出「不耐烦」。",
      "坚守我们给自己定的伦理边界：不收集个人数据、不使用伤人的力度、随时可以让椅子停下。",
    ],
    mediaText: {
      film: { alt: "Chi Chi the Cheeky Chair：三幕短片，之后是设计过程", caption: "Chi Chi the Cheeky Chair 三幕短片（3:22）。也可在 YouTube 观看：youtu.be/3ZSY-VKzzm0" },
      cover: { alt: "黄色格纹布包裹、中指为红色的迷你手形扶手椅，放在一个小客厅场景里。", caption: "迷你版 Cheeky Chair，截自我们的短片。" },
      sketches: { alt: "三种椅子形态的草图：摇椅、花朵椅和手形椅。", caption: "三种「捣蛋」方式：摇椅、花朵椅和手指椅。" },
      "lofi-three": { alt: "桌上的三个粗糙原型：小纸板椅、纸做的花朵椅和红色手指的纸板手。", caption: "评图时展示的粗糙原型。" },
      journey: { alt: "手绘的情绪曲线：开心和不开心的椅子在看到、走近、坐下、停留各阶段的变化，以及外套场景的曲线。", caption: "开心和不开心的椅子的情绪旅程，以及外套场景。" },
      storyboard: { alt: "三个四格故事板：回家欢迎、衣服、休息一下。", caption: "三个场景故事板。插图由 AI 辅助生成，原过程板上已注明。" },
      electronics: { alt: "切割垫上的 Arduino 和面包板，连接着两个舵机和一个传感器。", caption: "单片机与舵机原型。" },
      "film-dance": { alt: "短片截图：纸板小人走近时，迷你椅子举起手指。", caption: "开心的椅子：有人走近时手指拍动、跳舞。" },
      "film-coat": { alt: "短片截图：迷你椅子把座位上的红色外套推开。", caption: "不是衣架：椅子把放在身上的东西甩开。" },
      mechanism: { alt: "单个手指关节示意图：拉线穿过吸管导向，外侧有弹簧，分别展示松开和拉紧两种状态。", caption: "一个关节，松开与拉紧。" },
      "mini-progress": { alt: "迷你模型的三张照片：裸露的手指机构、拉线和电子元件，以及包好布的版本。", caption: "迷你模型：从机构到包布版本。" },
      "exhibition-chair": { alt: "全尺寸纸板椅，手指高高竖起，座位上放着蓝色靠垫。", caption: "展览当天的全尺寸椅子。" },
      "exhibition-table": { alt: "展台上的迷你客厅场景、故事板海报、早期的手形原型和电子元件。", caption: "展台：迷你场景、故事板和电子原型。" },
    },
    seo: {
      title: "Cheeky Chair｜实体交互设计案例",
      description: "一把会打招呼、会抗议、会打断你的手形椅子。KTH 实体交互设计项目：从情绪旅程、故事板到传感器、舵机和全尺寸原型。",
    },
  },
};

export function getLocalizedProject(project: Project, locale: Locale): ProjectData {
  if (locale === "en") return project.data;

  const translation = projectZh[project.id];
  if (!translation) return project.data;

  return {
    ...project.data,
    ...translation,
    sections: translation.sections.map((section) => {
      const base = project.data.sections.find((s) => s.id === section.id);
      return {
        ...section,
        mediaLayout: section.mediaLayout ?? base?.mediaLayout,
      };
    }),
    media: project.data.media.map((item) => ({
      ...item,
      ...(translation.mediaText?.[item.id] ?? {}),
    })),
  };
}

export function homePath(locale: Locale): string {
  return locale === "zh" ? "/zh/" : "/";
}

export function aboutPath(locale: Locale): string {
  return locale === "zh" ? "/zh/about/" : "/about/";
}

export function projectPath(id: string, locale: Locale): string {
  return locale === "zh" ? `/zh/work/${id}/` : `/work/${id}/`;
}

export function alternatePath(pathname: string, locale: Locale): string {
  if (locale === "zh") return pathname.replace(/^\/zh/, "") || "/";
  return pathname === "/" || pathname === "/design-review-demo/" ? "/zh/" : `/zh${pathname}`;
}
