import github from "./github.json"

type Group = "应用" | "开发工具" | "研究" | "网站" | "社区"
type Story = {
  title: string
  shortTitle?: string
  subject: string
  group: Group
  intro: string
  note: string
  tags: string[]
  site?: string
}

// Short original introductions, reviewed against the public repository listings.
// Keep the editorial text separate from changing GitHub counts.
const stories = {
  Ondra: {
    title: "空谷", subject: "AI 陪伴应用", group: "应用",
    intro: "给一个角色起好名字，写下彼此的关系。昨天聊过的事、相处时的情绪，都可以留到下一次对话。",
    note: "角色、记忆和聊天记录保存在自己的设备里。模型和语音可以单独配置，选择在线模型时，推理请求会交给相应的服务商。",
    tags: ["Flutter", "Dart", "长期记忆", "本地优先"], site: "https://ai.ntars.cn/"
  },
  Serica: {
    title: "行简", subject: "中文编程语言", group: "开发工具",
    intro: "用中文给变量取名、写下判断和循环，连标点也可以用中文。行简把这些文字编译成多种目标语言的代码。",
    note: "源程序经过三层中间表示，分别交给不同的代码生成器。项目用 Go 编写种子编译器，并记录了用行简编译自身的过程。",
    tags: ["Go", "编译器", "中文语法", "LLVM IR"]
  },
  Xael: {
    title: "玄玖灵犀", subject: "传统历法与典籍", group: "应用",
    intro: "选一个日子，查看它对应的农历与节气，再从相关典籍里找出这些说法的出处。",
    note: "历法部分在设备上推算日月位置与节气交接时刻。项目同时整理传统术数文献，为算法和原文提供可对照的入口。",
    tags: ["JavaScript", "农历", "文献库", "离线"], site: "https://x.ntars.cn/"
  },
  Desop: {
    title: "Desop", subject: "Windows 桌面定制", group: "应用",
    intro: "为 Windows 桌面加上程序坞、顶部菜单栏、小组件和灵动岛。四个部件都可以单独开关。",
    note: "定制界面在用户态独立运行，保留系统原来的组件。只需要程序坞时，也可以关掉其他部件。",
    tags: ["Rust", "Tauri", "Windows"]
  },
  "Flutter-IDE": {
    title: "Fide", subject: "Flutter 可视化编辑器", group: "开发工具",
    intro: "从画布上摆放控件，在属性面板里调整布局，最后得到项目里可以直接维护的 Dart 源码。",
    note: "设计和开发共用同一份界面代码。离开编辑器以后，仍可用标准 Flutter 工具链编译项目。",
    tags: ["Dart", "Flutter", "代码生成"]
  },
  Relax: {
    title: "悠然", subject: "家庭私有云", group: "应用",
    intro: "把家庭群聊、共同日历、相册和文件放到家里的常开电脑或 NAS 上，每位成员都能从手机接入。",
    note: "服务端由家庭自己管理。比如一次出游，大家可以先共用行程，回来以后再把照片集中到同一台设备。",
    tags: ["Rust", "Flutter", "自托管", "SQLite"]
  },
  NovaKit: {
    title: "NovaKit", subject: "桌面工具箱", group: "应用",
    intro: "把新电脑上经常用到的解压、图片转换、截图标注和批量改名等小工具收进一个应用。",
    note: "工具也覆盖开发时常用的 JSON 处理和文件哈希校验。项目正推进纯 Rust 重构，目标是让这些工具跨平台、离线可用。",
    tags: ["Rust", "文件管理", "离线"]
  },
  Webroit: {
    title: "Webroit", subject: "浏览器里的安卓工具", group: "开发工具",
    intro: "用数据线连上 Android 设备，在支持 WebUSB 的浏览器里传文件、安装应用或查看电池状态。",
    note: "设备操作在浏览器和手机之间完成。它也能作为渐进式网页应用安装，功能会按设备品牌和浏览器支持情况有所不同。",
    tags: ["TypeScript", "WebUSB", "Android", "PWA"], site: "https://adb.ntars.cn/"
  },
  Wacmin: {
    title: "Wacmin", subject: "跨系统应用工具", group: "开发工具",
    intro: "面向同时使用 Mac 和 Windows 的开发者，探索从一端为另一端打包应用，以及跨系统运行应用。",
    note: "项目把两种打包方向和两种运行方向拆开维护，并提供 MCP 接口。各方向成熟度不同，部分能力仍在实验。",
    tags: ["JavaScript", "macOS", "Windows", "MCP"]
  },
  "Taycho-OS": {
    title: "太初", subject: "操作系统研究", group: "研究",
    intro: "太初计划用行简编写操作系统，研究内存管理、权限边界、进程通信和窗口显示。",
    note: "这个仓库记录的是底层系统的设计与开发。你正在使用的同名桌面是星玖工作室的网页作品集，运行在浏览器里。",
    tags: ["Serica", "微内核", "ARM64"]
  },
  Chiubay: {
    title: "玖白", subject: "通用智能研究", group: "研究",
    intro: "从基础数学运算开始，逐步写出自动微分、神经网络和训练循环，观察学习能力如何形成。",
    note: "研究不依赖预训练模型。每轮实验都留存记录，便于回看参数、实验条件和结果之间的关系。",
    tags: ["Python", "NumPy", "机器学习", "实验"]
  },
  TapMC: {
    title: "TapMC", subject: "Minecraft Java 版启动器", group: "应用",
    intro: "围绕游戏实例、模组和启动流程设计的多端启动器，计划覆盖桌面系统、Android 和 HarmonyOS。",
    note: "Rust 核心处理下载、解压和进程管理，Flutter 负责各端界面。iOS 的定位是遥控端。",
    tags: ["Rust", "Flutter", "游戏工具"]
  },
  Amphoreus: {
    title: "翁法罗斯", subject: "交互叙事与世界模拟", group: "研究",
    intro: "在浏览器里研究书页交互与基于随机种子的世界模拟。同一个种子能重现同一条历史进程。",
    note: "项目包含非官方的爱好者研究。作品集仅介绍其交互和模拟方法，相关原作与素材权利归各自权利人。",
    tags: ["Flutter Web", "Dart", "确定性模拟"]
  },
  "Gitrule-skill": {
    title: "Gitrule", subject: "工程规范集", group: "开发工具",
    intro: "把一个项目从立项、开发到测试和交付的常见问题，整理成可逐项查阅的中英文工程规范。",
    note: "规范也可通过命令行、MCP 或 Skill 接入开发工具，方便在工程现场查询对应阶段的要求。",
    tags: ["Python", "CLI", "MCP", "规范"]
  },
  "lmstudio-zh-cn": {
    title: "LM Studio 汉化", shortTitle: "LM 汉化", subject: "简体中文界面补丁", group: "开发工具",
    intro: "面向 Windows、macOS 和 Linux 的 LM Studio 简体中文界面补丁，减少在英文菜单里查找选项的时间。",
    note: "除了已有语言文件可以覆盖的文本，也处理界面中直接写入的文案。使用前需要核对软件版本与补丁的兼容性。",
    tags: ["Python", "本地化", "LM Studio"]
  },
  Apex: {
    title: "星玖工作室", subject: "工作室官网", group: "网站",
    intro: "星玖工作室的公开门牌，汇集开发者介绍、重点项目和对外联系方式。",
    note: "站点以静态网页组织项目入口，访客可以从这里找到空谷、行简和玄玖灵犀各自的公开资料。",
    tags: ["HTML", "CSS", "JavaScript"], site: "https://www.ntars.cn/"
  },
  ntars: {
    title: "ntars", subject: "GitHub 个人主页", group: "网站",
    intro: "白玖玄在 GitHub 上的个人介绍，记录独立开发方向和星玖工作室的三个重点项目。",
    note: "中英文自述里列有各项目的技术选型、发布状态、许可和相关站点，方便读者找到对应的源代码。",
    tags: ["GitHub", "Markdown", "个人主页"]
  },
  localization: {
    title: "localization", subject: "LM Studio 翻译协作", group: "社区",
    intro: "从上游项目分出的 LM Studio 本地化仓库，用于翻译协作。",
    note: "这是 GitHub 上的公开 Fork。它与独立维护的简体中文补丁分开列出，引用时请同时留意上游仓库的许可。",
    tags: ["Fork", "翻译", "LM Studio"]
  }
} satisfies Record<string, Story>

export type Project = Story & typeof github.repos[number] & {
  name: keyof typeof stories
  version?: { tag: string; date: string }
}
export const featuredNames = ["Ondra", "Serica", "Xael"]
export const snapshot = github
export const total = github.contributions.reduce((a, b) => a + b, 0)
export const stars = github.repos.reduce((sum, repo) => sum + (repo.fork ? 0 : repo.stars), 0)
const releases: Record<string, Project["version"]> = github.versions

export const projects: Project[] = github.repos.map(repo => {
  if (!Object.hasOwn(stories, repo.name)) throw new Error("缺少仓库介绍 " + repo.name)
  const name = repo.name as Project["name"]
  return { ...repo, ...stories[name], name, version: releases[name] }
}).sort((a, b) => b.pushed.localeCompare(a.pushed))

export function projectNamed(name: string) {
  return projects.find(item => item.name.toLowerCase() === name.toLowerCase())
}

export const featured = featuredNames.map(name => {
  const item = projectNamed(name)
  if (!item) throw new Error("重点项目不在资料库中 " + name)
  return item
})
export const catalog = [...featured, ...projects.filter(p => !featuredNames.includes(p.name) && !p.fork && p.name !== "ntars")]

export function matches(item: Project, query: string) {
  const text = [item.name, item.subject, item.title, item.group, item.intro, item.language, ...item.tags].join(" ").toLowerCase()
  return query.trim().toLowerCase().split(/\s+/).every(phrase => text.includes(phrase))
}

export function projectLabel(item: Project) {
  return item.name === item.title ? item.title : item.title + " " + item.name
}
