import { featured } from "../content/projects.ts"
import { icon, wordmark, projectIcon } from "../icons.ts"
import { pad, qs } from "../ui.ts"
import { demo } from "./demos.ts"

const captions: Record<string, string> = {
  Ondra: "下次见面，还记得上次说过的小事。",
  Serica: "用中文写程序，会是什么样子？",
  Xael: "普通的一天，在农历里叫什么？"
}
export class Tour {
  readonly dialog = document.createElement("dialog")
  private index = 0
  constructor(
    private readonly inspect: (name: string) => void,
    private readonly change: (name: string | null, replace: boolean) => void
  ) {
    const d = this.dialog
    d.className = "tour"
    d.setAttribute("aria-label","作品漫游")
    d.innerHTML = `<div class="tour-layout">
      <header><div>${wordmark()}<span>作品漫游</span></div>
        <button class="tour-close" data-tour-action="close" aria-label="退出漫游">退出漫游 ${icon("close",18)}</button>
      </header>
      <div class="tour-scroll"><div class="tour-spread"></div></div>
      <footer>
        <div class="tour-pager">${featured.map((p, i) => `<button aria-label="${p.title}" data-page="${i}">${projectIcon(p)}<b>${p.title}</b></button>`).join("")}</div>
        <div class="turns">
          <button data-tour-action="previous" aria-label="上一个项目">${icon("left",21)}</button>
          <span aria-live="polite"></span>
          <button data-tour-action="next" aria-label="下一个项目">${icon("next",21)}</button>
        </div>
      </footer>
    </div>`
    document.body.append(d)
    d.addEventListener("cancel", e => { e.preventDefault(); this.close() })
    d.addEventListener("click", e => {
      const btn = (e.target as Element).closest("button")
      if (!btn) return
      if (btn.dataset.page) this.turn(Number(btn.dataset.page))
      switch (btn.dataset.tourAction) {
        case "previous": this.turn(this.index-1); break
        case "next": this.turn(this.index+1); break
        case "close": this.close(); break
        case "open":
          this.close(true)
          this.inspect(featured[this.index]!.name)
      }
    })
    d.addEventListener("keydown", e => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault()
        this.turn(this.index + (e.key === "ArrowLeft" ? -1 : 1))
      }
    })
    let start: Touch | undefined
    d.addEventListener("touchstart", e => {
      start = e.touches.length === 1 && !(e.target as Element).closest("pre,button") ? e.touches[0] : undefined
    }, { passive: true })
    d.addEventListener("touchend", e => {
      const end = e.changedTouches[0]
      if (!end || !start) return
      const dx = end.screenX-start.screenX
      if (Math.abs(dx) > 62 && Math.abs(dx) > 1.5*Math.abs(end.screenY-start.screenY)) this.turn(this.index + (dx < 0 ? 1 : -1))
      start = undefined
    }, { passive: true })
  }

  show(name?: string, fromHistory = false) {
    const i = featured.findIndex(item => item.name === name)
    const wasOpen = this.dialog.open
    if (!wasOpen) this.dialog.showModal()
    this.turn(i < 0 ? 0 : i, false)
    if (!fromHistory) this.change(featured[this.index]!.name, wasOpen)
  }

  close(fromHistory = false) {
    this.dialog.close()
    qs(".tour-spread", this.dialog).replaceChildren()
    if (!fromHistory) this.change(null, true)
  }

  private turn(value: number, update = true) {
    this.index = (value + featured.length) % featured.length
    const item = featured[this.index]!
    this.dialog.dataset.page = item.name
    const spread = qs(".tour-spread", this.dialog)
    const lostFocus = spread.contains(document.activeElement)
    spread.innerHTML = `<article class="tour-copy">
      <div class="tour-kicker"><span>${pad(this.index+1)}</span> ${item.subject}</div>
      <h2>${item.title} <em>${item.name}</em></h2>
      <h3>${captions[item.name]}</h3>
      <p>${item.intro}</p>
      <button class="tour-detail" data-tour-action="open">查看项目 ${icon("next",18)}</button>
    </article>
    <aside>${demo(item.name)}</aside>`
    qs(".tour-scroll", this.dialog).scrollTop = 0
    if (lostFocus) qs(".tour-detail",this.dialog).focus({ preventScroll: true })
    qs(".turns span",this.dialog).textContent = pad(this.index+1) + "  /  " + pad(featured.length)
    this.dialog.querySelectorAll<HTMLButtonElement>("[data-page]").forEach((b, i) => b.setAttribute("aria-pressed", String(i === this.index)))
    if (update) this.change(item.name, true)
  }
}
