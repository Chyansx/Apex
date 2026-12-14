[简体中文](README.md) | [English](README_EN.md)

# Apex

## Taycho OS 1.1

星玖工作室的官网首页。点「玖」查看白玖玄（[@ntars](https://github.com/ntars)）的 GitHub 资料、仓库与贡献日历。点「展开项目」浏览 16 项作品，或通过「作品漫游」体验三个精选项目。

| 精选项目 | 可以在首页体验 | 公开入口 |
| --- | --- | --- |
| 空谷 Ondra | 在预设对话里选择一条记忆 | [官网](https://ai.ntars.cn/) · [项目](https://github.com/ntars/Ondra) |
| 行简 Serica | 对照中文程序与四种目标代码 | [项目](https://github.com/ntars/Serica) |
| 玄玖灵犀 Xael | 选择日期、查看农历 | [官网](https://x.ntars.cn/) · [项目](https://github.com/ntars/Xael) |

示例在浏览器内运行。GitHub 数据取自 2026-12-14 的公开快照，包含 18 个仓库。个人介绍仓库与一个派生仓库只在 GitHub 页展示。网页不调用外部模型、编译器或 GitHub API，显示偏好与收藏保存在浏览器本地。

### 预览与维护

- 直接打开根目录的 `index.html`，或在仓库根目录运行 `python -m http.server 8000 --bind 127.0.0.1`，访问 <http://127.0.0.1:8000/>。部署只需提供该 HTML，保留原有域名验证文件。请勿让托管平台重写内联脚本，否则会破坏 CSP 摘要。
- 维护源码在 [taycho/](./taycho/README.md)。在该目录使用 Node.js 24 与 pnpm 11.25.0，依次运行 `pnpm install --frozen-lockfile`、`pnpm check`、`pnpm test`、`pnpm build`。把 `dist/index.html` 复制到仓库根目录，再运行 `node scripts/check-page.mjs ../index.html`。浏览器回归和公开资料更新步骤见维护说明。
- 新首页使用原生浏览器 API，山景按真实高程绘制。旧版的静态资源、`manifest.json` 和 `sw.js` 仍保留。新首页不注册 Service Worker。上线前请用访问过旧站的浏览器复核缓存更新。
- 网站代码适用 [MIT](./LICENSE)。有关字体、地形、标识与构建工具，请参阅 [第三方声明](./THIRD-PARTY.md) 和 [来源说明](./taycho/SOURCES.md)。

<details>
<summary>旧版官网说明存档（含原项目索引、版本和部署方式）</summary>

以下记录对应替换前的官网。新版的运行方式、项目数量与数据来源以上文为准。

**星玖工作室（Ntarstudio）的官网，以及三个项目的总索引。**

The official site of Ntarstudio — and the index to three projects.

> **本仓库的双重身份**：它既是工作室官网的源码（一个 HTML、一份样式表、几个原生脚本），也是**三个项目的总索引**。本文的重点是后者：介绍每个项目是什么、做到哪一步、去哪里看。网站自身的实现细节压缩在第五章，不占主要篇幅。

![Status](https://img.shields.io/badge/status-online-2ea44f?style=flat-square)
[![GitHub license](https://img.shields.io/github/license/ntars/Apex?style=flat-square)](./LICENSE)
[![GitHub Star](https://img.shields.io/github/stars/ntars/Apex?style=flat-square)](https://github.com/ntars/Apex/stargazers)
[![GitHub Fork](https://img.shields.io/github/forks/ntars/Apex?style=flat-square)](https://github.com/ntars/Apex/network/members)
![GitHub Repo size](https://img.shields.io/github/repo-size/ntars/Apex?style=flat-square&color=3cb371)

[![Live](https://img.shields.io/badge/live-www.ntars.cn-0078d4.svg?style=flat-square)](https://www.ntars.cn/)
[](#)
[![Build](https://img.shields.io/badge/build-none-2ea44f.svg?style=flat-square)](#)

---

## 一、项目名称与定位

> **仓库描述 / Description**：`星玖工作室官网与三个开源项目总索引：一个 HTML、一份样式表、几个原生脚本 | The Ntarstudio official site and an index of three open-source projects, in one HTML file and a stylesheet.`
>
> **话题标签 / Topics**（20 个，仅英文）：`static-site`, `vanilla-css`, `vanilla-javascript`, `no-framework`, `no-dependencies`, `single-page`, `landing-page`, `portfolio-site`, `studio-website`, `personal-website`, `pwa`, `service-worker`, `responsive-design`, `dark-mode`, `chinese-website`, `ntarstudio`, `frontend`, `html`, `css`, `javascript`

**名称**：Apex，意为顶点。作为工作室的官网，它承担的是「入口」而非「产品」的角色。

**一句话定位**：一个零依赖、零构建的单页静态站，用最少的代码把「这是谁、在做什么、去哪里看」三件事说清楚。

**定位的三条边界**：

1. **它是门牌，不是展厅**。不承载产品功能、不做在线演示、不内嵌文档站。访客要往下走，链接直达对应项目。
2. **它是静态文件，不是应用**。没有后端、没有数据库、没有账号体系。所有内容硬编码在 `index.html`，改一行文字就是一次提交。
3. **它是索引，不是内容源**。项目的真实信息在各项目自己的仓库与站点，本页只做汇总与跳转，不重复建设。

**为什么这个仓库的 README 要重点介绍项目**：官网首页的「星玖工作室出品」区块列出了全部三个项目。这个列表与本文第三章、与 GitHub 自述文件三处同源。**任何想快速了解工作室在做什么的人，看这一页就够了**，不必逐个仓库翻。

---

## 二、项目简介

### 2.1 背景

工作室官网最常见的两种失败方式：一是做成 CMS 驱动的多页站，结果半年不更新，内容比产品还旧；二是做成炫技式的作品集，动画堆满首屏，访客找不到项目入口。

### 2.2 要解决的问题

访客打开首页，应当立即获得三个答案：**这是谁、他们在做什么、去哪里看**。超过三秒还没答出来，页面就是失败的。

### 2.3 核心思路

站点的全部职责只有三项：

| 职责 | 做法 |
|---|---|
| 建立品牌识别 | 首屏把「星玖工作室 / Ntarstudio / Ntars」三个称呼对应起来 |
| 导向开源项目 | 三张卡片直连正式地址 |
| 信息如实 | 未上线、已下线的信息一律不出现在页面、关键词、结构化数据里 |

### 2.4 适用场景

- 小型独立工作室的官方门牌页；
- 需要长期稳定、几乎零维护的静态站；
- 作为「零构建前端」的教学样本（一个 HTML 如何组织好一个站点）。

### 2.5 非目标

本站不做的事同样明确：

- 没有账号、没有表单、没有 Cookie、没有统计埋点、没有广告、没有后端接口；
- 不使用 jQuery / Vue / React / UI 组件库，不使用 Tailwind，不使用 Vite / Webpack / Rollup；
- 不写 localStorage（唯一例外见 5.1 节的主题说明：刻意不写）。

---

## 三、核心功能

首页「星玖工作室出品」区块展示三个项目，按项目名的拉丁字母升序排列；每个项目标注自己的状态，状态口径见 3.2。

**三个项目 = Ondra、Serica、Xael。** 只展示最能代表工作室的三个项目；GitHub 是承载这些项目的平台，不算项目。

### 3.1 全部项目（按名称 A–Z）

> 三个项目统一按项目名的拉丁字母升序排列，不按状态分组；新增项目插入对应位置，不追加到表尾。与官网 `PROJECTS` 数组、[ntars 主页](https://github.com/ntars/ntars) 三处同源，状态口径见 3.2。

#### 空谷 Ondra · 正式版 1.0.3

| | |
|---|---|
| 是什么 | 全插件式桌面 AI 陪伴体：界面只读插件投影，情绪、记忆、上下文是三个核心机制，数据全留本机 |
| 技术 | Flutter（桌面与 Web）· Cordis 4.1.0（插件框架）· dsh 内核（Node） |
| 版本 | 正式版 `1.0.3`（tag `1.0.3`） |
| 平台 | macOS / Windows / Android 正式版安装包在 Release 页；Web 可构建；iOS / OHOS 仅有工程 |
| 许可 | MIT |
| 入口 | <https://ai.ntars.cn/> |
| 仓库 | <https://github.com/ntars/Ondra> |

三个核心机制：情绪（带惯性的状态量）、记忆（11 环链路）、上下文（冻结前缀 + 增量注入 + 预算装箱）。插件清单当前 18 条；装配层 active id 当前 94 个，可逐条开关。

**为什么值得看**：它把「陪伴」拆成可分别工程化的机制，启动时序与插件装配口径以《Ondra-引擎开发手册》为准；界面与插件之间只有投影一层，页面不持有插件内部状态。

#### 行简 Serica · `1.0.0`，M9 自举达标

| | |
|---|---|
| 是什么 | 面向多端同步应用的编程语言：全中文表达，源码扩展名 `.serica`，命令行入口 `serica`，产物是原生可执行文件 |
| 技术 | Go（种子编译器 stage0）· 自举路线 · LLVM IR / Rust / C / Go 四目标 |
| 版本 | `1.0.0`（M9，自举三判据全部达标）；四目标接通，`go run ./seed gate` 六项全绿 |
| 规模 | `seed/` 当前 40562 行 Go（36 个 `func Test`），另 596 行 C 运行时模板；自举未开始 |
| 许可 | MIT |
| 平台 | 已验证 macOS arm64，其余平台未验 |
| 仓库 | <https://github.com/ntars/Serica> |

设计上，种子编译器以三层 IR 衔接现成后端，LLVM IR / Rust / C / Go 四目标均可产出可执行文件；中文标点在词法层参与语法，诊断同时给出码位列与显示列。**当前边界**：gate 仍有 1 项 Python 前端失败，自举未开始，不承诺版本兼容。

**为什么值得看**：它把「中文不只是关键字翻译」写成可复核的工程约束——5000 行种子上限、逐行归因表、自举后删除种子，以及用一条 `file` 验收产物类型——而不是一份只谈愿景的文档。

#### 玄玖灵犀 Xael · 产品已上线

| | |
|---|---|
| 是什么 | 本地离线的中华文化术数文献库，22 项功能从零演算，不查表、不联网 |
| 技术 | JavaScript（零依赖）· PWA · 微信小程序 · uni-app |
| 版本 | 1.1.0 |
| 许可 | MIT |
| 入口 | <https://x.ntars.cn/> |
| 仓库 | <https://github.com/ntars/Xael> |

覆盖四柱八字、紫微斗数、奇门遁甲、大六壬、六爻、梅花易数、玄空飞星与黄历择吉。历法底座用天文级数实时求朔，不依赖历表；20 部公版古籍作为底本，逐条校正并标注证据强度。微信小程序与公众号同名可搜到。

**为什么值得看**：它把「不查表、能算就算」这条原则贯彻到了底，且对每条结论都标注了文献依据与不确定处。

### 3.2 状态口径

**官网状态与产品状态不等价**——官网在跑不代表软件能装，软件在跑也不代表官网能开。

| 项目 | 状态 | 含义 |
|---|---|---|
| Ondra | 已发布正式版 | `1.0.3`（tag `1.0.3`）：macOS / Windows / Android 安装包在 Release 页，Web 可构建 |
| Xael | 产品已上线 | 有正式版本（`1.1.0`），可下载可用 |
| 行简 Serica | 1.0.0（M9） | 四目标可编译、自举三判据达标；`gate` 六项全绿；正式版已发布 |

---

## 四、核心特性

### 亮点一：三个项目集中呈现，三处口径同源

- **亮点名称**：单页总索引。
- **价值**：解决「想知道这个工作室在做什么，得逐个仓库翻」的问题。
- **实现方式**：首页卡片、本文第三章、GitHub 自述文件三处列出同一份清单，状态口径一致。
- **差异化**：多数个人主页只列已发布项目，或者散落在多个仓库的 README 里。
- **证据**：三处的项目名称、状态、链接逐条对应，见 3.2 节的状态表。

### 亮点二：零依赖零构建，改完刷新即生效

- **亮点名称**：无工具链。
- **价值**：解决「半年不更新就再也跑不起来」的问题。依赖越多，一年后 `npm install` 失败的概率越高。
- **实现方式**：仓库里没有 `node_modules`、没有 `package.json`、没有锁文件。`python3 -m http.server 8000` 即可本地预览。
- **差异化**：多数「极简站点」仍在用 Vite 或 Webpack，理由是「反正模板有」。
- **证据**：仓库根目录无 `package.json`；部署路径为「推 main → EdgeOne Pages 自动发布」。

### 亮点三：主题跟随系统，首帧不闪白

- **亮点名称**：两帧锁定的首帧主题。
- **价值**：解决暗色系统下打开页面时的一下白闪。
- **实现方式**：`<head>` 里同步执行的内联脚本读 `prefers-color-scheme`，结果写入 `<html data-theme>`；脚本先加 `theme-lock` 抑制过渡，主题落定后连续两帧 `requestAnimationFrame` 才移除。
- **差异化**：常见做法是等 `DOMContentLoaded` 再设主题，或干脆不做防闪。
- **证据**：`html:not(.theme-lock)` 下的统一 0.5s 过渡规则。

### 亮点四：卡片光晕跟着指针走，不动 DOM

- **亮点名称**：CSS 变量驱动的指针光晕。
- **价值**：解决「悬停效果引发布局重排」的问题。
- **实现方式**：`app.min.js` 算出指针相对卡片的坐标写进 `--mouse-x` / `--mouse-y`；卡片 `::before` 用 `radial-gradient` 画出跟随的光晕。
- **差异化**：常见的跟随光晕用 JS 移动绝对定位元素，每次 `mousemove` 都触发合成层重排。
- **证据**：`app.min.js` 全文只做坐标计算与变量写入。

### 亮点五：弹窗滚动的两个易错点都被处理

- **亮点名称**：滚动条补偿与退场方向。
- **价值**：解决两个几乎所有自建弹窗都会犯的错——打开时页面右移，关闭时面板被「吸」向一角。
- **实现方式**：打开时补 `padding-right` 再设 `overflow: hidden`；关闭时等 `opacity` 过渡结束（含 500ms 兜底定时器）再恢复滚动，退场仅过渡 `opacity`，不碰 `transform`。
- **差异化**：改 `transform` 会让面板朝变换原点移动，观感上像被吸附。
- **证据**：`prefers-reduced-motion` 下动画被跳过，500ms 定时器是唯一保证弹窗能关掉的路径。

---

## 五、设计细节与工程取舍

**本章是本文中唯一讲网站自身实现的部分。** 篇幅有意压缩——项目介绍才是重点。

### 5.1 主题：跟随系统，手动可覆盖，刷新不记住

双击「星玖工作室出品」可手动翻转，并同步 `<meta name="theme-color">`，让移动端地址栏同色。

**手动状态不写 localStorage——这是故意的。** 官网的默认体验是跟随系统，多存一个开关就多一处需要解释的状态。刷新即回到系统偏好。

### 5.2 页面五块

页面自上而下五块：问候区、分割线、项目区、右上角联系我们入口、页脚。外加四个常驻叠加层（烟花 canvas、拖尾 canvas、背景粒子 canvas、底部装饰）。

没有路由，没有虚拟 DOM，滚动由浏览器原生完成。

### 5.3 问候区的三档设备

| 设备 | 判定 | 显示 |
|---|---|---|
| 手机 | 视口 < 768px | Hi, I'm **Ntars** |
| 平板 | 768–1180px 且具备触摸 | 横屏工作室模式，竖屏个人模式 |
| 桌面 | 其余 | Hi, We're **Ntarstudio** |

平板判定额外要求 `ontouchstart in window` 或 `navigator.maxTouchPoints > 0`，否则大窗口桌面浏览器会被误判。

### 5.4 项目卡片：配置驱动

卡片由 `PROJECTS` 数组渲染，三个条目各含标题、描述、链接、可选图标四个字段。`grid-template-columns: repeat(auto-fill, minmax(240px, 1fr))`，间距 16px，桌面三列、窄屏一列，不需要写媒体查询。

改项目状态是改一行数据，不是改一段 HTML——避免「改了卡片忘了改元信息」和「卡片结构漂移」两类历史问题。

### 5.5 脚本分六个文件而不是一个

| 文件 | 职责 |
|---|---|
| `security.js` | 禁用选中/复制/右键/快捷键，篡改监测 |
| `app.min.js` | 卡片光晕：指针坐标 → CSS 变量 |
| `anime.js` | anime.js v2.0.2（第三方，MIT，不修改） |
| `firework.js` | 烟花粒子 |
| `trail.js` | 指针拖尾 |
| `bg.js` | 背景粒子与连线 |

每个文件只负责一件事，出现问题时可以单独移除。唯一的硬依赖是 `firework.js` 依赖 `anime.js`，因此加载顺序固定为 `security → app.min → anime → firework → trail → bg`。

### 5.6 缓存版本号是最容易忘的一步

**`CACHE_NAME` 当前为 `ntarstudio-v13`。** 只要动了预缓存清单里的任何资源（包括通过 CDN 引入的 Typed.js），就必须升版本号，否则回访用户会长期停在旧缓存上。

### 5.7 安全防护的诚实边界

`security.js` 拦截选中、复制、剪切、右键、拖拽、F12 与查看源码类快捷键。

**需要说清楚的是：这些措施只提高随手复制的门槛，不构成任何内容保护。** 前端代码对访问者始终可见，任何脚本都改变不了这一点。

### 5.8 CSP 白名单

| 指令 | 取值 |
|---|---|
| `default-src` / `script-src` | `'self'`、内联、`https://unpkg.com` |
| `img-src` | `'self'` 与 `data:` |
| `frame-src` / `object-src` | `'none'` |
| `connect-src` | `'self'`（页面不发起外部接口请求） |

另带 `nosniff`、`X-Frame-Options: DENY`、`referrer: no-referrer`。

### 5.9 三处口径同改的纪律

项目状态变化（上线、下线、换域名）时，以下三处必须同时更新：

1. `index.html` 的 `PROJECTS` 数组；
2. 本文第三章「三个项目」；
3. GitHub 自述文件 `ntars/ntars` 的项目表。

**已下线项目不得以任何形式回流**——不出现在页面、关键词或结构化数据里。

---

## 六、技术栈与依赖清单

### 6.1 技术栈

| 层 | 选型 |
|---|---|
| 结构 | 原生 HTML5，语义标签 + `role` 补充 |
| 样式 | 原生 CSS：自定义属性 + Grid + Flexbox |
| 交互 | 原生 JavaScript（以 ES5 语法为主） |
| 动画 | anime.js v2.0.2，仅烟花粒子使用 |
| 字体 | 系统字体栈，不加载网络字体 |
| 离线 | Service Worker + Web App Manifest |
| 部署 | EdgeOne Pages |

### 6.2 第三方组件

| 组件 | 版本 | 版权人 | 许可 | 引入方式 | 用途 |
|---|---|---|---|---|---|
| anime.js | v2.0.2 | Julian Garnier (2017) | MIT | 整文件内嵌 | 烟花时间轴与缓动 |
| Typed.js | 2.0.16 | Matt Boldt | MIT | unpkg CDN + SW 预缓存 | 问候语打字 |

### 6.3 明确未使用

第三方网络字体 · 第三方图标库 · 前端框架与 UI 库 · 统计与埋点 · 广告与评论客服组件 · Cookie 与本地存储写入 · 后端接口与数据库。

### 6.4 间接依赖

无。不存在传递依赖。

---

## 七、安装与部署

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

没有构建步骤，改完刷新即生效。Service Worker 只在 `localhost` 或 HTTPS 下注册，`file://` 不支持。

**部署只有一条路**：推 `main` → EdgeOne Pages 自动发布，主域名 `www.ntars.cn` 指向该站。仓库不含任何 workflow 文件。

---

## 八、快速开始

### 8.1 看项目

直接读本文第三章「三个项目」，或访问首页 <https://www.ntars.cn/>。

### 8.2 本地跑网站

1. `git clone https://github.com/ntars/Apex.git`
2. `cd Apex && python3 -m http.server 8000`
3. 浏览器打开 `http://localhost:8000`
4. 双击「星玖工作室出品」验证主题切换
5. 拖窄窗口到 768px 以下验证手机模式文案
6. 点击右上角「联系我们」验证弹窗

---

## 九、配置说明

本站无配置文件。所有可调内容集中在三处：

| 内容 | 位置 | 改什么 |
|---|---|---|
| 项目卡片 | `index.html` 的 `PROJECTS` 数组 | 标题、描述、链接、可选图标 |
| 主题色 | `assets/css/base.css` 的 `:root` 与 `[data-theme="dark"]` | CSS 自定义属性 |
| 缓存版本 | `sw.js` 的 `CACHE_NAME` | 动了预缓存资源就必须升版 |

---

## 十、API 与模块说明

本站无 API。脚本模块职责见 5.5 节。加载顺序固定：`security → app.min → anime → firework → trail → bg`。

---

## 十一、目录结构

```text
Apex/
├── index.html                 # 结构 + 元信息 + 四段内联脚本
├── manifest.json              # PWA 清单
├── sw.js                      # Service Worker
├── LICENSE                    # MIT 全文
├── THIRD-PARTY.md             # 版权与第三方声明
├── README.md / README_EN.md
└── assets/
    ├── css/
    │   └── base.css           # 唯一被加载的样式表
    ├── js/
    │   ├── security.js
    │   ├── app.min.js
    │   ├── anime.js           # 第三方，MIT
    │   ├── firework.js
    │   ├── trail.js
    │   └── bg.js
    └── img/                   # 自研 N+T 词标与 PWA 图标
```

---

## 十二、性能表现

| 指标 | 数值 | 说明 |
|---|---|---|
| 构建步骤 | 0 步 | 无打包、无压缩流程 |
| 首屏外链 | 1 个 | Typed.js（unpkg CDN，已预缓存） |
| 网络字体 | 0 | 系统字体栈 |
| 布局重排 | 0 | 光晕仅改 CSS 变量 |
| 二次访问 | 走缓存 | Service Worker 缓存优先 |

---

## 十三、安全与隐私

| 维度 | 做法 |
|---|---|
| Cookie | 不使用 |
| 本地存储 | 不写入（主题手动状态刻意不持久化） |
| 统计埋点 | 无 |
| 第三方请求 | 仅 Typed.js（unpkg CDN） |
| CSP | 声明白名单，`object-src` / `frame-src` 为 `'none'` |
| 点击劫持 | `X-Frame-Options: DENY` |
| 引用泄漏 | `referrer: no-referrer` |

**前端内容保护的诚实说明**：`security.js` 只提高随手复制的门槛，不构成任何内容保护。

---

## 十四、兼容性说明

| 环境 | 状态 | 说明 |
|---|---|---|
| 现代浏览器 | ✅ 完整 | 原生 CSS 自定义属性 + Grid |
| 旧版浏览器 | ⚠️ 降级 | 脚本以 ES5 语法为主；主题不生效但内容可读 |
| 手机（< 768px） | ✅ | 满宽单列 |
| 平板（768–1180px 触摸） | ✅ | 横竖屏双模式 |
| 桌面（≥ 1180px） | ✅ | 三列卡片 |
| `file://` 直接打开 | ⚠️ 部分 | Service Worker 不注册，其余正常 |

---

## 十五、已知问题与限制

1. **缓存版本号依赖人工**：`CACHE_NAME` 忘记升版会导致回访用户长期停在旧缓存，且不会有任何报错。
2. **主题手动状态不持久化**：刷新后回到系统偏好，这是刻意设计而非缺陷。
3. **平板端禁用点击切换主题**：模式由方向决定，手动状态会与方向判定冲突。
4. **前端内容保护无效**：`security.js` 只提高门槛。
5. **Typed.js 走 CDN**：unpkg 不可达时打字效果失效，但不影响其余内容。
6. **未发布项目的卡片无可下载内容**：这是状态如实标注的代价，换来的是「不把规划说成已实现」。

---

## 十六、更新日志

更新日志统一写在 **GitHub 发行版**页面：<https://github.com/ntars/Apex/releases>

README 描述站点当前状态，发行版记录每次改了什么，两者不混写。

---

## 十七、后续路线图

1. **缓存版本自动化**：用构建时的资源哈希替代手写 `CACHE_NAME`。
2. **卡片图标**：三个项目的图标备好后挂载，当前均为 `icon: null`。
3. **无障碍审计**：已有 `role`、`tabindex`、`aria-*`，但未做完整的键盘走查与读屏测试。
4. **减少第三方依赖**：Typed.js 功能简单，可用约 40 行原生代码替代。
5. **OG 预览图**：当前无 `og:image`，社交平台分享时无缩略图。

---

## 十八、参与贡献

### 18.1 改动前自查

1. 三张卡片的标题、描述、链接与项目真实状态一致；
2. `description`、`keywords`、`og:*`、JSON-LD、`canonical` 与正文口径同步；
3. 动了预缓存里的资源，`sw.js` 的 `CACHE_NAME` 已升版；
4. 亮色与暗色两套主题都看过；
5. 手机、平板、桌面三档宽度下无截断与溢出；
6. 弹窗打开时背景不滚、关闭后滚动位置不跳；
7. **项目状态变化时三处同改**（`PROJECTS` 数组、本文第三章、GitHub 自述文件）。

### 18.2 发布纪律

- 内容变更后必须检查 `CACHE_NAME`；
- 项目状态变化时，卡片、元信息、本文档状态表三处同改；
- 已下线项目不得以任何形式回到页面、关键词或结构化数据；
- 新增第三方组件前先确认许可兼容，并在 `THIRD-PARTY.md` 登记后才提交。

### 18.3 联系方式

| 渠道 | 地址 |
|---|---|
| 官网 | <https://www.ntars.cn/> |
| GitHub | <https://github.com/ntars> |
| 自述文件 | <https://github.com/ntars/ntars> |
| 邮箱 | <ntars@qq.com> · <ntarsx@163.com> |

---

## 十九、版权与许可

| 范围 | 许可 |
|---|---|
| 本仓库全部代码、样式、脚本与文档（含后续所有改动） | MIT，见 [`LICENSE`](LICENSE) |
| 品牌名称、Logo、界面设计 | 保留所有权利，见 [`THIRD-PARTY.md`](THIRD-PARTY.md) |

**全仓单一 MIT**，不按目录或文件分层，没有例外清单，也没有第二份许可文本。

再分发须一并保留：`LICENSE`、`THIRD-PARTY.md`、`assets/js/anime.js` 文件头的版权与许可声明。

**名称与商标**。「星玖工作室」「Ntarstudio」「玄玖灵犀」「Xael」「NT-Xhex」「空谷」「Ondra」「Wacmin」「TapMC」「Desop」「行简」「Serica」等名称与标识归星玖工作室所有。MIT 只给代码权利，不给商标权。

Copyright (c) 2024–2026 星玖工作室 Ntarstudio

---

## 二十、第三方组件与商标声明

本项目使用的全部第三方软件、组件与素材，已在 [THIRD-PARTY.md](THIRD-PARTY.md) 文件中逐项披露。

| 组件 | 引入方式 | 许可 | 修改情况 |
|---|---|---|---|
| anime.js v2.0.2 | 整文件内嵌 | MIT | 未修改 |
| Typed.js 2.0.16 | unpkg CDN | MIT | 未修改 |

**新增第三方组件的流程**：先确认许可与本项目 MIT 兼容 → 在 `THIRD-PARTY.md` 登记（名称、版本、版权人、许可、地址、用途、是否修改）→ 再提交代码。无法确认许可证归属的，标注「待确认」并暂不合入。

---

Ntarstudio（星玖工作室）· <https://www.ntars.cn/>

---

## 相关文件

- 第三方组件与商标声明：[`THIRD-PARTY.md`](./THIRD-PARTY.md)
- MIT 全文：[`LICENSE`](./LICENSE)
- 英文版：[`README_EN.md`](./README_EN.md)

</details>
