import { updateTime } from "./shell.ts"
import { changeWallpaper, wallpapers, type Wallpaper } from "./wallpaper.ts"
import { projectNamed } from "./content/projects.ts"

type Theme = "light" | "dark" | "system"
export type Preferences = {
  theme: Theme
  wall: Wallpaper
  shade: number
  widgets: boolean
  shortcuts: boolean
  projectIcons: boolean
  clock: boolean
  hour12: boolean
  reduce: boolean
  solid: boolean
  contrast: boolean
  view: "list" | "grid"
  favorites: string[]
}
const defaults: Preferences = {
  theme: "light", wall: "dawn", shade: 0, widgets: true, shortcuts: true, projectIcons: false,
  clock: true, hour12: false, reduce: false, solid: false, contrast: false, view: "grid", favorites: []
}
const key = "ntars.taycho.desktop.v1"
const darkMode = matchMedia("(prefers-color-scheme: dark)")
const lowMotion = matchMedia("(prefers-reduced-motion: reduce)")
const lowTransparency = matchMedia("(prefers-reduced-transparency: reduce)")
const moreContrast = matchMedia("(prefers-contrast: more)")
const forcedColors = matchMedia("(forced-colors: active)")
const canBlur = CSS.supports("backdrop-filter", "blur(5px)") || CSS.supports("-webkit-backdrop-filter", "blur(5px)")
const clone = () => ({ ...defaults, favorites: [] as string[] })

function load() {
  const saved = clone()
  try {
    const raw = JSON.parse(localStorage.getItem(key) || "{}") as Partial<Preferences>
    if (raw.theme === "dark" || raw.theme === "system") saved.theme = raw.theme
    if (raw.wall && Object.hasOwn(wallpapers, raw.wall)) saved.wall = raw.wall
    if (raw.view === "list") saved.view = raw.view
    if (typeof raw.shade === "number" && raw.shade >= 0 && raw.shade <= 60) saved.shade = raw.shade
    for (const k of ["widgets", "shortcuts", "projectIcons", "clock", "hour12", "reduce", "solid", "contrast"] as const) {
      if (typeof raw[k] === "boolean") saved[k] = raw[k]
    }
    if (Array.isArray(raw.favorites)) saved.favorites = [...new Set(raw.favorites.filter(v => typeof v === "string" && projectNamed(v)?.name === v))]
  } catch { /* In some file: and private sessions storage is unavailable. */ }
  return saved
}
export const prefs: Preferences = load()
export const motionOff = () => lowMotion.matches || prefs.reduce
export const contrastOn = () => prefs.contrast || moreContrast.matches || forcedColors.matches
export const solidOn = () => prefs.solid || lowTransparency.matches || contrastOn() || !canBlur

// Show the effective preference when the OS or the browser overrides a switch.
export function overrideReason(key: keyof Preferences) {
  if (key === "solid") {
    if (!canBlur) return "浏览器已关闭透明效果"
    if (contrastOn()) return "提高对比度时启用"
    if (lowTransparency.matches) return "系统已启用"
  }
  if (key === "contrast" && (moreContrast.matches || forcedColors.matches)) return "系统已启用"
  if (key === "reduce" && lowMotion.matches) return "系统已启用"
  return ""
}
export const effectiveTheme = () => prefs.theme === "system" ? (darkMode.matches ? "dark" : "light") : prefs.theme
export function applyPreferences() {
  const html = document.documentElement
  html.dataset.theme = effectiveTheme()
  html.dataset.motion = motionOff() ? "reduce" : "full"
  html.dataset.material = solidOn() ? "solid" : "glass"
  html.dataset.contrast = contrastOn() ? "more" : "normal"
  html.style.setProperty("--shade", String(prefs.shade / 100))
  if (html.dataset.wall !== prefs.wall) changeWallpaper(prefs.wall)
  for (const [cls, show] of [["widgets", prefs.widgets], ["desktop-clock", prefs.clock], ["shortcuts", prefs.shortcuts]] as const) {
    const el = document.querySelector<HTMLElement>("." + cls)
    if (el) el.hidden = !show
  }
  updateTime(new Date(), prefs.hour12)
}

export function savePrefs(change: Partial<Preferences>) {
  Object.assign(prefs, change)
  applyPreferences()
  let saved = true
  try { localStorage.setItem(key, JSON.stringify(prefs)) } catch { saved = false }
  document.dispatchEvent(new CustomEvent("preferences", { detail: { change, saved } }))
}
export function resetPrefs() {
  savePrefs({ ...clone(), favorites: prefs.favorites })
}
export function observePreferences() {
  const syncSystem = () => {
    applyPreferences()
    document.dispatchEvent(new CustomEvent("preferences", { detail: { change: {}, saved: true } }))
  }
  for (const query of [darkMode, lowMotion, lowTransparency, moreContrast, forcedColors]) {
    query.addEventListener("change", syncSystem)
  }
  applyPreferences()
}
