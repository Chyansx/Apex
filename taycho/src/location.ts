import { projectNamed, featuredNames } from "./content/projects.ts"
import { dateKey } from "./ui.ts"
import { readDay } from "./calendar.ts"
import { appNames, isApp, type AppId } from "./shell.ts"

type Place = AppId | "tour"
export function currentRoute() {
  const parts = location.hash.replace(/^#\/?/,"").split("/")
  const id = parts[0] || ""
  let path = ""
  try { path = decodeURIComponent(parts[1] || "") } catch { /* Discard invalid fragments. */ }
  if (id === "tour") {
    const match = projectNamed(path)
    return {id,path:match && featuredNames.includes(match.name) ? match.name : featuredNames[0]!} as const
  }
  if (!isApp(id)) return {id:undefined,path:""} as const
  if (id === "projects") path = projectNamed(path)?.name || ""
  else if (id === "github") path = ["repos","activity"].includes(path) ? path : ""
  else if (id === "calendar") path = dateKey(readDay(path)) === path ? path : ""
  else path = ""
  return {id,path}
}

// The view changes immediately on a local Return, while history.back() completes
// asynchronously. Only navigation initiated by the browser should rebuild the view.
type Update = { hash: string, replace: boolean }
const queued: Update[] = []
let returningTo: string | undefined

function writeHistory(update: Update) {
  if (returningTo) {
    queued.push(update)
    return
  }
  const {hash, replace} = update
  if (hash === location.hash) return
  const url = location.href.split("#")[0]! + hash
  try {
    if (replace && history.state?.taychoPrevious === url) {
      returningTo = url
      history.back()
    } else if (replace) history.replaceState(history.state,"",url)
    else history.pushState({taychoPrevious:location.href},"",url)
  } catch {
    // Some sandboxed previews disallow history writes. Keep the local UI usable.
    returningTo = undefined
  }
}

export function observeRoutes(visit: () => void) {
  window.addEventListener("hashchange", event => {
    const local = event.newURL === returningTo
    returningTo = undefined
    if (local) {
      for (const update of queued.splice(0)) writeHistory(update)
    } else {
      queued.length = 0
      visit()
    }
  })
  visit()
}

export function setRoute(id?: Place, path = "", replace = false) {
  const section = id === "projects" && path === "all" ? "" : path
  const next = id ? "#/"+id+(section ? "/"+encodeURIComponent(section) : "") : ""
  const title = id === "tour" ? "作品漫游" : id === "projects" && section ? projectNamed(section)?.title : id && appNames[id]
  document.title = title ? title+" · Taycho OS" : "Taycho OS · 白玖玄 | 星玖工作室"
  writeHistory({ hash: next, replace })
}
