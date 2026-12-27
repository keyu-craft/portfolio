import type { Locale } from "../i18n/content";

export interface OngoingMedia {
  src: string;
  alt: Record<Locale, string>;
  caption: Record<Locale, string>;
}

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
  /** Optional visuals and story; pages without them keep the plain layout. */
  hero?: OngoingMedia;
  route?: { title: Record<Locale, string>; steps: Record<Locale, { label: string; body: string }[]> };
  exploringMedia?: OngoingMedia[];
  progressMedia?: OngoingMedia[];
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
    updated: { en: "Updated Dec 2026", zh: "2026 年 12 月更新" },
    status: { en: "Testing with users", zh: "用户测试中" },
    tag: { en: "KTH · DT2140", zh: "KTH · DT2140 多模态交互" },
    title: {
      en: "Houseplant Lab",
      zh: "Houseplant Lab 多模态植物养护实验",
    },
    subtitle: {
      en: "Mr. Basil is a talking basil plant. We use him to compare spoken and written guidance.",
      zh: "会说话的罗勒 Mr. Basil：比较语音提示和文字提示",
    },
    teaser: {
      en: "A tabletop game where you grow a basil plant with real cubes. It tests whether people do better when the plant speaks or when they read.",
      zh: "一个用实体方块养罗勒的桌面游戏，用来比较听植物说话和看文字提示哪种更好。",
    },
    tags: {
      en: ["Multimodal interaction", "Tangible interaction", "User study"],
      zh: ["多模态交互", "实体交互", "用户实验"],
    },
    summary: {
      en: "Mr. Basil is a 3D basil plant that asks for water, light and nutrients. People answer by placing real cubes on a box. The study compares two ways of asking: voice and text.",
      zh: "Mr. Basil 是一株 3D 罗勒，会提出对水、光照和养分的需要，参与者把实体方块放到盒子上来回应。实验比较语音和文字两种提示方式。",
    },
    latest: {
      en: "The prototype works across three devices and user sessions are running.",
      zh: "原型已在三台设备上联动运行，用户实验进行中。",
    },
    context: {
      en: "M.Sc. course project, Multimodal Interaction (DT2140), KTH",
      zh: "KTH 皇家理工学院多模态交互课程项目（DT2140）",
    },
    period: { en: "November 2026 – January 2027", zh: "2026 年 11 月至 2027 年 1 月" },
    team: { en: "Four graduate students", zh: "四人研究生团队" },
    role: {
      en: "I designed and built the plant display, the voice and text prompts, and the tools the team uses to run each session",
      zh: "设计并实现植物画面、语音与文字提示，以及团队主持实验用的工具",
    },
    stack: {
      en: ["Three.js", "AI generated voice", "Wizard of Oz", "NASA-TLX and UEQ-S surveys"],
      zh: ["Three.js", "AI 生成语音", "绿野仙踪法", "NASA-TLX 与 UEQ-S 问卷"],
    },
    hero: {
      src: "/images/projects/houseplant-lab/hl-hero.webp",
      alt: {
        en: "Mr. Basil, a smiling 3D basil plant, on a phone, next to a second screen that shows his request as text",
        zh: "手机上的 3D 罗勒 Mr. Basil，旁边的副屏用文字显示它的需要",
      },
      caption: {
        en: "The plant looks the same in both versions. Only the way he asks changes.",
        zh: "两个版本里植物完全一样，只有提示方式不同。",
      },
    },
    exploring: {
      en: [
        "When your hands are busy, is it easier to listen or to read? Voice leaves your eyes free, but it is gone once it is spoken. Text stays, but it pulls your eyes away from the plant.",
        "Each person plays the game twice, once with voice and once with text. Half of them start with voice and half start with text. The two rounds ask for the same number of cubes in a different order, so people cannot rely on memory.",
      ],
      zh: [
        "手上正忙的时候，听提示更容易，还是看提示更容易？语音不占用眼睛，但说完就没了；文字一直都在，却会把视线从植物上拉走。",
        "每位参与者玩两轮，一轮语音，一轮文字，一半人先听，一半人先看。两轮需要的方块数量相同、顺序不同，避免靠记忆作答。",
      ],
    },
    exploringMedia: [
      {
        src: "/images/projects/houseplant-lab/hl-growth.webp",
        alt: {
          en: "Mr. Basil on five days, growing from a seed to a full basil plant",
          zh: "Mr. Basil 五天的变化，从种子长成茂盛的罗勒",
        },
        caption: {
          en: "Good care makes Mr. Basil grow. One round covers five days, from seed to full plant.",
          zh: "照顾得当，Mr. Basil 就会长大。一轮包含五天，从种子到成株。",
        },
      },
    ],
    route: {
      title: { en: "How the design changed", zh: "设计是怎么改变的" },
      steps: {
        en: [
          { label: "First plan", body: "Compare a physical robot, a character on a screen and plain text." },
          { label: "One clear question", body: "We kept one plant and one set of words, and compared only voice and text." },
          { label: "A camera reads the cubes", body: "A camera under a clear box recognised a marker on each cube." },
          { label: "Pilot sessions", body: "Changing light made the camera miss cubes. One participant became anxious and kept moving them. The phrase “a single light drink of water” was also confused with the Light cube." },
          { label: "The current version", body: "A team member confirms each cube by hand, so a camera error no longer affects the results. We rewrote the unclear sentences and added a short practice round." },
        ],
        zh: [
          { label: "最初方案", body: "比较实体机器人、屏幕角色和纯文字三种提示。" },
          { label: "聚焦一个问题", body: "只保留一株植物、同一套台词，单纯比较语音和文字。" },
          { label: "用摄像头识别方块", body: "透明盒子下方的摄像头识别每个方块上的标记。" },
          { label: "预实验", body: "光线变化让摄像头漏识别，一位参与者变得紧张，反复挪动方块。“a single light drink of water” 这句话也容易和 Light 方块混淆。" },
          { label: "现在的版本", body: "由组员手动确认每个方块，摄像头误差不再影响结果；同时改写了有歧义的句子，并加入简短的练习。" },
        ],
      },
    },
    progress: {
      en: [
        "Mr. Basil works on a phone, a second screen and a laptop at the same time.",
        "If someone places the wrong cube, he gives a hint, and the first request can be heard or read again. This works the same way in both versions.",
        "The laptop console saves response time, wrong cubes and replays for every round. The study guide keeps the script and the survey codes in one place, so any team member can run a session the same way.",
      ],
      zh: [
        "Mr. Basil 可以在手机、副屏和笔记本电脑上同步运行。",
        "放错方块时会给出提示，并且可以重听或重看原来的要求，两个版本的处理方式一致。",
        "控制台会保存每一轮的反应时间、放错次数和重播次数；实验指南把台词和问卷二维码放在一处，任何组员都能用同样的方式主持。",
      ],
    },
    progressMedia: [
      {
        src: "/images/projects/houseplant-lab/hl-console.webp",
        alt: {
          en: "The console shows Mr. Basil's current request and three buttons for the blue water, yellow light and brown nutrients cubes",
          zh: "控制台显示 Mr. Basil 当前的需要，以及蓝色水、黄色光照、棕色养分三个方块按钮",
        },
        caption: {
          en: "The console: a team member clicks the button that matches the cube on the table.",
          zh: "控制台：组员点击与桌上方块对应的按钮。",
        },
      },
    ],
    upNext: {
      en: [
        "Finish the remaining sessions.",
        "Compare voice and text on response time, mistakes, effort and enjoyment.",
        "Write up what this means for designing guidance when people work with their hands.",
      ],
      zh: [
        "完成剩余的用户实验。",
        "从反应时间、错误、费力程度和愉悦感比较语音与文字。",
        "总结对“动手任务中的提示设计”有什么启发。",
      ],
    },
    links: {
      repository: "https://github.com/keyu-craft/DT2140-Houseplant-MR.Basil",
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
