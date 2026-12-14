import type { App } from "../app.ts"
import { icon, type Glyph } from "../icons.ts"
import { overrideReason, prefs, resetPrefs, savePrefs } from "../preferences.ts"
import { wallpapers, type Wallpaper } from "../wallpaper.ts"
import { qs } from "../ui.ts"

const toggles = {
  projectIcons: ["展开桌面项目图标","grid"],
  widgets: ["小组件","windows"], shortcuts: ["桌面快捷方式","folder"],
  clock: ["桌面时钟","focus"], hour12: ["12 小时制","sun"],
  reduce: ["减弱动态效果","activity"], solid: ["降低透明度","layers"], contrast: ["提高对比度","contrast"]
} as const
type Toggle = keyof typeof toggles
const lights: Record<Wallpaper, Glyph> = { dawn: "sun", snow: "cloud", night: "moon" }
const themes = { light: "浅色", dark: "深色", system: "跟随系统" }
const themeIcons: Record<keyof typeof themes,Glyph> = { light: "sun", dark: "moon", system: "desktop" }
export const wallKeys = Object.keys(wallpapers) as Wallpaper[]

function toggleRow(key: Toggle) {
  const [name, glyph] = toggles[key]
  return `<button role="switch" data-toggle="${key}" class="setting-row">
    ${icon(glyph,17)}<span>${name}</span><small hidden></small><i aria-hidden="true"></i>
  </button>`
}
export function themeChoices() {
  return `<div class="segmented themes" role="group" aria-label="界面外观">
    ${(Object.keys(themes) as (keyof typeof themes)[]).map(key =>
      `<button data-appearance="${key}">${icon(themeIcons[key],16)} ${themes[key]}</button>`).join("")}
  </div>`
}
export function shadeControl() {
  return `<label class="shade-control">${icon("sun",18)}<span>壁纸亮度</span>
    <input type="range" min="40" max="100" aria-label="壁纸亮度"><output></output>
  </label>`
}
export function wallpaperChoices() {
  return `<div class="wall-choices" role="group" aria-label="选择壁纸光照">${wallKeys.map(key => {
    const [short] = wallpapers[key].split(" · ")
    return `<button data-preset="${key}">
      <span aria-hidden="true">${icon(lights[key],24)}</span>
      <b>${short}${icon("check",16)}</b>
    </button>`
  }).join("")}</div>`
}
export function syncSettings(el: HTMLElement) {
  for (const b of el.querySelectorAll<HTMLButtonElement>("[data-toggle]")) {
    const key = b.dataset.toggle as Toggle
    const reason = overrideReason(key)
    const note = qs("small", b)
    note.hidden = !reason
    note.textContent = reason
    b.disabled = !!reason
    b.setAttribute("aria-checked", String(!!reason || prefs[key]))
  }
  for (const button of el.querySelectorAll<HTMLElement>("[data-appearance],[data-preset]")) {
    const { appearance, preset } = button.dataset
    button.setAttribute("aria-pressed", String(appearance === prefs.theme || preset === prefs.wall))
  }
  const input = el.querySelector<HTMLInputElement>(".shade-control input")
  if (input) {
    input.value = String(100-prefs.shade)
    input.setAttribute("aria-valuetext",input.value+"%")
    qs<HTMLOutputElement>(".shade-control output",el).value = input.value+"%"
  }
  const label = el.querySelector("[data-wall-title]")
  if (label) label.textContent = wallpapers[prefs.wall]
}
// Both compact controls and the settings windows bind to the same preference store.
export function bindSettings(el: HTMLElement) {
  syncSettings(el)
  el.addEventListener("input",event => {
    const target = event.target
    if (target instanceof HTMLInputElement && target.closest(".shade-control")) savePrefs({shade:100-target.valueAsNumber})
  })
  el.addEventListener("click", event => {
    const button = (event.target as Element).closest("button")
    if (!button) return
    const { appearance, preset, toggle } = button.dataset
    if (appearance && Object.hasOwn(themes,appearance)) savePrefs({theme:appearance as keyof typeof themes})
    if (preset && Object.hasOwn(wallpapers,preset)) savePrefs({wall:preset as Wallpaper})
    if (toggle && Object.hasOwn(toggles,toggle)) savePrefs({[toggle]:!prefs[toggle as Toggle]})
  })
}

export const settingsApp: App = ({el,notify}) => {
  el.innerHTML = `<div class="settings-page">
    <h3>外观</h3>
    <section class="setting-group">
      <div class="setting-row theme-row"><span>界面配色</span>${themeChoices()}</div>
      <button class="setting-row" data-open="wallpapers">${icon("picture",17)}<span>壁纸</span><small data-wall-title></small>${icon("right",15)}</button>
    </section>
    <h3>桌面与时间</h3><section class="setting-group">${toggleRow("projectIcons")}${toggleRow("widgets")}${toggleRow("shortcuts")}${toggleRow("clock")}${toggleRow("hour12")}</section>
    <h3>辅助功能</h3><section class="setting-group">${toggleRow("reduce")}${toggleRow("solid")}${toggleRow("contrast")}</section>
    <footer><small>偏好和收藏只存于本浏览器。恢复默认设置会保留收藏。</small><button class="btn" data-reset-settings>恢复默认设置</button></footer>
  </div>`
  bindSettings(el)
  qs("[data-reset-settings]",el).onclick = () => {
    resetPrefs()
    notify("已恢复默认显示，收藏已保留")
  }
  return {onPrefs:() => syncSettings(el)}
}

export const wallpaperApp: App = ({ el }) => {
  el.innerHTML = `<div class="settings-page scenery-page">
    <header><div><h2>杰克逊湖</h2><p>美国怀俄明州 · 大提顿山脉</p></div>
      <button class="btn primary" data-action="scenery">${icon("expand",15)} 观景模式</button></header>
    ${wallpaperChoices()}
    <section class="setting-group">${shadeControl()}</section>
    <footer>
      <small data-scene-note></small>
      <button class="text-btn" data-open="system">数据来源 ${icon("right",14)}</button>
    </footer>
  </div>`
  bindSettings(el)
  const surface = qs(".wallpaper")
  function describe() {
    const note = qs("[data-scene-note]",el)
    switch (surface.dataset.engine) {
      case "2d": note.textContent = "正在使用软件绘制。山势取自真实高程数据。"; break
      case "css": note.textContent = "浏览器无法使用画布，已切换为简洁背景。"; break
      default: note.textContent = "山势取自真实高程数据，积雪、晨雾和水面由浏览器绘制。"
    }
  }
  const status = new MutationObserver(describe)
  status.observe(surface, { attributes:true,attributeFilter:["data-engine"] })
  describe()
  return {onPrefs:() => syncSettings(el),dispose:() => status.disconnect()}
}
