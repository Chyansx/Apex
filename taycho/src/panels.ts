import { appIcon, icon, projectIcon } from "./icons.ts"
import { featured, matches, projectLabel, projects } from "./content/projects.ts"
import { appNames, updateTime } from "./shell.ts"
import { qs } from "./ui.ts"
import { apps, menu, launcherPage, guidePage, searchPage, networkStatus, today } from "./menus.ts"
import { bindSettings, syncSettings } from "./apps/settings.ts"
import { prefs } from "./preferences.ts"
import type { Workspace } from "./windows.ts"

function bindSearch(el: HTMLElement) {
  const results = qs("#suggestions",el)
  const input = qs<HTMLInputElement>("input",el)
  let chosen = 0
  let rows: HTMLButtonElement[] = []
  function select(i: number) {
    if (!rows.length) return
    rows[chosen]?.setAttribute("aria-selected","false")
    chosen = (i+rows.length)%rows.length
    const current = rows[chosen]!
    current.setAttribute("aria-selected","true")
    input.setAttribute("aria-activedescendant",current.id)
    current.scrollIntoView({block:"nearest"})
  }
  function render() {
    const q = input.value.trim().toLowerCase()
    const found = (q ? projects : featured).filter(p => matches(p,q)).map(p =>
      [`data-project="${p.name}"`,projectIcon(p),projectLabel(p),p.subject])
    const programs = apps.filter(id => {
      const aliases = id === "about" ? "白玖玄 ntars 星玖工作室" : id === "mail" ? "邮箱 QQ 微信" : id === "wallpapers" ? "杰克逊湖 晨光 晴雪 星夜" : ""
      return (id+" "+appNames[id]+" "+aliases).toLowerCase().includes(q)
    }).map(id => [`data-open="${id}"`,appIcon(id),appNames[id],"应用"])
    const list = [...found,...programs]
    if ("作品漫游 tour".includes(q)) list.push(["data-tour",icon("book",24),"作品漫游","精选"])
    if ("观景模式 scenery".includes(q)) list.push(['data-action="scenery"',icon("picture",24),"观景模式","桌面"])
    results.innerHTML = list.length ? list.map(([data,mark,name,note],i) =>
      `<button ${data} id="match-${i}" role="option" tabindex="-1" aria-selected="false">
        <span class="match-icon">${mark}</span>${name}<small>${note}</small>
      </button>`).join("") : '<p class="menu-note">没有匹配项，试试输入项目名或编程语言。</p>'
    qs("footer span",el).textContent = list.length+" 项结果"
    rows = Array.from(results.querySelectorAll("button"))
    input.removeAttribute("aria-activedescendant")
    results.scrollTop = 0
    select(0)
  }
  input.oninput = render
  input.onkeydown = event => {
    if (event.isComposing) return
    if (event.key === "ArrowDown") select(chosen+1)
    else if (event.key === "ArrowUp") select(chosen-1)
    else if (event.key === "Enter") rows[chosen]?.click()
    else return
    event.preventDefault()
  }
  render()
  input.focus()
}

const dialogs = { guide:"桌面指南", search:"搜索", launcher:"启动台" }
export class Panels {
  private host = qs("#panels")
  private target: HTMLElement | null = null
  private previous: HTMLElement | null = null
  private panel?: HTMLElement
  private key = ""
  get active() { return !!this.panel }
  constructor(private readonly space: Workspace) {
    for (const trigger of document.querySelectorAll("[data-panel], [data-open='launcher']")) {
      trigger.setAttribute("aria-expanded","false")
      trigger.setAttribute("aria-controls","panels")
    }
    document.addEventListener("pointerdown",event => {
      if (!this.panel || this.panel instanceof HTMLDialogElement) return
      const target = event.target as Element
      if (!this.panel.contains(target) && !this.target?.contains(target)) this.close(false)
    },true)
    document.addEventListener("focusin",event => {
      if (this.panel && !(this.panel instanceof HTMLDialogElement) && !this.panel.contains(event.target as Node) && event.target !== this.target) this.close(false)
    })
    document.addEventListener("preferences",() => {
      if (this.key === "control" && this.panel) syncSettings(this.panel)
    })
    const network = () => {
      qs('[data-panel="network"]').innerHTML = icon(navigator.onLine ? "wifi":"offline",19)
      if (this.key === "network" && this.panel) this.panel.innerHTML = networkStatus()
    }
    window.addEventListener("online",network)
    window.addEventListener("offline",network)
    window.addEventListener("resize",() => {
      if (this.panel && !(this.panel instanceof HTMLDialogElement)) this.close()
    })
  }
  tick() {
    if (this.key === "today" && this.panel) this.panel.innerHTML = today()
  }
  close(restore = true) {
    if (!this.panel) return
    const origin = this.target || this.previous
    this.target?.setAttribute("aria-expanded","false")
    const panel = this.panel
    this.panel = undefined
    this.key = ""
    this.target = null
    this.previous = null
    if (panel instanceof HTMLDialogElement) panel.close()
    panel.remove()
    if (restore && origin?.isConnected) origin.focus({preventScroll:true})
  }
  toggle(key: string, trigger?: HTMLElement, point?: {x:number;y:number}) {
    if (this.key === key && this.target === (trigger || null) && !point) {
      this.close()
      return
    }
    this.close()
    this.key = key
    this.target = trigger || null
    this.previous = document.activeElement instanceof HTMLElement ? document.activeElement : null
    this.target?.setAttribute("aria-expanded","true")
    if (Object.hasOwn(dialogs,key)) {
      const el = document.createElement("dialog")
      this.panel = el
      el.className = "floating modal panel-"+key
      el.setAttribute("aria-label",dialogs[key as keyof typeof dialogs])
      el.innerHTML = key === "search" ? searchPage() : key === "launcher" ? launcherPage(this.space) : guidePage()
      el.addEventListener("cancel", event => { event.preventDefault(); this.close() })
      el.addEventListener("click",event => {
        if (event.target !== el) return
        const r = el.getBoundingClientRect()
        if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) this.close()
      })
      this.host.append(el)
      el.showModal()
      if (key === "launcher" && trigger) {
        const box = trigger.getBoundingClientRect()
        el.style.setProperty("--tip", Math.min(el.offsetWidth,Math.max(0,box.left + box.width/2 - el.offsetLeft)) + "px")
      }
      if (key === "search") bindSearch(el)
      return
    }
    const el = document.createElement("section")
    this.panel = el
    const simple = !["today","network","control"].includes(key)
    el.className = "floating popover panel-" + key + (simple ? " menu" : "")
    el.tabIndex = -1
    el.setAttribute("aria-label",trigger?.getAttribute("aria-label") || trigger?.textContent?.trim() || "桌面操作")
    el.innerHTML = menu(key,this.space)
    this.host.append(el)
    if (key === "control") bindSettings(el)
    if (key === "today") updateTime(new Date(),prefs.hour12)
    const pos = trigger?.getBoundingClientRect()
    const x = point?.x ?? (pos && pos.left > innerWidth/2 ? pos.right - el.offsetWidth : pos?.left ?? 8)
    const y = point?.y ?? (pos?.bottom || 0) + 6
    const bounds = qs("#root").getBoundingClientRect()
    el.style.left = Math.max(8,Math.min(x, bounds.width-el.offsetWidth-8))+"px"
    el.style.top = Math.max(8,Math.min(y, bounds.height-el.offsetHeight-8))+"px"
    const tip = point?.x ?? (pos ? pos.left + pos.width / 2 : x)
    el.style.setProperty("--tip", Math.max(0,Math.min(el.offsetWidth,tip - el.offsetLeft))+"px")
    if (simple) {
      el.addEventListener("keydown",event => {
        const items = Array.from(el.querySelectorAll("button"))
        const at = items.indexOf(document.activeElement as HTMLButtonElement)
        if (event.key === "ArrowDown") items[(at+1)%items.length]?.focus()
        else if (event.key === "ArrowUp") items[(at+items.length-1)%items.length]?.focus()
        else if (event.key === "Home") items[0]?.focus()
        else if (event.key === "End") items.at(-1)?.focus()
        else return
        event.preventDefault()
      })
    }
    const focus = el.querySelector("button") ?? el
    focus.focus({preventScroll:true})
  }
}
