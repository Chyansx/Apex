import { desktop, isApp, updateTime } from "./shell.ts"
import { dateKey, qs } from "./ui.ts"
import { catalog, projectNamed } from "./content/projects.ts"
import { observePreferences, prefs, savePrefs } from "./preferences.ts"
import { observeWallpaper } from "./wallpaper.ts"
import { createObservation } from "./observation.ts"
import { currentRoute, observeRoutes, setRoute } from "./location.ts"
import { copyValue } from "./clipboard.ts"
import { bindDock } from "./dock.ts"
import { bindProjectStack } from "./project-stack.ts"
import { launchAt } from "./window-motion.ts"
import { Workspace } from "./windows.ts"
import { Panels } from "./panels.ts"
import { Tour } from "./apps/tour.ts"
import { interactDemo } from "./apps/demos.ts"
import { projectApp } from "./apps/projects.ts"
import { githubApp } from "./apps/github.ts"
import { aboutApp, mailApp, systemApp } from "./apps/profile.ts"
import { terminalApp } from "./apps/terminal.ts"
import { calendarApp } from "./apps/date.ts"
import { settingsApp, wallpaperApp } from "./apps/settings.ts"

qs("#root").innerHTML = desktop()
document.documentElement.classList.add("desktop-ready")
observeWallpaper()
observePreferences()
bindProjectStack()
bindDock()

let toastTimer = 0
function notify(message: string) {
  const toast = qs("#toast")
  clearTimeout(toastTimer)
  toast.textContent = message
  toastTimer = window.setTimeout(() => { toast.textContent = "" },2450)
}
const space = new Workspace({
  projects:projectApp, github:githubApp, about:aboutApp, mail:mailApp, system:systemApp,
  calendar:calendarApp, terminal:terminalApp, settings:settingsApp, wallpapers:wallpaperApp
},notify,setRoute)
const panels = new Panels(space)
const observation = createObservation()
const tour = new Tour(
  name => space.open("projects",name),
  (name,replace) => name ? setRoute("tour",name,replace) : setRoute(space.top?.id,space.top?.path,true)
)
observeRoutes(() => {
  const { id, path } = currentRoute()
  panels.close()
  if (observation.active) observation.close()
  if (id === "tour") tour.show(path,true)
  else {
    if (tour.dialog.open) tour.close(true)
    if (id) {
      if (space.top?.id !== id || space.top.path !== path) space.open(id,path,true)
    } else if (space.top) space.showDesktop(false)
  }
  setRoute(id,path,true)
})

let warned = false
document.addEventListener("preferences", event => {
  if (!warned && !(event as CustomEvent).detail.saved) {
    warned = true
    window.setTimeout(() => notify("浏览器限制了存储，设置仅在本次打开时有效"),0)
  }
})
function favorite(name: string) {
  const item = projectNamed(name)
  if (!item || !catalog.includes(item)) return
  const pinned = prefs.favorites.includes(name)
  const favorites = pinned ? prefs.favorites.filter(v => v !== name) : [...prefs.favorites,name]
  savePrefs({ favorites })
  notify((pinned ? "已取消收藏 " : "已收藏 ")+item.title)
}
function act(action: string) {
  switch (action) {
    case "search": case "guide": panels.toggle(action); break
    case "minimize": space.minimize(); break
    case "maximize": space.maximize(); break
    case "close": space.close(); break
    case "desktop": space.showDesktop(); break
    case "left": case "right": space.arrange(action); break
    case "scenery": observation.show(); break
    case "clock": case "widgets": case "shortcuts": case "projectIcons": savePrefs({[action]:!prefs[action]}); break
  }
}
document.addEventListener("click", event => {
  const target = (event.target as Element).closest("button")
  if (!target || target.disabled) return
  const { open, dock, project, action, panel, copy, demoValue, tour: tourName, favorite: pin, section } = target.dataset
  if (demoValue !== undefined) { interactDemo(target); return }
  if (panel || open === "launcher") {
    panels.toggle(panel || "launcher",target.closest("#panels") ? undefined : target)
    return
  }
  const launch = open || project ? launchAt(target) : undefined
  if (open || project || tourName !== undefined || action) panels.close()
  if (open && isApp(open)) {
    if (dock && space.top?.id === open) space.minimize()
    else {
      const resume = dock || target.hasAttribute("data-resume")
      const path = resume ? undefined : open === "projects" ? "all" : open === "github" ? "" : section
      space.open(open,path,false,launch)
    }
  } else if (project && projectNamed(project)) space.open("projects",project,false,launch)
  else if (pin) favorite(pin)
  else if (copy) void copyValue(copy,notify)
  else if (tourName !== undefined) tour.show(tourName)
  else if (action) act(action)
})

const desk = qs("#desktop")
desk.oncontextmenu = event => {
  if (event.target !== desk) return
  event.preventDefault()
  panels.toggle("context",undefined,{x:event.clientX,y:event.clientY})
}
desk.ondblclick = event => {
  if (event.target === desk && !observation.active) observation.show()
}

document.addEventListener("keydown",event => {
  if (event.defaultPrevented || event.isComposing || observation.active || tour.dialog.open) return
  if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === "k") {
    event.preventDefault()
    if (!event.repeat) panels.toggle("search")
    return
  }
  if (event.key !== "Escape" || event.repeat) return
  if (space.cancelDrag()) event.preventDefault()
  else if (panels.active) {
    event.preventDefault()
    panels.close()
  } else if (space.top) {
    const target = event.target
    if (target instanceof HTMLInputElement && target.type === "search" && target.value) return
    event.preventDefault()
    if (space.top.id === "projects" && projectNamed(space.top.path)) qs("[data-return]",space.top.el).click()
    else space.close()
  } else if (prefs.projectIcons) {
    event.preventDefault()
    savePrefs({projectIcons:false})
    qs(".stack-toggle").focus({preventScroll:true})
  }
})

let lastDay = dateKey(new Date())
let clockTimer = 0
function tick() {
  clearTimeout(clockTimer)
  if (document.hidden) return
  const now = new Date()
  if (lastDay !== dateKey(now)) {
    lastDay = dateKey(now)
    panels.tick()
    space.tick()
  }
  updateTime(now,prefs.hour12)
  clockTimer = window.setTimeout(tick,60020 - Date.now()%60000)
}
document.addEventListener("visibilitychange",tick)
window.addEventListener("pageshow",tick)
tick()
