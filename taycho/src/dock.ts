import { motionOff, solidOn } from "./preferences.ts"
import { qs } from "./ui.ts"

const precise = matchMedia("(hover: hover) and (pointer: fine)")

// Keep the hit areas in place while scaling artwork. The cosine has zero
// slope both under the pointer and where an icon falls out of range.
export function bindDock() {
  const dock = qs(".dock")
  const slots = Array.from(dock.querySelectorAll("button"))
  for (const bar of [dock, qs(".stack-toggle")]) {
    let next = 0
    let x = 0
    const clear = () => {
      cancelAnimationFrame(next)
      next = 0
      if (!bar.hasAttribute("data-tracking")) return
      bar.removeAttribute("data-tracking")
      bar.style.removeProperty("--shine")
      if (bar === dock) for (const item of slots) {
        for (const key of ["--zoom", "--spread", "--lift", "--clearance"]) item.style.removeProperty(key)
      }
    }
    const draw = () => {
      next = 0
      const bounds = bar.getBoundingClientRect()
      const offset = x - bounds.left
      const items = bar === dock ? slots.filter(b => b.offsetWidth).map(button => ({
        button, width: button.offsetWidth, distance: button.offsetLeft + button.offsetWidth/2 - offset
      })) : []
      bar.setAttribute("data-tracking","")
      if (!solidOn()) bar.style.setProperty("--shine", Math.round(offset) + "px")
      for (const {button, width, distance} of items) {
        const t = Math.min(1,Math.abs(distance)/(width * 2.45))
        const weight = (1 + Math.cos(Math.PI * t)) / 2
        const growth = Math.min(15,width * .24) * weight
        const rise = growth * .36
        const shift = Math.sin(t * Math.PI) * Math.sign(distance) * width * .10
        button.style.setProperty("--zoom", (1 + growth / width).toFixed(4))
        button.style.setProperty("--lift", (-rise).toFixed(2) + "px")
        button.style.setProperty("--spread", shift.toFixed(2) + "px")
        button.style.setProperty("--clearance", Math.ceil(growth + rise) + "px")
      }
    }
    bar.addEventListener("pointermove", event => {
      if (event.pointerType === "touch" || !precise.matches || motionOff()) return
      x = event.clientX
      if (!next) next = requestAnimationFrame(draw)
    })
    bar.addEventListener("pointerleave",clear)
    bar.addEventListener("pointercancel",clear)
    bar.addEventListener("keydown",clear)
    document.addEventListener("preferences",clear)
    window.addEventListener("blur",clear)
    window.addEventListener("resize",clear)
    precise.addEventListener("change",clear)
  }
}
