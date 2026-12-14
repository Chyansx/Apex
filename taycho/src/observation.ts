import { wallKeys } from "./apps/settings.ts"
import { prefs, savePrefs } from "./preferences.ts"
import { wallpapers } from "./wallpaper.ts"

export function createObservation() {
  const dialog = document.createElement("dialog")
  dialog.className = "observation"
  dialog.setAttribute("aria-label","观景模式，左右方向键切换光照，按 Esc 或点击退出")
  const hint = document.createElement("span")
  hint.setAttribute("role","status")
  dialog.append(hint)
  document.body.append(dialog)
  let timer = 0
  function showHint() {
    hint.textContent = wallpapers[prefs.wall]+"　·　轻点退出"
    hint.hidden = false
    clearTimeout(timer)
    timer = window.setTimeout(() => { hint.hidden = true },1900)
  }
  function cycle(offset:number) {
    const i = (wallKeys.indexOf(prefs.wall)+wallKeys.length+offset)%wallKeys.length
    savePrefs({wall:wallKeys[i]!})
    showHint()
  }
  function close() {
    clearTimeout(timer)
    document.documentElement.classList.remove("observing")
    dialog.close()
  }
  dialog.oncancel = e => { e.preventDefault(); close() }
  dialog.onclick = close
  dialog.onkeydown = event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    if ((event.key === "ArrowLeft" || event.key === "ArrowRight") && !event.repeat) {
      event.preventDefault()
      cycle(event.key === "ArrowLeft" ? -1 : 1)
    } else if (event.key === "Enter" || event.key === " ") close()
  }
  let start: Touch | undefined
  dialog.addEventListener("touchstart",e => { start = e.touches.length === 1 ? e.touches[0] : undefined }, {passive:true})
  dialog.addEventListener("touchend", e => {
    if (!start || !e.changedTouches.length) return
    const dx = e.changedTouches[0]!.clientX-start.clientX
    if (Math.abs(dx) > 55) {
      if (e.cancelable) e.preventDefault()
      cycle(dx > 0 ? -1 : 1)
    }
    start = undefined
  }, {passive:false})
  return {
    get active() { return dialog.open },
    show() {
      dialog.showModal()
      document.documentElement.classList.add("observing")
      showHint()
    },
    close
  }
}
