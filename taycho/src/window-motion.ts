import type { AppId } from "./shell.ts"
import { motionOff } from "./preferences.ts"

type Target = { id: AppId; el: HTMLElement }
type Pose = { rect: DOMRect; opacity: number }
type Flight = { player: Animation; settle: () => void }
export type Launch = { origin: HTMLElement; rect?: DOMRect }

const rest = "translate(0px,0px) scale(1,1)"
const enabled = () => !motionOff() && !document.hidden && !!Element.prototype.animate

export function launchAt(origin: HTMLElement): Launch {
  const symbol = origin.querySelector(".project-icon,.app-icon,.blue-folder,.paper") ?? origin
  return { origin, rect: enabled() ? symbol.getBoundingClientRect() : undefined }
}

export function dockSlot(id: AppId) {
  const button = document.querySelector<HTMLElement>(`[data-dock="${id}"]`)
  if (button?.offsetWidth) return button
  return document.querySelector<HTMLElement>('[data-dock="launcher"]')
}

function projected(base: DOMRect, to: DOMRect, uniform = false) {
  const dx = to.x + (to.width - base.width) / 2 - base.x
  const dy = to.y + (to.height - base.height) / 2 - base.y
  const sx = to.width / base.width
  const sy = to.height / base.height
  const scale = Math.max(.052, Math.min(.6, Math.max(sx,sy)))
  return `translate(${dx}px,${dy}px) scale(${uniform ? scale : sx},${uniform ? scale : sy})`
}

// Logical state, focus and history change immediately. Use the live element
// for the visual tail so scroll state, selection and IDs are never duplicated.
export class WindowMotion {
  private flights = new Map<AppId,Flight>()

  stop(id: AppId) {
    const flight = this.flights.get(id)
    if (!flight) return
    this.flights.delete(id)
    flight.player.cancel()
    flight.settle()
  }
  stopAll() {
    for (const id of this.flights.keys()) this.stop(id)
  }
  take({id,el}: Target): Pose | undefined {
    const pose = enabled() && el.offsetWidth ? {
      rect: el.getBoundingClientRect(), opacity: Number(getComputedStyle(el).opacity)
    } : undefined
    this.stop(id)
    return pose
  }
  private play({id,el}: Target, frames: Keyframe[], duration: number, easing: string, settle = () => {}) {
    const player = el.animate(frames, {duration, easing, fill:"both"})
    this.flights.set(id,{ player, settle })
    const finish = () => {
      if (this.flights.get(id)?.player === player) this.stop(id)
    }
    void player.finished.then(finish,finish)
  }
  show(win: Target, start?: DOMRect, prior?: Pose, resize = false) {
    if (!enabled() || !win.el.offsetWidth || (resize && !prior)) return
    const dest = win.el.getBoundingClientRect()
    const from = prior ? projected(dest,prior.rect) : start?.width ? projected(dest,start,true)
      : "translate(0px,9px) scale(.975,.975)"
    this.play(win,[
      { transform:from, opacity:prior?.opacity ?? 0 },
      { opacity:1, offset:.56 },
      { transform:rest, opacity:1 }
    ],resize ? 235 : start || prior ? 340 : 185, "cubic-bezier(.2,.81,.23,1)")
  }
  dismiss(win: Target, prior: Pose | undefined, closing: boolean) {
    const {el,id} = win
    const complete = () => {
      delete el.dataset.departing
      if (closing) el.remove()
      else el.hidden = true
    }
    if (!enabled() || !prior || prior.opacity < .015) {
      complete()
      return
    }
    el.inert = true
    el.hidden = false
    el.dataset.departing = closing ? "close" : "minimize"
    const base = el.getBoundingClientRect()
    const slot = !closing && dockSlot(id)?.getBoundingClientRect()
    const target = slot && slot.width ? projected(base,slot,true) : "translate(0px,7px) scale(.964,.964)"
    const start = projected(base,prior.rect)
    if (closing) {
      this.play(win,[
        {transform:start, opacity:prior.opacity},
        {transform:start+" scale(.968)", opacity:0}
      ],135,"ease-out",complete)
    } else {
      this.play(win,[
        {transform:start,opacity:prior.opacity},
        {opacity:prior.opacity * .9,offset:.55},
        {transform:target,opacity:0}
      ],275,"cubic-bezier(.42,.02,.25,1)",complete)
    }
  }
}
