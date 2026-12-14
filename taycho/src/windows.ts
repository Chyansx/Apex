import type { App, View } from "./app.ts"
import { dimensions, position, resize, type Bounds, type Placement, type Rect } from "./geometry.ts"
import { icon } from "./icons.ts"
import { appNames, type AppId } from "./shell.ts"
import { motionOff } from "./preferences.ts"
import { WindowMotion, dockSlot, type Launch } from "./window-motion.ts"
import { qs } from "./ui.ts"

const sizes: Record<AppId, [number, number]> = {
  projects: [996, 662], github: [965, 664], about: [680, 622], mail: [594, 573],
  terminal: [695, 448], calendar: [702, 473], settings: [665, 598],
  wallpapers: [708, 521], system: [516, 542]
}
const compact = matchMedia("(max-width: 760px), (max-height: 580px)")
const min: Bounds = { w: 358, h: 300 }
type Entry = {
  id: AppId
  path: string
  el: HTMLElement
  origin: HTMLElement | null
  view: View
  normal: Rect
  placement: Placement
  minimized: boolean
}

function frame(id: AppId) {
  const el = document.createElement("section")
  el.className = "window win-" + id
  el.dataset.app = id
  el.tabIndex = -1
  el.setAttribute("aria-labelledby", id + "-title")
  el.innerHTML = `<header class="titlebar">
    <div class="lights">
      <button data-op="close" aria-label="关闭" title="关闭">${icon("close", 10)}</button>
      <button data-op="min" aria-label="最小化" title="最小化">${icon("minus", 11)}</button>
      <button data-op="max" aria-label="最大化" title="最大化">${icon("expand", 10)}</button>
    </div>
    <h2 id="${id}-title">${appNames[id]}</h2>
    <button class="arrange" data-panel="windows" title="窗口管理" aria-label="窗口管理">${icon("windows", 17)}</button>
  </header>
  <div class="app-body"></div>
  ${["w","n","e","s","sw","nw","se","ne"].map(side => `<i class="grip" data-edge="${side}" aria-hidden="true"></i>`).join("")}`
  return el
}
function place(el: HTMLElement, rect: Rect) {
  Object.assign(el.style, {
    width: rect.w + "px", height: rect.h + "px", left: rect.x + "px", top: rect.y + "px"
  })
}

export class Workspace {
  private readonly host = qs("#windows")
  private readonly order: Entry[] = []
  private readonly motion = new WindowMotion()
  private readonly preview = document.createElement("div")
  private stopGesture?: () => void
  private showGroup: AppId[] = []
  private lastCompact = compact.matches

  constructor(
    private readonly apps: Record<AppId, App>,
    private readonly notify: (msg: string) => void,
    private readonly route: (id?: AppId, path?: string, replace?: boolean) => void
  ) {
    this.preview.className = "snap-preview"
    this.preview.hidden = true
    this.host.append(this.preview)
    new ResizeObserver(() => {
      this.stopGesture?.()
      this.motion.stopAll()
      const changed = compact.matches !== this.lastCompact
      this.lastCompact = compact.matches
      this.sync()
      if (changed && this.top) this.focus(this.top)
    }).observe(this.host)
    document.addEventListener("visibilitychange",() => { if (document.hidden) this.motion.stopAll() })
    document.addEventListener("preferences", event => {
      if (motionOff()) this.motion.stopAll()
      for (const win of this.order) win.view.onPrefs?.((event as CustomEvent).detail.change)
    })
  }
  get top(): Entry | undefined {
    for (let i = this.order.length - 1; i >= 0; i--) {
      const item = this.order[i]!
      if (!item.minimized) return item
    }
    return undefined
  }
  get list() { return this.order.map(win => ({ id: win.id, minimized: win.minimized })) }
  get mobile() { return compact.matches }
  private get bounds() { return { w: this.host.clientWidth, h: this.host.clientHeight } }

  private display(win: Entry) {
    const max = compact.matches || win.placement === "max"
    const bounds = this.bounds
    const rect = position(max ? "max" : win.placement, win.normal, bounds, min)
    place(win.el, rect)
    win.el.dataset.placement = max ? "max" : win.placement
    const btn = qs<HTMLButtonElement>('[data-op="max"]', win.el)
    const label = win.placement === "max" ? "还原窗口" : "最大化"
    if (btn.title !== label) {
      btn.title = label
      btn.setAttribute("aria-label", label)
      btn.innerHTML = icon(win.placement === "max" ? "restore" : "expand", 10)
    }
  }

  private sync() {
    const active = this.top
    const full = !!active && (compact.matches || active.placement === "max")
    document.documentElement.classList.toggle("has-window", !!active)
    qs("#desktop").inert = full
    qs(".dock").inert = !!active && compact.matches
    qs("[data-context-name]").textContent = active ? appNames[active.id] : "桌面"
    this.order.forEach((win, i) => {
      win.el.style.zIndex = String(i + 1)
      win.el.hidden = win.minimized ? !win.el.hasAttribute("data-departing") : compact.matches && active !== win
      win.el.inert = win.minimized || (full && active !== win)
      win.el.classList.toggle("front", active === win)
      this.display(win)
    })
    for (const item of document.querySelectorAll<HTMLElement>("[data-dock]")) {
      const win = this.order.find(w => w.id === item.dataset.dock)
      item.classList.toggle("running", !!win)
      item.classList.toggle("minimized", !!win?.minimized)
      if (win && win === active) item.setAttribute("aria-current", "true")
      else item.removeAttribute("aria-current")
    }
  }

  private focus(win: Entry) {
    if (!win.el.contains(document.activeElement)) win.el.focus({ preventScroll: true })
  }

  private raise(win: Entry) {
    win.minimized = false
    const index = this.order.indexOf(win)
    if (index >= 0) this.order.splice(index, 1)
    this.order.push(win)
    this.sync()
  }

  open(id: AppId, path?: string, fromHistory = false, launch?: Launch) {
    let win = this.order.find(entry => entry.id === id)
    const isNew = !win
    const entering = !win || win.minimized || win.el.hidden
    const prior = win && entering ? this.motion.take(win) : undefined
    const source = entering && !fromHistory && !motionOff()
      ? launch?.rect ?? dockSlot(id)?.getBoundingClientRect() : undefined
    const trigger = launch?.origin.isConnected ? launch.origin : null
    if (!win) {
      this.motion.stop(id)
      const el = frame(id)
      const [w, h] = sizes[id]
      const { w: width, h: height } = this.bounds
      const offset = (this.order.length % 4) * 20
      win = {
        id, el, path: "", placement: "free", minimized: false, view: {},
        origin: trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null),
        normal: { x: Math.round((width - w) / 2) + offset, y: Math.round((height - h) / 2) + offset, w, h }
      }
      this.host.append(el)
      this.listen(win)
      this.raise(win)
      const current = win
      win.view = this.apps[id]({
        el: qs(".app-body", el), notify: this.notify,
        open: (next, section) => this.open(next, section),
        route: (section, replace = false) => {
          current.path = section
          if (current === this.top) this.route(id, section, replace)
        },
        close: () => this.close(current)
      })
    } else {
      if (trigger?.closest("#desktop,.dock")) win.origin = trigger
      this.raise(win)
    }
    if (isNew || path !== undefined) {
      win.path = path || ""
      win.view.navigate?.(win.path)
    }
    if (entering) this.motion.show(win,source,prior)
    if (!fromHistory) this.route(id, win.path)
    this.focus(win)
  }

  private listen(win: Entry) {
    const el = win.el
    const activate = () => {
      if (this.top === win || win.minimized) return
      this.raise(win)
      this.route(win.id, win.path, true)
    }
    el.addEventListener("focusin", activate)
    el.addEventListener("pointerdown", event => {
      activate()
      const target = event.target as Element
      const drag = target.closest<HTMLElement>(".titlebar,[data-edge]")
      if (event.button !== 0 || !event.isPrimary || !drag || target.closest("button") || compact.matches) return
      this.focus(win)
      this.beginGesture(win, drag, event)
    }, true)
    const bar = qs(".titlebar", el)
    bar.addEventListener("dblclick", e => {
      if (!(e.target as Element).closest("button")) this.maximize(win)
    })
    bar.addEventListener("click", e => {
      switch ((e.target as Element).closest<HTMLElement>("[data-op]")?.dataset.op) {
        case "close": this.close(win); break
        case "min": this.minimize(win); break
        case "max": this.maximize(win); break
      }
    })
  }

  private beginGesture(win: Entry, drag: HTMLElement, event: PointerEvent) {
    this.stopGesture?.()
    this.motion.stop(win.id)
    const { clientX: sx, clientY: sy, pointerId } = event
    const bounds = this.bounds
    const container = this.host.getBoundingClientRect()
    const edge = drag.dataset.edge
    const original = { ...win.normal }
    const mode = win.placement
    let start = position(win.placement, win.normal, bounds, min)
    let moved = false
    let snap: Placement = "free"
    drag.setPointerCapture(pointerId)
    const group = new AbortController()
    const move = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return
      const dx = e.clientX - sx
      const dy = e.clientY - sy
      if (!moved && Math.hypot(dx, dy) < 4) return
      if (!moved) {
        if (mode !== "free" && !edge) {
          const fraction = (sx - container.left - start.x) / start.w
          start = dimensions(win.normal, bounds, min)
          start.x = sx - container.left - fraction * start.w
          start.y = sy - container.top - 21
        }
        win.placement = "free"
        this.display(win)
        document.documentElement.classList.add("moving")
        moved = true
      }
      if (edge) {
        win.normal = resize(start, edge, dx, dy, bounds, min)
      } else {
        win.normal = dimensions({ ...start, x: start.x + dx, y: start.y + dy }, bounds, min)
        snap = e.clientY < container.top + 6 ? "max" : e.clientX < container.left + 8
          ? "left" : e.clientX > container.right - 8 ? "right" : "free"
        this.preview.hidden = snap === "free"
        if (snap !== "free") place(this.preview, position(snap, win.normal, bounds, min))
      }
      place(win.el, win.normal)
    }
    const end = (cancel: boolean) => {
      group.abort()
      this.stopGesture = undefined
      if (drag.hasPointerCapture(pointerId)) drag.releasePointerCapture(pointerId)
      this.preview.hidden = true
      document.documentElement.classList.remove("moving")
      if (!moved) return
      const prior = !cancel && snap !== "free" ? this.motion.take(win) : undefined
      if (cancel || snap !== "free") {
        win.normal = original
        win.placement = cancel ? mode : snap
      }
      this.sync()
      if (prior) this.motion.show(win,undefined,prior,true)
    }
    this.stopGesture = () => end(true)
    const opts = { signal: group.signal }
    drag.addEventListener("pointermove", move, opts)
    drag.addEventListener("pointerup", () => end(false), opts)
    drag.addEventListener("pointercancel", this.stopGesture, opts)
    drag.addEventListener("lostpointercapture", this.stopGesture, opts)
    window.addEventListener("blur", this.stopGesture, opts)
  }
  cancelDrag() {
    if (!this.stopGesture) return false
    this.stopGesture()
    return true
  }
  private afterDismiss(win?: Entry) {
    this.sync()
    const active = this.top
    this.route(active?.id, active?.path, true)
    if (active) this.focus(active)
    else {
      const target = win?.origin
      if (target?.isConnected && target.getClientRects().length) target.focus({ preventScroll: true })
      else qs("#desktop").focus({ preventScroll: true })
    }
  }
  close(win = this.top) {
    if (!win) return
    this.stopGesture?.()
    const prior = this.motion.take(win)
    win.view.dispose?.()
    this.order.splice(this.order.indexOf(win), 1)
    win.el.inert = true
    this.afterDismiss(win)
    this.motion.dismiss(win,prior,true)
  }
  minimize(win = this.top) {
    if (!win || win.minimized) return
    this.stopGesture?.()
    const prior = this.motion.take(win)
    win.minimized = true
    this.afterDismiss(win)
    this.motion.dismiss(win,prior,false)
  }
  maximize(win = this.top) {
    if (!win || compact.matches) return
    this.arrange(win.placement === "max" ? "free" : "max", win)
  }
  arrange(mode: Placement, win = this.top) {
    if (!win || compact.matches) return
    this.stopGesture?.()
    const prior = this.motion.take(win)
    win.placement = mode
    this.sync()
    this.motion.show(win,undefined,prior,true)
    this.focus(win)
  }
  showDesktop(restore = true) {
    this.stopGesture?.()
    const revealing = !this.top && !!this.showGroup.length && restore
    const group = this.order.filter(win => revealing ? this.showGroup.includes(win.id) : !win.minimized)
    const transitions = group.map(win => ({
      win, prior: this.motion.take(win),
      slot: revealing && !motionOff() ? dockSlot(win.id)?.getBoundingClientRect() : undefined
    }))
    this.showGroup = revealing ? [] : group.map(win => win.id)
    for (const win of group) win.minimized = !revealing
    this.afterDismiss()
    for (const {win,prior,slot} of transitions) {
      if (revealing) this.motion.show(win,slot,prior)
      else this.motion.dismiss(win,prior,false)
    }
  }
  tick() { for (const win of this.order) win.view.onDate?.() }
}
