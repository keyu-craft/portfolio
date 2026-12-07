import type { Locale } from "../i18n/content";

export interface OngoingProject {
  slug: string;
  accent: "blue" | "green" | "violet";
  updated: Record<Locale, string>;
  status: Record<Locale, string>;
  tag: Record<Locale, string>;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  teaser: Record<Locale, string>;
  tags: Record<Locale, string[]>;
  summary: Record<Locale, string>;
  latest: Record<Locale, string>;
  context: Record<Locale, string>;
  period: Record<Locale, string>;
  team: Record<Locale, string>;
  role: Record<Locale, string>;
  stack: Record<Locale, string[]>;
  exploring: Record<Locale, string[]>;
  progress: Record<Locale, string[]>;
  upNext: Record<Locale, string[]>;
  links?: {
    repository?: string;
    demo?: string;
  };
}

export const ongoingProjects: OngoingProject[] = [
  {
    slug: "neighbourhood-studio",
    accent: "blue",
    updated: { en: "Updated Dec 2026", zh: "2026 年 12 月更新" },
    status: { en: "In progress", zh: "进行中" },
    tag: { en: "KTH · DD2364", zh: "KTH · DD2364 课程项目" },
    title: {
      en: "Procedural Neighbourhood Studio",
      zh: "草图引导的程序化街区生成器",
    },
    subtitle: {
      en: "Sketch-guided procedural road and building generation in Unity Web",
      zh: "融合手绘主干道控制与程序化生成的 Unity Web 交互原型",
    },
    teaser: {
      en: "A Unity web tool where you sketch the main roads and the system grows streets and buildings around them.",
      zh: "在 Unity 网页工具里手绘主干道，系统据此自动生成街道和建筑。",
    },
    tags: {
      en: ["Interaction design", "Prototyping", "Usability study"],
      zh: ["交互设计", "原型开发", "可用性对比"],
    },
    summary: {
      en: "Testing whether letting designers sketch primary roads and first-level branches improves perceived control over a parameter-only procedural baseline.",
      zh: "探索让用户手绘主干道与一级支路，相比纯参数程序化生成是否能显著提升设计控制感与易用性。",
    },
    latest: {
      en: "Interactive web UI prototype & Unity SendMessage integration spec published; next up: Unity Web bridge test.",
      zh: "已完成网页交互原型与 Unity SendMessage 英文接入规范并开源；下一步联调 Unity Web 收包测试。",
    },
    context: {
      en: "M.Sc. course project at KTH (DD2364)",
      zh: "KTH 皇家理工学院硕士课程项目（DD2364）",
    },
    period: { en: "November – December 2026", zh: "2026 年 11–12 月" },
    team: { en: "Five-person graduate team", zh: "五人研究生团队" },
    role: {
      en: "UI designer & web integration lead owning the parameter panel, sketch/parameter mode switching and JS-to-Unity bridge contract",
      zh: "负责前端参数面板 UI、草图/参数对照模式交互与 JS → Unity 通信接口规范",
    },
    stack: {
      en: ["HTML / CSS / JS Prototype", "Unity & C# Web Build", "Procedural Generation", "Comparative Usability Study"],
      zh: ["HTML / CSS / JS 原型", "Unity / C# Web Build", "程序化路网生成", "对比可用性评估"],
    },
    exploring: {
      en: [
        "Manual urban block modelling is slow, whereas purely procedural generators often leave designers feeling locked out of structural decisions. Our team is building a hybrid workflow where a user sketches a primary road and first-level branches on a bounded flat site, while constrained branching rules generate secondary streets and simple building volumes around their intent.",
        "To evaluate whether direct sketching genuinely helps, the same underlying generator and parameter controls (secondary road density, building spacing, building height and random seed) power both a Sketch-guided mode and a Parameter-only baseline.",
      ],
      zh: [
        "纯手动搭建街区模型耗时费力，而纯参数驱动的程序化生成又常让设计者失去对空间骨架的控制权。我们正在构建一种混合交互方式：用户在限定场地内手绘主干道与一级支路作为固定约束，系统再据此自动生长二级支路并沿路排布简洁建筑体块。",
        "为了验证手绘引导是否真正提升体验，同一套底层生成器与参数面板（二级路网密度、建筑间距、建筑高度与随机种子）将同时驱动「草图引导模式」与「纯参数对照基线」。",
      ],
    },
    progress: {
      en: [
        "Built and published an interactive HTML/CSS/JS prototype supporting freehand primary road + snapped first-level branch sketching, undo/reset, deterministic seed reproduction, 3D height preview and a structured Parameter-only mode (Straight & Polyline presets).",
        "Aligned the 3-tier road hierarchy with the algorithm sub-team so user-defined primary and first-level roads remain intact while secondary streets branch strictly from first-level paths.",
        "Authored an English Unity Web integration guide (UNITY_WEB_INTEGRATION.md) specifying the JSON SendMessage payload to GenerationBridge.GenerateFromPage and .jslib state callbacks, and pushed the repository to GitHub.",
      ],
      zh: [
        "已构建并公开静态网页交互原型：支持空白场地直接拖拽绘制主干道、8 米吸附绘制一级支路、撤销/重置、确定性随机种子复现、3D 高度预览，以及直线/折线自定义参数对照模式。",
        "与算法同学拉齐三级道路数据口径：保留用户绘制的主干道与一级支路，仅从一级支路生长二级支路并沿路生成合规建筑体块。",
        "输出英文 Unity Web 接入文档（UNITY_WEB_INTEGRATION.md），明确网页通过 SendMessage 向 GenerationBridge.GenerateFromPage 传参的 JSON 结构与 .jslib 回传约定，并已推送至小组公开 GitHub 仓库。",
      ],
    },
    upNext: {
      en: [
        "Confirm canvas ownership, 120×86 m coordinate origin and default preset with the Unity interaction teammate.",
        "Run a local JS → C# SendMessage packet test inside the Unity Web build and freeze the integrated MVP.",
        "Conduct paired peer usability evaluations comparing Sketch-guided vs. Parameter-only control and ease of use ahead of the December demo and final report.",
      ],
      zh: [
        "与负责 Unity 交互的同学敲定 Canvas 归属、120×86 m 坐标原点及默认路网 preset。",
        "在本地 Unity Web build 中跑通 JS → C# 收包与生成回显试验，冻结集成版 MVP。",
        "在 12 月展示与终稿前开展组间互测，对比草图模式与纯参数模式下的感知控制度与任务效率。",
      ],
    },
    links: {
      repository: "https://github.com/keyu-craft/DD2364-Procedural-Neighbourhood-Generation",
    },
  },
  {
    slug: "houseplant-lab",
    accent: "green",
    updated: { en: "Updated Nov 2026", zh: "2026 年 11 月更新" },
    status: { en: "Pre-study", zh: "预研中" },
    tag: { en: "KTH · DT2140", zh: "KTH · DT2140 多模态交互" },
    title: {
      en: "Houseplant Lab",
      zh: "Houseplant Lab 多模态实体交互研究",
    },
    subtitle: {
      en: "Comparing physical Furhat robot voice against screen avatar voice and text in tangible plant care",
      zh: "在实体植物养护任务中对比实体 Furhat 语音、屏幕角色语音与屏幕文字提示",
    },
    teaser: {
      en: "A study comparing a physical robot’s voice, an on-screen character and plain text as guides for caring for real plants.",
      zh: "一项研究：照顾真实植物时，比较实体机器人语音、屏幕角色和文字提示三种引导方式。",
    },
    tags: {
      en: ["Multimodal interaction", "Tangible UI", "Study design"],
      zh: ["多模态交互", "实体交互", "实验设计"],
    },
    summary: {
      en: "A multimodal tangible interaction study pairing physical resource blocks (water, light, fertiliser) with embodied vs. screen-based social cues.",
      zh: "结合实体水/光/肥方块与两盆感应植物的多模态实验，拆解具身形态与提示模态对用户决策和参与感的影响。",
    },
    latest: {
      en: "English pre-study protocol & within-subjects evaluation design drafted; awaiting lab hardware and Furhat booking confirmation.",
      zh: "已拟定英文 pre-study 方案与组内测试指标；待导师确认 Furhat 硬件借用与感应方案。",
    },
    context: {
      en: "M.Sc. Multimodal Interaction project at KTH (DT2140)",
      zh: "KTH 皇家理工学院多模态交互课程项目（DT2140）",
    },
    period: { en: "November – December 2026", zh: "2026 年 11–12 月" },
    team: { en: "KTH graduate research team", zh: "KTH 研究生项目团队" },
    role: {
      en: "Experimental protocol designer defining condition structure, tangible interaction loop and behavioural/subjective metrics",
      zh: "负责预研方案撰写、三条件实验设计、实体交互闭环与主客观评估指标定义",
    },
    stack: {
      en: ["Furhat Social Robot", "Tangible UI (RFID / Vision)", "Multimodal Study Design", "Within-Subjects Evaluation"],
      zh: ["Furhat 社交机器人", "实体交互 (RFID / 视觉标记)", "多模态实验设计", "平衡顺序组内测试"],
    },
    exploring: {
      en: [
        "When an interactive system guides physical actions — such as allocating scarce water, light or fertiliser blocks between two potted plants — how much does physical robot embodiment matter compared with an on-screen agent, and how does spoken guidance compare with text?",
        "Houseplant Lab separates those two questions cleanly across three conditions: (A) physical Furhat robot voice, (B) screen virtual character voice, and (C) the same screen character using text. Comparing A vs. B isolates physical embodiment, while B vs. C isolates cue modality, with resource-scarcity rounds preserving genuine player choice.",
      ],
      zh: [
        "当交互系统引导用户完成实体操作（例如在资源短缺轮次中为两盆植物分配有限的水、光照或肥料实体方块）时，实体机器人的具身存在感相比屏幕虚拟角色有多大差异？语音提示又比文字提示带来了什么变化？",
        "Houseplant Lab 通过三个清晰条件解耦这两个问题：条件 A（实体 Furhat 机器人语音）、条件 B（屏幕虚拟角色语音）、条件 C（同一屏幕角色文字）。A/B 对比隔离具身形态，B/C 对比隔离提示模态，并在资源竞争轮次保留用户自主决策空间。",
      ],
    },
    progress: {
      en: [
        "Completed the English pre-study draft grounding the experiment in foundational tangible UI and social robotics work (Ishii & Ullmer, Underkoffler & Ishii, Bainbridge et al., Moreno & Mayer).",
        "Defined the minimal hardware verification milestone: reliably detect a single physical block across two sensing zones, update plant state, trigger a Furhat or screen prompt, and write clean event logs.",
        "Structured a counterbalanced small-sample within-subjects pilot tracking first-placement accuracy, response time, clarity and engagement ratings, plus open-ended trade-off rationales during scarcity rounds.",
      ],
      zh: [
        "已完稿英文 pre-study 方案，立题衔接实体交互与社交机器人经典文献（Ishii & Ullmer、Underkoffler & Ishii、Bainbridge et al.、Moreno & Mayer）。",
        "明确最小可行硬件验证链路：先验证单个实体方块在两个感应区的位置识别稳定性，再打通状态更新、Furhat/屏幕提示触发与事件日志记录。",
        "规划平衡顺序的小样本组内试测，追踪明确指令下的首次放置正确率、响应时间、清晰度与参与感评分，并收集资源竞争轮次的决策理由。",
      ],
    },
    upNext: {
      en: [
        "Confirm Furhat robot availability, lab booking, network setup and sensing hardware (RFID/NFC vs. top-down marker camera) with course instructors.",
        "Run bench reliability tests on sensing accuracy and event logging before recruiting pilot participants.",
        "Execute pilot sessions across conditions (falling back cleanly to B vs. C if physical Furhat access is constrained).",
      ],
      zh: [
        "向导师确认 Furhat 机器人版本、借用权限、实验室预约与感应硬件方案（RFID/NFC 或俯视标记相机）。",
        "在招募试测参与者前完成感应识别与日志稳定性压测。",
        "按平衡顺序开展预实验采集与分析（若实体机器人受限，则按预案聚焦 B vs. C 模态对照）。",
      ],
    },
  },
  {
    slug: "personal-harness",
    accent: "violet",
    updated: { en: "Updated Dec 2026", zh: "2026 年 12 月更新" },
    status: { en: "Active, still iterating", zh: "已在使用，持续迭代" },
    tag: { en: "Independent · AI Workflow", zh: "独立工具 · AI 协作系统" },
    title: {
      en: "Personal Harness",
      zh: "Personal Harness 跨平台 AI 协作台账系统",
    },
    subtitle: {
      en: "Vendor-neutral context memory, emergent ledger and session handoff across local & web AI tools",
      zh: "打通本地代码助手与网页大模型的个人长期规范、涌现式动态台账与无缝交接协议",
    },
    teaser: {
      en: "A personal system that lets different AI tools share the same notes, rules and task history, so work carries over between them.",
      zh: "一套个人系统，让不同的 AI 工具共享同一份笔记、规则和任务记录，工作可以在工具之间接续。",
    },
    tags: {
      en: ["AI workflow", "Human-AI interaction", "Tool design"],
      zh: ["AI 工作流", "人机协作", "工具设计"],
    },
    summary: {
      en: "A lightweight local-first knowledge harness keeping norms, active threads and structured handoffs synchronised across Claude Code, Codex, Copilot, Antigravity and Web LLMs.",
      zh: "一套轻量本地优先的协作骨架，通过 MCP 工具与纯文本台账，让跨平台 AI 协作者始终共享同一份上下文与最新进度。",
    },
    latest: {
      en: "Running daily across 12 live threads (job search, KTH courses & portfolio) with MCP local sync and Web h pack / h ingest.",
      zh: "已投入日常实战运转 12 条活跃线程（求职、KTH 课程与作品集重构），打通本地 MCP 与网页端双向同步。",
    },
    context: {
      en: "Independent personal productivity & agent-UX system",
      zh: "独立设计的个人效率与 Agent 交互协作系统",
    },
    period: { en: "November 2026 – Ongoing", zh: "2026 年 11 月至今" },
    team: { en: "Solo builder & daily user", zh: "独立设计与日常使用者" },
    role: {
      en: "System designer and builder defining the information architecture, collaboration protocol (AGENTS.md), MCP tool contract and CLI packing workflow",
      zh: "独立完成信息架构、跨端协作协议（AGENTS.md）、MCP 工具契约与命令行打包入库流程设计",
    },
    stack: {
      en: ["MCP (Model Context Protocol)", "Markdown Ledger & Threads", "CLI Pack / Ingest", "Cross-Agent UX"],
      zh: ["MCP 协议集成", "Markdown 动态台账", "CLI 打包 / 入库流", "跨 Agent 交互协议"],
    },
    exploring: {
      en: [
        "Working across multiple AI tools every day — IDE coding agents, CLI assistants and browser-based LLMs — quickly fragments personal preferences, active decisions and project state. Re-explaining background constraints from scratch in every new chat breaks focus.",
        "Personal Harness treats context as a simple, human-readable local filesystem (`1_norms/`, `3_ledger/LEDGER.md`, `4_scratchpad/ACTIVE_HANDOFF.md`) governed by a natural-language collaboration protocol: start by checking the ledger, split long threads into dedicated docs, and record structured handoffs on wrap-up without needing to memorise tool commands.",
      ],
      zh: [
        "日常在多个 AI 平台之间切换（本地 IDE 代理、终端编程助手与网页端大模型）时，个人偏好、关键决策与项目进度极易碎片化，每次开新对话都要重新交代背景。",
        "Personal Harness 把上下文回归到人类可读、无厂商锁定的本地文件结构（`1_norms/` 长期规范、`3_ledger/LEDGER.md` 涌现式动态台账、`4_scratchpad/ACTIVE_HANDOFF.md` 最新交接单），并配合自然语言协作协议实现「启动自动查账、长方案自动拆档、收工自动记账」。",
      ],
    },
    progress: {
      en: [
        "Designed the emergent `T-XX` thread governance model balancing academic coursework, job search, portfolio engineering and everyday reflections on equal footing.",
        "Verified local MCP initialisation and tool discovery (`read_harness_context`, `upsert_ledger_thread`, `save_handoff`) across Claude Code, Codex and GitHub Copilot desktop, alongside direct folder access in Antigravity.",
        "Validated the `h pack` and `h ingest` clipboard pipeline with Web Gemini Ultra, enabling structured JSON updates and long-form `<harness_doc>` artefacts from web chats to merge cleanly back into the local ledger.",
      ],
      zh: [
        "建立涌现式 `T-XX` 线程治理机制，平等管理求职、课程项目、作品集开发与日常学习，单行装不下或长方案自动拆分为 `threads/t-xx.md`。",
        "已在本地 Claude Code、Codex 与 GitHub Copilot 桌面版完成 MCP 初始化与工具枚举验证（`read_harness_context` / `upsert_ledger_thread` / `save_handoff`），并在 Antigravity 实现文件夹直连读写。",
        "跑通 `h pack` 与 `h ingest` 剪贴板联调，支持将 Web Gemini 等网页端产出的结构化台账更新与长文档一键自动入库。",
      ],
    },
    upNext: {
      en: [
        "Sync automatic start-of-session and wrap-up instructions into desktop client app instructions for zero-prompt activation.",
        "Add lightweight thread archiving and monthly digest rollups so completed semester threads stay searchable without cluttering the active ledger.",
      ],
      zh: [
        "将自动查账与收工交接规则进一步同步至桌面端客户端全局指令，实现更彻底的零口令触发。",
        "补充轻量级已完成线程归档与月度回顾视图，让完结课程与项目可检索且不干扰当前聚焦视图。",
      ],
    },
  },
];

export function ongoingPath(slug: string, locale: Locale): string {
  return locale === "zh" ? `/zh/ongoing/${slug}/` : `/ongoing/${slug}/`;
}
