import { lunarText } from "./apps/date.ts"
import { shadeControl, themeChoices, wallpaperChoices } from "./apps/settings.ts"
import { appIcon, icon, type Glyph } from "./icons.ts"
import { appNames, type AppId } from "./shell.ts"
import { dateLabel, timeLabel } from "./ui.ts"
import { prefs } from "./preferences.ts"
import type { Workspace } from "./windows.ts"

export const apps = Object.keys(appNames) as AppId[]
const names: Record<AppId,Glyph> = {
  system:"info", about:"person", projects:"folder", mail:"mail", github:"git",
  terminal:"terminal", settings:"sliders", calendar:"calendar", wallpapers:"picture"
}
const cmd = /mac|iphone|ipad/i.test(navigator.platform) ? "⌘ K" : "Ctrl K"
const divider = "<hr>"
const action = (key: string, text: string, glyph: Glyph, hint = "") =>
  `<button data-action="${key}">${icon(glyph,16)} ${text}${hint ? `<kbd>${hint}</kbd>` : ""}</button>`
const open = (id: AppId) => `<button data-open="${id}">${icon(names[id],16)} ${appNames[id]}</button>`
const tour = `<button data-tour>${icon("book",16)} 作品漫游</button>`
const launcher = `<button data-open="launcher">${icon("grid",16)} 启动台</button>`
const scenery = action("scenery","观景模式","expand")
const search = action("search","搜索","search",cmd)
const visibility = (key:"clock"|"widgets"|"shortcuts", label:string) =>
  action(key, label, prefs[key] ? "check" : "minus", prefs[key] ? "已显示" : "已隐藏")

function stackAction() {
  return action("projectIcons",prefs.projectIcons ? "收起项目图标" : "展开项目图标","grid")
}

function windows(space: Workspace) {
  const top = space.top
  const items = space.list.slice().reverse().map(win =>
    `<button data-resume data-open="${win.id}">${icon(win.id === top?.id ? "check" : names[win.id],16)}
      ${appNames[win.id]}${win.minimized ? "<kbd>已最小化</kbd>" : ""}</button>`)
  const current = top ? action("minimize","最小化","minus") + (space.mobile ? "" :
    action("maximize",top.placement === "max" ? "还原窗口" : "最大化","expand") +
    action("left","靠左排列","left") + action("right","靠右排列","next")) +
    action("close","关闭窗口","close","Esc") + action("desktop","显示桌面","desktop") + divider : ""
  return current + items.join("") + (items.length ? divider : '<p class="menu-note">尚未打开窗口</p>') + launcher
}
export function menu(id: string, space: Workspace) {
  switch (id) {
    case "brand": return open("system")+divider+open("about")+open("mail")+tour+divider+open("settings")+scenery
    case "desktop": return (space.top ? action("minimize","最小化当前窗口","minus")+action("desktop","显示桌面","desktop")+divider : "")+
      launcher + search + tour + divider + open("projects")+open("github")
    case "context": return stackAction() + divider + launcher + search + tour + divider + scenery + open("wallpapers") + open("settings")
    case "view": return stackAction()+divider+visibility("widgets","小组件")+visibility("shortcuts","桌面快捷方式")+visibility("clock","桌面时钟")+
      divider+scenery+open("wallpapers")+open("settings")
    case "go": return apps.slice(0,6).map(open).join("")
    case "windows": return windows(space)
    case "help": return action("guide","使用指南","keyboard")+open("mail")+divider+open("system")
    case "network": return networkStatus()
    case "today": return today()
    case "control": return `<header><h2>控制中心</h2><button class="text-btn" data-open="settings">系统设置 ${icon("right",14)}</button></header>
      ${themeChoices()}${wallpaperChoices()}${shadeControl()}<button class="btn" data-action="scenery">${icon("expand",16)} 观景模式</button>`
    default: return ""
  }
}
export function networkStatus() {
  return `<h2>${icon(navigator.onLine ? "wifi" : "offline",20)}${navigator.onLine ? "浏览器显示在线" : "浏览器显示离线"}</h2>
    <p>项目介绍与 GitHub 资料已保存在页面内，离线也能浏览。外部站点需要网络。</p>
    <button class="text-btn" data-open="github">查看 GitHub 资料 ${icon("right",14)}</button>`
}
export function today() {
  const d = new Date()
  return `<time data-time>${timeLabel(d,prefs.hour12)}</time>
    <p>${d.getFullYear()}年<span data-date>${dateLabel(d)}</span></p>
    <small>${lunarText(d)}</small><button class="btn" data-open="calendar" data-section="">${icon("calendar",16)} 打开日历</button>`
}
const exit = (label: string) => `<button class="modal-close" data-action="dismiss" aria-label="关闭${label}">${icon("close",18)}</button>`
export function launcherPage(space: Workspace) {
  return `<header><h2>启动台</h2>${exit("启动台")}</header>
    <button class="launcher-search" data-action="search">${icon("search",16)} 搜索应用和项目 <kbd>${cmd}</kbd></button>
    <div class="app-tray">${apps.map(id =>
      `<button data-open="${id}">${appIcon(id)} <span>${appNames[id]}</span>${space.list.some(w => w.id === id) ? '<i title="正在运行"></i>' : ""}</button>`).join("")}</div>
    <footer>${tour}${scenery}</footer>`
}
export function searchPage() {
  return `<header class="global-search">${icon("search",23)}
    <input placeholder="搜索应用、作品和仓库" aria-label="搜索应用、作品和仓库" role="combobox" aria-expanded="true"
      aria-autocomplete="list" aria-controls="suggestions" maxlength="96" autocomplete="off" autofocus>
    ${exit("搜索")}</header>
    <div id="suggestions" role="listbox" aria-label="搜索结果"></div>
    <footer><span aria-live="polite"></span><span>↑ ↓ 选择　Enter 打开　Esc 退出</span></footer>`
}
export function guidePage() {
  return `<header><h2>桌面指南</h2>${exit("使用指南")}</header>
    <dl>
      <div><dt>查找应用和项目</dt><dd><kbd>${cmd}</kbd> 或点顶部放大镜</dd></div>
      <div><dt>收起当前界面</dt><dd><kbd>Esc</kbd> 或点关闭按钮</dd></div>
      <div><dt>桌面项目图标</dt><dd>点程序坞上方的「展开项目」<br>方向键选择，按 Esc 收起</dd></div>
      <div><dt>作品漫游</dt><dd>左右方向键或滑动翻页</dd></div>
      <div><dt>排列窗口</dt><dd>拖动标题栏至桌面边缘<br>小屏设备始终全屏显示</dd></div>
      <div><dt>切换窗口</dt><dd>点标题栏右上角的窗口按钮</dd></div>
      <div><dt>观景模式</dt><dd>双击空白处或从控制中心进入<br>左右键切换光照，轻点退出</dd></div>
    </dl>
    <footer>${launcher}${tour}</footer>`
}
