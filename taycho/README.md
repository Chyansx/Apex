# Taycho OS 1.1

白玖玄（ntars）与星玖工作室的个人官网。使用原生 HTML、CSS、TypeScript 和 WebGL 2 构建，浏览器运行时不依赖框架或外部资源。成品是一个完整 HTML 文件，字体、地形、个人资料和项目说明随页面提供。

1.1 使用 Taycho OS 文字标识和「玖」头像。个人桌面保留三项精选与作品漫游，还可以一键展开全部作品。站点按 Apple HIG 的交互原则设计，材质和动效由网页实现。可运行 `pnpm guide` 生成并打开 `dist/设计说明与项目图标.html` 查看图形出处、设计取舍与明暗预览。

## 打开和部署

1. 本地预览请用新版 Chrome、Edge、Firefox 或 Safari 打开[仓库根目录的首页](../index.html)。完整桌面需要 JavaScript。邮件和外部链接依赖设备上的邮件客户端与网络。
2. 修改源码后运行 `pnpm build`，用 `dist/index.html` 更新仓库根目录的 `index.html`。静态部署时使用根目录的 `index.html`。支持子目录和 GitHub Pages。无需 Node 服务、API 密钥或数据库。推荐使用 HTTPS 和 Brotli/Gzip 压缩。
3. 保持原始 UTF-8 字节。禁止托管服务自动重写内联脚本或注入第三方脚本。页面通过 CSP 校验脚本摘要，服务端追加的限制性策略也需要与内嵌字体、脚本和样式兼容。更新文案后重新构建，同时替换整个 HTML。
4. 发布前请确认域名、邮箱、工作室和账号资料。网站不包含部署凭证或自动发布操作。

## 访客操作

| 入口 | 使用方法 |
| --- | --- |
| 个人卡片 | 在站内查看 GitHub 概览、按日期查看贡献、按语言和文字筛选仓库、浏览推送日期 |
| 桌面项目 | 点「展开项目」显示 16 枚图标，再点「收起项目」还原。也可以通过「显示」、桌面右键菜单或「系统设置」切换。横屏手机上开关可能位于时钟旁边。打开后，方向键切换项目，Home 和 End 到达首尾，回车打开，Esc 收起 |
| 项目集 | 按分类浏览、搜索、收藏、切换列表和网格。项目详情含介绍、许可、时间和外部仓库入口 |
| 作品漫游 | 在三个重点项目之间翻页。可按左右键或在文字区域横向滑动。详情页保留站内互动示例 |
| 观景模式 | 双击桌面空白处，或打开控制中心选择「观景模式」。左右键或横向滑动切换光照，单击、轻触或按 Esc 返回 |
| 程序坞和窗口 | 单击图标打开应用，再点活动应用可最小化。拖标题栏靠左、靠右或靠顶部，双击标题栏最大化。标题栏右侧提供对应的菜单操作。手机使用单窗口视图 |
| 搜索 | 使用顶部放大镜或 Ctrl / ⌘ + K。方向键选择，回车打开。Esc 收起当前界面 |
| 日历 | 方向键按日或按周移动，Page Up 和 Page Down 翻月。公历范围为 1901–2099，农历依赖浏览器 Intl 的 Chinese Calendar 支持 |
| 终端 | 用 `help` 查看本地命令，试试 `ls`、`open 空谷` 和 `open github`。命令仅在站内解释，不能执行系统程序 |
| 外观与壁纸 | 控制中心可切换主题、光照和亮度。系统设置可隐藏组件、时钟和快捷方式，也可启用 12 小时制。辅助功能提供减弱动态效果、降低透明度、提高对比度。恢复默认设置会保留收藏 |

在窄屏设备上展开项目会暂时收起名片和快捷方式，收起后恢复。若屏幕过矮，桌面可以上下滚动。展开状态可保存在本地。提高对比度会同时启用实色界面。系统已要求减少动效、透明度或提高对比度时，对应开关显示原因，避免误以为手动关闭可以覆盖系统偏好。浏览器缺少背景模糊能力时也使用实色。

可直接分享的页面片段包括 `#/projects/Ondra`、`#/github/repos`、`#/github/activity`、`#/tour/Serica` 和 `#/calendar/2026-12-14`。使用地址栏中的完整网址即可，不需要设置服务器重写规则。筛选文字、窗口位置、模拟终端输入不会放进链接。

## 内容与隐私

- 截至 2026-12-14，公开仓库为 18 个。项目集展示其中 16 个自有项目，排除个人介绍仓库和派生仓库。GitHub 页面保留全部 18 个。星标汇总排除派生仓库。贡献图来自 GitHub 该年公开贡献日历，截至快照日。贡献次数与提交次数含义不同。推送时间按 UTC 展示，桌面时间以访客设备为准。
- 空谷采用预设对话，行简展示四个目标的示意代码，玄玖灵犀展示浏览器的农历换算。这里没有调用聊天模型、实际编译器或原项目运算服务。项目能力依据公开资料介绍，试用请访问相应官方入口。网页作品集与同名底层系统研究项目各自独立。
- 离线打开文件时可以阅读内置内容和操作桌面。在线站点需要成功加载一次才能在本次会话里断网使用。站点没有离线缓存服务、跟踪脚本、表单提交或登录。访客主动点击外链后才会进入其他站点。
- 偏好与收藏使用本地存储键 `ntars.taycho.desktop.v1`，仅保存于当前浏览器的当前站点。无痕模式或本地文件策略可能限制保存或自动复制。存储被限制时仍可使用本次会话，复制失败会给出可手动选择的文本。
- 浏览器禁用了 WebGL 2 时，Canvas 2D 会按照同一高程数据绘制精简山景。若画布也被禁用，保留渐变背景。三种光照均为程序模拟。此场景没有实时天气和地理测绘用途。

## 本地开发

建议 Node.js 24 LTS 与 pnpm 11.25.0。项目最低 Node.js 版本为 22.18。首次准备依赖与测试浏览器需要联网。只使用已构建的 HTML 无需安装这些工具。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

`pnpm dev` 监听 `src`，改动后手动刷新浏览器即可。默认只监听本机 `http://127.0.0.1:4173/`。可通过 `PORT` 环境变量修改端口。

| 命令 | 作用 |
| --- | --- |
| `pnpm check` | TypeScript 严格检查 |
| `pnpm test` | 快速检查数据完整性、日历和窗口几何计算 |
| `pnpm build` | 生成 `dist/index.html`，检查脚本摘要、图片限制、字体和内嵌策略 |
| `node scripts/build.mjs --standalone` | 单独生成便于识别的 `dist/Taycho OS.html`，与部署页内容相同 |
| `pnpm guide` | 从同一套图标绘制指令生成 `dist/设计说明与项目图标.html`，仅供交接和审核 |
| `pnpm preview` | 在本机预览已经构建的 `dist/index.html` |
| `pnpm exec playwright install chromium firefox webkit` | 安装浏览器测试所用的三个引擎 |
| `pnpm test:browser` | 构建后单独运行的桌面、移动端、降级与布局测试。测试使用本机回环地址和本地文件 |
| `node tests/browser.mjs chromium mobile` | 仅复测一个浏览器的移动端场景。引擎为 chromium、firefox、webkit，场景为 desktop、mobile、resilience、layout、returns（列表返回与浏览器历史）、projectIcons（项目图标）、materials（材质与辅助功能）和 windowMotion（窗口动画与中断） |
| `node scripts/check-page.mjs "成品文件路径"` | 对构建后的 HTML 重新检查并输出 SHA-256 |

浏览器自动化覆盖按键、点击、模拟触摸与模拟手势。它不能代替实体手机、真实显卡性能、读屏软件和用户的主观视觉验收。不同浏览器的本地存储、剪贴板和邮件唤起策略可能不同。

## 维护位置

| 文件 | 内容 |
| --- | --- |
| `src/content/projects.ts` | 中文介绍、项目分类、标签、精选顺序与官网 |
| `src/content/github.json` | 经过校验的 GitHub 公开数据快照 |
| `src/apps/profile.ts`、`src/shell.ts`、`src/index.html` | 个人资料、联系方式、桌面与无脚本版本 |
| `src/apps/github.ts`、`src/apps/projects.ts` | 个人主页、筛选、收藏与详情 |
| `src/apps/tour.ts`、`src/apps/demos.ts` | 漫游和重点项目的本地演示 |
| `src/windows.ts`、`src/panels.ts`、`src/location.ts` | 窗口状态、面板交互与网址片段 |
| `src/project-icons.ts`、`src/styles/project-icons.css` | 作品图标的矢量轮廓、配色和明暗版本。图形出处见 [SOURCES.md](SOURCES.md) |
| `src/project-stack.ts`、`src/dock.ts`、`src/window-motion.ts` | 项目展开与收起、指针反馈、窗口过渡 |
| `src/preferences.ts`、`src/styles` | 外观、断点、字体和辅助功能 |
| `src/content/teton.dem`、`src/scenery`、`src/wallpaper.ts` | 数值高程、相机、着色器、软件绘制与资源释放 |

### 更新 GitHub 快照

在开发目录手动运行 `pnpm refresh`。此步骤查询公开用户资料、仓库、三个重点项目和 LM Studio 汉化的正式发布及贡献日历，不需要配置令牌。接口限流、资料不完整、仓库清单变化或格式校验失败时保留旧数据。请检查差异及作者的发布状态，再执行检查和构建。网页本身不会定时查询 API。

出现新增、改名、归档或删除仓库时，先确认仓库列表变动。在 `projects.ts` 中增删或修改以仓库名为键的介绍。按相同的仓库名调整 `github.json` 的 `repos` 清单，再运行 `pnpm refresh` 获取实际数据。在 `src/project-icons.ts` 和 `src/styles/project-icons.css` 中登记图标并同步 `scripts/design-guide.mjs`。优先沿用项目正式标识，缺少专属标识时为作品集设计。请勿直接嵌入图片。若要追踪其他项目的发布信息，在 `scripts/refresh.mjs` 的版本清单添加相应仓库名。更新重点项目时需同步检查 `featuredNames`、桌面、漫游、演示、静态介绍及本说明。投稿或部署前审核对外链接和手工简介。

### 字体与署名

英数字体使用 Newsreader 与 Figtree，中文使用 Noto Serif SC 与 Noto Sans SC。中文采用站点字符子集，未包含的字会使用系统后备字体。新增文案很多时，可从对应 OFL 字体重新提取字符子集，保留字重和许可，并替换 `fonts` 下相应的 WOFF2。数据来源、字体授权、地形采样及复现命令见 [SOURCES.md](SOURCES.md)。发布时请保留字体许可与「关于 Taycho OS」中的数据署名。
