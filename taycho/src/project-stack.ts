import { motionOff, prefs } from "./preferences.ts"
import { qs } from "./ui.ts"

// The launch targets stay in the layout. Only their artwork travels, so a
// second click can reverse an animation or open an item before it has settled.
export function bindProjectStack() {
  const desk = qs("#desktop")
  const toggle = qs<HTMLButtonElement>(".stack-toggle", desk)
  const label = qs(".stack-label", toggle)
  const grid = qs("#desktop-projects", desk)
  const buttons = Array.from(grid.querySelectorAll("button"))
  const symbols = buttons.map(button => qs(".project-icon", button))
  const captions = buttons.map(button => qs(".project-caption", button))
  const covers = Array.from(toggle.querySelectorAll<HTMLElement>(".project-icon"))
  let playing: Animation[] = []
  let expanded: boolean | undefined
  let foldedScroll = 0

  function layout(open: boolean) {
    desk.classList.toggle("with-projects", open)
    grid.hidden = !open
    if (open) desk.scrollTop = 0
    else desk.scrollTop = foldedScroll
  }
  function stop() {
    for (const effect of playing) effect.cancel()
    playing = []
  }
  function finish() {
    stop()
    if (!expanded) layout(false)
  }

  function sync() {
    const open = prefs.projectIcons
    if (expanded === open) {
      if (playing.length && motionOff()) finish()
      return
    }
    const animate = expanded !== undefined && !motionOff() && typeof toggle.animate === "function"
    const positions = playing.length ? symbols.map(el => ({
      rect:el.getBoundingClientRect(), opacity:getComputedStyle(el).opacity
    })) : []
    const opacity = playing.length ? captions.map(el => getComputedStyle(el).opacity) : []
    stop()
    if (open && grid.hidden) foldedScroll = desk.scrollTop
    expanded = open
    toggle.setAttribute("aria-expanded", String(open))
    label.textContent = open ? "收起项目" : "展开项目"
    if (!open && grid.contains(document.activeElement)) toggle.focus({preventScroll:true})
    grid.inert = !open
    if (open || !animate) layout(open)
    if (!animate) return

    const anchors = covers.map(el => el.getBoundingClientRect()).filter(rect => rect.width > 0)
    if (!anchors.length) {
      const target = toggle.getBoundingClientRect()
      anchors.push(new DOMRect(target.x + (target.width - 23) / 2, target.y + (target.height - 23) / 2, 23, 23))
    }
    const final = symbols.map(el => el.getBoundingClientRect())
    const effects = playing
    for (const [i, symbol] of symbols.entries()) {
      const rect = final[i]!
      const stack = anchors[i % anchors.length]!
      const from = (source: DOMRect) => {
        const dx = source.x + source.width / 2 - rect.x - rect.width / 2
        const dy = source.y + source.height / 2 - rect.y - rect.height / 2
        return `translate(${dx}px,${dy}px) scale(${source.width / rect.width})`
      }
      const atRest = "translate(0px,0px) scale(1)"
      const delay = positions.length ? 0 : (i % 4) * 9
      effects.push(symbol.animate([
        {transform: positions[i] ? from(positions[i].rect) : open ? from(stack) : atRest,
          opacity: positions[i]?.opacity ?? (open ? "0" : "1")},
        {transform: open ? atRest : from(stack), opacity: open ? 1 : 0}
      ],{
        duration: open ? 365 : 240, delay, fill:"both",
        easing: open ? "cubic-bezier(.19,.86,.24,1.04)" : "cubic-bezier(.38,0,.38,1)"
      }))
      effects.push(captions[i]!.animate(
        [{opacity:opacity[i] ?? (open ? "0" : "1")},{opacity:open ? 1 : 0}],
        {duration:open ? 160 : 90, delay: open ? delay + 115 : 0, fill:"both"}
      ))
    }
    void Promise.allSettled(effects.map(effect => effect.finished)).then(() => {
      if (playing === effects) finish()
    })
  }

  grid.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    const index = buttons.indexOf(event.target as HTMLButtonElement)
    if (index < 0) return
    const columns = Number(getComputedStyle(grid).getPropertyValue("--columns"))
    const next: Record<string,number> = {
      ArrowRight:index+1, ArrowLeft:index-1, ArrowUp:index-columns, ArrowDown:index+columns,
      Home:0, End:buttons.length-1
    }
    if (!Object.hasOwn(next,event.key)) return
    event.preventDefault()
    buttons[next[event.key]!]?.focus()
  })
  toggle.addEventListener("keydown", event => {
    if (!expanded || (event.key !== "ArrowUp" && event.key !== "ArrowDown")) return
    event.preventDefault()
    buttons[0]?.focus()
  })

  document.addEventListener("preferences",sync)
  window.addEventListener("resize",() => { if (playing.length) finish() })
  sync()
}
