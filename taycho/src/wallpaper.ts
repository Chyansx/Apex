import { terrainRenderer } from "./scenery/render.ts"
import { softwareRenderer } from "./scenery/software.ts"
import { qs } from "./ui.ts"

export const wallpapers = {
  dawn: "晨光 · 杰克逊湖",
  snow: "晴雪 · 杰克逊湖",
  night: "星夜 · 杰克逊湖"
}
export type Wallpaper = keyof typeof wallpapers
let wall: Wallpaper = "dawn"
const themeColor = document.createElement("meta")
let repaint = () => {}

export function changeWallpaper(key: Wallpaper) {
  document.documentElement.dataset.wall = key
  themeColor.content = getComputedStyle(document.documentElement).getPropertyValue("--browser-chrome").trim()
  wall = key
  repaint()
}
export function observeWallpaper() {
  themeColor.name = "theme-color"
  document.head.append(themeColor)
  const surface = qs(".wallpaper")
  const canvas = qs<HTMLCanvasElement>("canvas",surface)
  let gl: WebGL2RenderingContext | null = null
  let terrain: ReturnType<typeof terrainRenderer> | undefined
  let software: ReturnType<typeof softwareRenderer> | undefined
  let alternative: HTMLCanvasElement | undefined
  let frame = 0
  let previous = ""
  let gpuEnabled = true
  const sizeCanvas = (el:HTMLCanvasElement,w:number,h:number,scale:number) => {
    const width = Math.max(1,Math.round(w*scale)), height = Math.max(1,Math.round(h*scale))
    if (el.width !== width || el.height !== height) {
      el.width = width
      el.height = height
    }
  }

  function render() {
    if (document.hidden) return
    const w = surface.clientWidth, h = surface.clientHeight
    const scale = Math.min(Math.max(1.35,devicePixelRatio || 1), 2, Math.sqrt(5_000_000/(w*h)))
    const key = [w,h,scale,wall].join("/")
    if (key === previous || !w || !h) return
    previous = key
    if (gpuEnabled && !gl?.isContextLost()) {
      try {
        sizeCanvas(canvas,w,h,scale)
        gl ||= canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, powerPreference: "low-power" })
        if (gl) {
          terrain ||= terrainRenderer(gl)
          terrain.render(wall)
          if (gl.isContextLost()) return
          alternative?.remove()
          alternative = software = undefined
          canvas.style.opacity = "1"
          surface.dataset.engine = "webgl2"
          surface.dataset.rendered = wall
          return
        }
        gpuEnabled = false
      } catch (error) {
        console.warn("WebGL 2 暂不可用，改用软件绘制山景。",error)
        terrain?.dispose()
        terrain = undefined
        gpuEnabled = false
      }
    }
    canvas.style.opacity = "0"
    try {
      if (!alternative) {
        alternative = document.createElement("canvas")
        surface.append(alternative)
      }
      sizeCanvas(alternative,w,h,Math.min(devicePixelRatio || 1,1.6,Math.sqrt(1_750_000/(w*h))))
      const ctx = alternative.getContext("2d",{alpha:false})
      if (!ctx) throw new Error("此浏览器无法绘制画布")
      software ||= softwareRenderer(ctx)
      software(wall)
      alternative.style.opacity = "1"
      surface.dataset.engine = "2d"
      surface.dataset.rendered = wall
    } catch (error) {
      if (alternative) alternative.style.opacity = "0"
      surface.dataset.engine = "css"
      delete surface.dataset.rendered
      console.warn("桌面已切换到简洁背景。", error)
    }
  }
  repaint = () => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(render)
  }
  const size = new ResizeObserver(repaint)
  size.observe(surface)
  canvas.addEventListener("webglcontextlost", event => {
    event.preventDefault()
    terrain = undefined
    previous = ""
    repaint()
  })
  canvas.addEventListener("webglcontextrestored", () => {
    gpuEnabled = true
    previous = ""
    repaint()
  })
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(frame)
    else repaint()
  })
  window.addEventListener("pagehide", e => {
    if (!e.persisted) {
      cancelAnimationFrame(frame)
      size.disconnect()
      terrain?.dispose()
    }
  })
}
