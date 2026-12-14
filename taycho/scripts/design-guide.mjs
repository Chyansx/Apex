import { mkdir, readFile, writeFile } from "node:fs/promises"
import { projectIcon } from "../src/project-icons.ts"

const source = file => readFile(new URL("../" + file, import.meta.url), "utf8")
const official = [
  ["Ondra", "空谷", "白底墨线，保留官网签名的弧度和留白。", "https://ai.ntars.cn/"],
  ["Xael", "玄玖灵犀", "黑白折线。切到深色时，使用官网的反白版本。", "https://x.ntars.cn/"],
  ["Apex", "星玖工作室", "与玄玖灵犀共享轮廓，以红蓝两笔区别工作室身份。", "https://www.ntars.cn/"],
  ["Desop", "Desop", "渐变蓝底，竖线和圆弧分开组成字母 D。", "https://github.com/ntars/Desop/tree/main/assets/icons"],
  ["Webroit", "Webroit", "沿用网站页签的黑色底、手机轮廓与灰色圆环。", "https://adb.ntars.cn/"]
]
const custom = [
  ["Serica", "行简", "两端折回的丝带组成字母 S，取意英文名和代码括号。"],
  ["Taycho-OS", "太初", "轨道环绕内核，标记同名的操作系统研究项目。"],
  ["Chiubay", "玖白", "中心与六个节点相连，描绘神经网络中的一次传递。"],
  ["Relax", "悠然", "云朵里留出一间小屋，点出家庭私有云。"],
  ["Flutter-IDE", "Fide", "画布上的控制点与指针，取自可视化界面编辑。"],
  ["NovaKit", "NovaKit", "工具箱扣上星芒形搭扣，呼应工具集合与新星。"],
  ["TapMC", "TapMC", "在立体地块顶面留出启动键。"],
  ["Amphoreus", "翁法罗斯", "书页展开成门，星光引向故事中的世界。"],
  ["lmstudio-zh-cn", "LM Studio 汉化", "两张字卡交叠，标明英文到中文的转换。"],
  ["Wacmin", "Wacmin", "双向箭头表示跨系统打包与运行。"],
  ["Gitrule-skill", "Gitrule", "分支上的对勾，代表工程规范检查。"]
]
const { repos } = JSON.parse(await source("src/content/github.json"))
const names = repos.filter(r => !r.fork && r.name !== "ntars").map(r => r.name).sort()
if (names.join() !== [...official, ...custom].map(item => item[0]).sort().join()) {
  throw new Error("请同步更新设计说明里的项目标识")
}

const ref = (url, label) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}<span aria-hidden="true"> ↗</span></a>`
const list = items => `<ul>${items.map(([name, title, text, link]) => `<li>
  <div class="sample">${projectIcon({ name })}</div>
  <div><h3>${title}</h3><p>${text}</p>
  ${ref(link ?? "https://github.com/ntars/" + name, link ? "核对原标" : "项目资料")}</div>
</li>`).join("")}</ul>`
const hig = "https://developer.apple.com/design/human-interface-guidelines/"
const doc = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none';style-src 'unsafe-inline';img-src 'none';base-uri 'none';form-action 'none'">
<title>Taycho OS · 设计说明与项目图标</title>
<style>
${await source("src/styles/project-icons.css")}
*{box-sizing:border-box}
:root{--white:#fff;--bg:#f7f8fa;--ink:#192c46;--text:#40546b;--line:#d6dfe8;--link:#115abf;--serif:"Songti SC","STSong","Noto Serif CJK SC",SimSun,serif}
body{margin:0;font:15px/1.75 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif}
#night:checked~main{--bg:#181f2c;--ink:#f5f7fd;--text:#b7c1d4;--line:#394357;--link:#84baff;color-scheme:dark}
main{background:var(--bg);color:var(--ink);padding:0 max(5%,calc(50% - 560px))}
header,footer{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:20px 0}
header{border-bottom:1px solid var(--line)}
strong{letter-spacing:-.056em;font-size:23px;line-height:1.1}
strong span{font-weight:400}
#night{position:absolute;clip-path:inset(50%);width:1px;height:1px;margin:0}
label{display:inline-flex;align-items:center;gap:9px;cursor:pointer;min-height:44px;font-size:14px}
label::before{content:"";width:34px;height:20px;border-radius:15px;background:#607288 radial-gradient(circle at 10px 50%,white 7px,transparent 8px)}
#night:checked~main label::before{background:#2875da radial-gradient(circle at 24px 50%,white 7px,transparent 8px)}
#night:focus-visible~main label{outline:3px solid var(--link);outline-offset:4px}
main .project-icon{display:grid;place-items:center;width:clamp(60px,6vw,78px);aspect-ratio:1;overflow:hidden}
#night:checked~main .pi-Xael{--tile:#000;--foreground:#fff}
h1,h2,h3,p,dl,dd{margin:0}
h1,h2{font-family:var(--serif);letter-spacing:.04em;line-height:1.4}
h1{font-size:clamp(29px,4.2vw,52px);margin-bottom:16px}
h2{font-size:clamp(22px,2.7vw,30px)}
h3{font-size:16px;line-height:1.4;font-weight:620}
p,dd,footer{color:var(--text)}
article{padding:clamp(40px,6vw,78px) 0}
article p{font-size:clamp(15px,1.5vw,18px);max-width:43em}
section{padding:36px 0 44px;border-top:1px solid var(--line)}
section>p{margin-top:10px;max-width:46em}
ul{list-style:none;margin:34px 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,305px),1fr));column-gap:4%;row-gap:32px}
li{display:flex;gap:20px;align-items:flex-start;break-inside:avoid}
li p{font-size:14px;line-height:1.6;margin-top:6px;text-wrap:pretty}
.sample{padding-top:3px}
a{color:var(--link);text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px}
a:hover{text-decoration-thickness:2px}
li a{font-size:13px;display:inline-flex;align-items:center;gap:4px;min-height:36px}
dl{display:grid;grid-template-columns:1fr 1fr;column-gap:6%;row-gap:26px;margin-top:30px}
dt{font-weight:620;margin-bottom:6px}
dl div{break-inside:avoid}
footer{border-top:1px solid var(--line);font-size:13px;padding-block:24px 42px;flex-wrap:wrap}
@media(pointer:coarse){li a{min-height:44px}}
@media(max-width:720px){dl{grid-template-columns:1fr}section{padding:30px 0}ul{row-gap:22px}}
@media(forced-colors:active){.project-icon{forced-color-adjust:none}label::before{outline:1px solid ButtonText}#night:checked~main label::before{content:"✓";text-align:center}}
@media print{header label{display:none}main{padding:0!important;background:white!important;--text:#40546b!important;--ink:#192c46!important;--link:#115abf!important}section{break-before:auto}h1,h2{break-after:avoid}main .project-icon{print-color-adjust:exact;-webkit-print-color-adjust:exact;width:52px}ul{grid-template-columns:1fr 1fr}}
</style></head><body>
<input id="night" type="checkbox">
<main>
<header><strong>Taycho <span>OS</span></strong><label for="night">深色预览</label></header>
<article><h1>项目图标与桌面设计</h1>
<p>在桌面点「展开项目」，再选一个图标就能阅读作品介绍。这里收录了全部 16 个项目的图标。用右上角的开关切换明暗外观，点「核对原标」可查看项目方的公开资料。</p></article>
<section><h2>沿用的五个项目标识</h2>
<p>保留项目方已公开的造型和配色。为适配离线网页，轮廓、颜色和比例都以绘制指令表达。原标识权利归相应权利人。</p>${list(official)}</section>
<section><h2>为本站绘制的十一个图标</h2>
<p>悠然、Fide、TapMC、翁法罗斯和 NovaKit 的公开资源中只有框架默认图标。另六项暂未找到可核实的专属标识。下列设计用于本站导航，项目方发布正式标识后可替换。</p>${list(custom)}</section>
<section><h2>Apple HIG 在这个桌面里的用法</h2>
<p>Apple 的《人机界面设计指南》（Human Interface Guidelines，简称 HIG）解释如何让用户看清内容、预判操作结果、在不同设备上顺畅操作。Taycho OS 将其中的原则用到浏览器，保留作品集自己的文字、节奏和山景。</p>
<dl>
<div><dt>让作品先被看见</dt><dd>系统标志直接写作 Taycho OS，头像只用一个「玖」。默认显示作者和三项精选，按需展开全部作品。打开详情后，浏览器后退仍然可用。</dd></div>
<div><dt>把材料用在合适的位置</dt><dd>作者资料、项目说明和正文以低反光表面承托。菜单、程序坞和展开按钮采用半透明玻璃，保留背后山水的色彩。网页以 CSS 模拟这种质感。</dd></div>
<div><dt>让移动有来处和去处</dt><dd>项目从收纳处展开，最小化的窗口朝对应应用收回。快速反向操作可以打断动画，无需等过渡结束。</dd></div>
<div><dt>适应使用习惯</dt><dd>可用方向键切换项目，回车打开，Esc 逐层返回。系统设置提供减弱动态效果和降低透明度，也可提高对比度。触屏上的展开开关和项目入口至少留出 44 × 44 CSS 像素的点击区域。</dd></div>
<div><dt>让文字和背景分开</dt><dd>中文正文使用 Noto Sans SC，署名和标题使用 Noto Serif SC，英数搭配 Figtree 与 Newsreader。浅色纯白底正文对比度约 14.1∶1，深色卡片约 13.3∶1。半透明区域会随壁纸变化。</dd></div>
<div><dt>保留真实地形</dt><dd>杰克逊湖畔的山势来自公开高程数据。晨雾、积雪、林线和倒影通过浏览器计算。山景是基于地形的模拟，光照对应三种设计预设。</dd></div>
</dl></section>
<footer><span>Taycho OS 1.1 · 星玖工作室</span>${ref(hig,"Apple HIG")} ${ref(hig+"app-icons","应用图标")} ${ref(hig+"materials","材质")} ${ref(hig+"motion","动效")} ${ref(hig+"accessibility","辅助功能")} ${ref("https://github.com/dickwu/apple-design-skill","设计检查参考")}</footer>
</main></body></html>`
if (/<(?:img|image|script|picture|link|iframe)\b|data:image|url\(/i.test(doc)) throw Error("设计说明应为无图片、无脚本的独立文档")
const folder = new URL("../dist/", import.meta.url)
await mkdir(folder, {recursive: true})
await writeFile(new URL("设计说明与项目图标.html",folder),doc)
console.log("设计说明已生成", names.length, "项")
