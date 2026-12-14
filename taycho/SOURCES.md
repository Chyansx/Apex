# 公开资料与素材

本目录包含星玖工作室官网的实现和维护脚本。站点、桌面控件、布局和互动示例均在本工程内实现。五个项目沿用自己的公开标识，其他项目采用本站设计的图标。没有引用原项目程序、开源桌面模板、图标代码库或生成式图片。开发依赖仅用于类型检查、构建及浏览器测试，网页不加载运行时框架、字体服务或 CDN。

## 公开事实

- 个人资料取自 [ntars](https://github.com/ntars)、[GitHub 自述](https://github.com/ntars/ntars)、[现公开官网](https://www.ntars.cn/)。联系人、个人签名和账号仅用于该作者的资料页。
- 仓库名、类型、语言、许可、创建日、推送时间及计数取自 [公开仓库接口](https://api.github.com/users/ntars/repos?type=owner&per_page=100)。各项目介绍依公开资料重新撰写。介绍中的功能按项目方公开说明整理，未实际安装各个项目。
- 发布信息按 GitHub 正式版本记录核对。快照含空谷、行简和 [LM Studio 汉化](https://github.com/ntars/lmstudio-zh-cn/releases/tag/v1.0.0) 的版本入口。公开贡献取自 [GitHub 贡献日历](https://github.com/users/ntars/contributions?to=2026-12-14)。数字代表贡献次数，不等同于代码提交数。统计日期、仓库信息和逐日数据在 `src/content/github.json`。
- 在本地执行 `pnpm refresh` 才会发起更新，缺数据或清单变化时保留旧快照。站点本身不请求 GitHub API。时间与日历采用访客设备时间。

## 零图片素材

壁纸在浏览器中用 WebGL 2 和自写的着色器绘制。浏览器不支持 WebGL 2 或暂时失去图形上下文时，改用相同高程数据和 Canvas 2D 逐列绘制。无法使用任何画布时保留 CSS 色彩背景。头像为汉字「玖」，桌面文件、应用符号和小型界面图标使用 CSS 与自写的内联矢量绘制指令。没有使用壁纸文件、头像文件、图片纹理、内嵌图片或图片服务。内容安全策略禁止加载图片。

## 项目标识

2026 年 12 月 14 日核对了 16 个作品的公开项目页、官方站点、应用图标与发布资料。实际页面里的图形由内联矢量指令和 CSS 绘制。下列链接仅用于核对身份，不是站点运行依赖。品牌图形权利归原权利人，网站代码的许可不授予商标权。

| 项目 | 核对出处 | 保留的特征 |
| --- | --- | --- |
| 空谷 Ondra | [官网](https://ai.ntars.cn/) 页签标识与[公开品牌目录](https://github.com/ntars/Ondra/tree/ac4c603ba2e531d76410ba148ac8fb281f0021d1/assets/brand) 中的 `ondra-mark.svg` | 依官网比例换算为 64 单位坐标，白底黑色手写曲线 |
| 玄玖灵犀 Xael | [应用图标目录](https://github.com/ntars/Xael/tree/main/public) 中的 `xael-appicon-1024.svg` 和[官网](https://x.ntars.cn/) | 黑白折线，深色界面采用官网反白样式 |
| 星玖工作室 Apex | [官网](https://www.ntars.cn/) 的 `assets/img/icon.svg` | 共享几何轮廓，保留红、蓝分色 |
| Desop | [桌面应用图标目录](https://github.com/ntars/Desop/tree/main/assets/icons) 中的 `icon.png` | 依公开位图重绘分开的直线、半圆及蓝色背景 |
| Webroit | [官网](https://adb.ntars.cn/) 的 `favicon.svg` | 黑底手机轮廓、灰色圆环和白色横线 |

以下 11 个作品由本站设计图标，谨作作品集导航，不能作为项目方正式发布的品牌标识。悠然、Fide、TapMC、翁法罗斯使用的公开应用图标与 Flutter 模板相同，NovaKit 的图标是 Tauri 模板。其余六个作品为行简、太初、LM Studio 汉化、Wacmin、玖白和 Gitrule，核对时没有发现可确认的独立标识。Gitrule 的专家头像没有当成应用图标。

GitHub 页另有个人介绍仓库和本地化协作分支。前者使用汉字「玖」，后者使用地球和对话框轮廓。

## 地形数据

- [Mapzen terrain tiles](https://registry.opendata.aws/terrain-tiles/) · [Mapzen 高程资料与 Skadi 规格](https://www.mapzen.com/blog/elevation/) · [数据源说明](https://github.com/tilezen/joerd/blob/master/docs/data-sources.md) · [署名说明](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)。这里仅使用美国怀俄明州的数值高程。美国地区 3DEP（原 NED）由美国地质调查局提供，供应方将 3DEP 标明为公有领域资料。页面「关于 Taycho OS」包含相应的来源署名，发布时请保留。
- Mapzen contributors. United States 3DEP (formerly NED) and global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey.
- 本地只包含大提顿山脉杰克逊湖视角的一段数值网格。来源为 [N43W111.hgt.gz](https://s3.amazonaws.com/elevation-tiles-prod/skadi/N43/N43W111.hgt.gz) 中的 1 角秒采样，原始压缩文件 SHA-256 为 `c37d88a8e34050cddeedab6e872e95ea3dab403ede81dc36e49e0ec2c5c52a44`。复现可运行 `node scripts/terrain.mjs <本地高程文件路径>`。
- `src/content/teton.dem` 的前 10 字节记录列数、行数、采样间距、近端距离和基准海拔，其余为以四分之一米编码的有符号相对高程。抽样网格间距 29 米。照明、积雪、植被、天空、大气和湖面均由程序近似，属于风景模拟，不能用于测绘、实况判断或准确地理定位。

## 字体

界面英数采用 [Figtree 5.3.1](https://registry.npmjs.org/@fontsource-variable/figtree/-/figtree-5.3.1.tgz)，时钟与数字标题采用 [Newsreader 5.3.1](https://registry.npmjs.org/@fontsource-variable/newsreader/-/newsreader-5.3.1.tgz)。使用这两个 Fontsource 字体包内拉丁字符可变字重的 WOFF2 字体文件。
中文正文采用 [Noto Sans SC](https://fonts.google.com/noto/specimen/Noto+Sans+SC)，署名与标题采用 [Noto Serif SC](https://fonts.google.com/noto/specimen/Noto+Serif+SC)。原字体通过 FontTools 提取本网站所用字符，保留可变字重，转换为 WOFF2。后续新增文案中的未收录字符会用系统字体补全。四套字体均采用 SIL Open Font License 1.1，许可和署名文本保存在 `fonts` 文件夹及交付 HTML 中。

## 设计参考

[apple-design-skill](https://github.com/dickwu/apple-design-skill) 用于检查网页设计。对照 [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) 的以下章节，将原则落实到浏览器交互中。

- [Layout](https://developer.apple.com/design/human-interface-guidelines/layout) · `layout.md › Visual hierarchy`。默认桌面优先展示署名与三项精选，全部作品可展开。
- [Materials](https://developer.apple.com/design/human-interface-guidelines/materials) · `materials.md › Liquid Glass` 和 `Standard materials`。玻璃感集中在浮动操作层，阅读区域保持稳定底色。
- [Motion](https://developer.apple.com/design/human-interface-guidelines/motion) · `motion.md › Providing feedback`。展开、还原和最小化沿着入口移动，重按可以打断动效。
- [App icons](https://developer.apple.com/design/human-interface-guidelines/app-icons) · `app-icons.md › Design` 和 `Layer design`。轮廓在小尺寸下保持可辨识，同一作品入口使用同一图案。
- [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) · `accessibility.md › Vision` 和 `Mobility`。支持高对比度、降低透明度、减弱动态效果及键盘操作。

这里的 CSS 像素、颜色和动画时长是本网站的设计选择。玻璃和动效以网页技术模拟，没有调用 Apple 原生框架，也没有转用参考项目的 UI 代码、素材或字体。

## 身份识别

GitHub 名称、软件项目名及第三方品牌归相应权利人。本网站使用文字和通用代码分支符号标明 GitHub 资料，未使用其图形商标。项目详情中的界面为网站交互示意，未嵌入实际应用或游戏素材。网站没有调用外部模型、编译服务或终端。
