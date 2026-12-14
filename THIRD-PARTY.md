Apex（星玖工作室 Ntarstudio 官网主页）
Copyright (c) 2024–2026 星玖工作室 Ntarstudio

## Taycho OS 首页 · 2026-12-14

网站代码沿用仓库根目录的 [MIT 许可](./LICENSE)。随页面分发的字体保留原许可，品牌标识权利归各自权利人。请在再分发时保留原有署名、字体许可及高程来源。详细来源见 [taycho/SOURCES.md](./taycho/SOURCES.md)。

### 首页实际分发的资源

根目录 `index.html` 由 `taycho/` 构建。浏览器直接运行打包后的本站脚本，无需加载第三方运行时库或 CDN。四套字体以 WOFF2 内嵌，均使用 SIL Open Font License 1.1。版权及完整许可保存在 [taycho/fonts/](./taycho/fonts/) 和 HTML 注释中。

| 资源 | 权利人或来源 | 分发形式与修改 |
| --- | --- | --- |
| [Figtree](https://github.com/erikdkennedy/figtree) | The Figtree Project Authors © 2022 | Fontsource 5.3.1 的拉丁可变字体，未改动字形 |
| [Newsreader](https://github.com/productiontype/Newsreader) | The Newsreader Project Authors © 2020 | Fontsource 5.3.1 的拉丁可变字体，未改动字形 |
| [Noto Sans SC](https://fonts.google.com/noto/specimen/Noto+Sans+SC) | Adobe © 2014–2021 | 按网站文字提取子集并转为 WOFF2 |
| [Noto Serif SC](https://fonts.google.com/noto/specimen/Noto+Serif+SC) | Google Inc. © 2012 | 按网站文字提取子集并转为 WOFF2 |
| [Mapzen Skadi](https://registry.opendata.aws/terrain-tiles/) | Mapzen contributors，USGS 3DEP 美国公有领域高程资料 | 对怀俄明州部分区域重采样，保存于 `taycho/src/content/teton.dem`，页面「关于 Taycho OS」保留署名 |
| 项目标识 | 空谷、玄玖灵犀、星玖工作室、Desop、Webroit 各自权利人 | 按公开标识换算轮廓或重绘，见 `taycho/src/project-icons.ts`。仅用于辨识对应项目，不授予商标许可 |

### 开发工具

- [esbuild 0.27.4](https://github.com/evanw/esbuild)，Evan Wallace，MIT。用于构建。平台二进制包由锁文件固定。
- [TypeScript 5.9.3](https://github.com/microsoft/TypeScript) 与 [Playwright 1.59.1](https://github.com/microsoft/playwright)（含 playwright-core），Microsoft，Apache-2.0。分别用于类型检查和浏览器测试。
- [fsevents 2.3.2](https://github.com/fsevents/fsevents)，FSEvents contributors，MIT。由 Playwright 声明为 macOS 可选依赖。

上述工具通过 `taycho/package.json` 和 `taycho/pnpm-lock.yaml` 安装，不随仓库分发开发工具本体。

## 旧版页面与保留文件的版权记录

以下记录原样保留，涉及旧版首页的使用方式、依赖和缓存策略仅适用于替换前的页面。保留文件的许可、署名与商标条款继续有效。

本文件是本仓库的版权与第三方组件声明。它回答三个问题：本项目自身归谁、用了别人的什么、
再分发时必须保留什么。修改或再分发前请先读本文件与仓库根 LICENSE。

================================================================================
一、本仓库许可
================================================================================

本仓库全部代码、样式、脚本与文档以 MIT 协议开源，全文见 LICENSE。
全仓单一许可，不按目录或文件分层，没有任何例外清单。

  版权所有：Copyright (c) 2024–2026 星玖工作室 Ntarstudio
  项目地址：https://github.com/ntars/Apex
  线上地址：https://www.ntars.cn/

品牌层面的权利不随代码许可一并授予：

  · 「星玖工作室」「Ntarstudio」「玄玖灵犀」「Xael」「NT-Xhex」「空谷」「Ondra」
    「玄玖大模型」「NT-Sine」等名称、Logo 与界面设计归 Ntarstudio 所有。
  · MIT 只授予代码的使用、修改、分发权利，不授予商标使用权，也不授予
    「暗示获得原作者背书」的权利。修改版请更换品牌标识，或明确标注为非官方版本。

================================================================================
二、运行时会加载 / 内嵌的第三方库
================================================================================

以下库随页面一起分发或被页面直接加载。均为 MIT 许可，与本项目 MIT 一致，可一并再分发。
MIT 的强制义务是「保留版权声明与许可声明」，请勿删除文件头或本段说明。

1) anime.js v2.0.2 —— 动画引擎（烟花粒子的时间轴与缓动依赖它）
   Copyright (c) 2017 Julian Garnier
   https://github.com/juliangarnier/anime
   许可：MIT
   内嵌位置：assets/js/anime.js（整文件内嵌，文件头保留原「Released under the MIT license」声明）
   修改情况：未修改

2) Typed.js 2.0.16 —— 问候语打字效果
   Copyright (c) Matt Boldt（具体年份以上游 LICENSE 为准）
   https://github.com/mattboldt/typed.js/
   许可：MIT
   加载方式：经 unpkg CDN 引入（index.html 中 <script src="https://unpkg.com/typed.js@2.0.16/...">），
             同时被 sw.js 列入预缓存清单，离线时走本地缓存副本
   修改情况：未修改

3) 说明：本站不打包 jQuery、Vue、React 等任何框架或 UI 库。
   页面交互（主题切换、设备判定、弹窗、剪贴板）全部为原生 JavaScript 实现。

================================================================================
三、本项目自有文件与素材
================================================================================

以下文件为本项目编写，不含第三方代码，随本仓库一并以 MIT 发布：

  · assets/js/security.js    安全防护模块（禁选中/禁复制/禁快捷键/篡改监测）
  · assets/js/app.min.js     卡片光晕跟随鼠标
  · assets/js/firework.js    烟花粒子
  · assets/js/trail.js       鼠标拖尾
  · assets/js/bg.js          背景交互粒子
  · assets/css/base.css      全部样式（双主题令牌、卡片光晕、响应式、页脚）
  · index.html 中的内联脚本（主题初始化、设备彩蛋、联系我们弹窗、PWA 注册）
  · assets/img/ 下全部图标与 PWA 图标（自研 N+T 词标）
  · sw.js / manifest.json

字体与图标：

  · 不使用任何第三方网络字体。字体栈为系统字体
    （Roboto, system-ui, -apple-system, "Segoe UI", "Helvetica Neue", Arial…），
    不产生字体许可义务，也不产生第三方字体请求。
  · 不使用任何第三方图标库，图标为自研 SVG / PNG。

【维护约定】新增任何第三方代码、素材、字体、图标时，必须在提交前回到本文件相应章节登记，
写明：来源、版权人、许可、内嵌位置、是否修改。未登记的第三方代码视为待核实项，
不得进入发布分支。

================================================================================
四、商标与外部链接
================================================================================

页面中出现的第三方名称仅用于说明兼容对象或跳转地址，不表示任何关联或背书：

  · DeepSeek、Qwen（通义千问）、Live2D 等为其各自权利人所有；
  · 微信、QQ、企业微信、飞书、钉钉、哔哩哔哩、爱发电、GitHub 等为各自权利人所有；
  · QR Code 是 DENSO WAVE INCORPORATED 的注册商标（本站页面不生成二维码，
    该商标说明保留以备子项目复用导出功能时参照）。

页面通过外链指向以下自有站点，内容与许可由各站点自行声明：

  · https://x.ntars.cn/             玄玖灵犀 Xael（本地离线的术数文献库，微信小程序与公众号同名；代码 MIT，产品已上线）
  · https://ai.ntars.cn/            空谷 Ondra（可一键部署、高度自定义的 AI 陪伴体；代码 MIT，产品内测中）

注意：子项目与本官网是**相互独立的仓库**。官网仅提供链接，不包含其源代码，
各自的许可互不约束。

================================================================================
五、再分发要求（请务必遵守）
================================================================================

使用或再分发本项目时，请一并保留：

  1. 本 THIRD-PARTY.md 文件；
  2. MIT 协议文本（LICENSE）；
  3. assets/js/anime.js 文件头原有的版权与许可声明；
  4. 若继续使用 CDN 方式加载 Typed.js，请保留其版本与来源标识（或改为本地内嵌并附许可）。

不得删除或篡改第三方文件的版权声明与许可声明——这是 MIT 的强制要求，不是礼貌建议。

================================================================================

本文件最后核对：2026-12-10
核对范围：index.html 引用的全部外部资源、assets/ 下全部脚本与样式、THIRD-PARTY.md 与 README 的许可表述、项目卡片与元信息中的项目名称与状态。
