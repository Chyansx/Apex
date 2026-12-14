export function esc(input: string | number) {
  return String(input).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;")
}
export const qs = <T extends HTMLElement = HTMLElement>(selector: string, parent: ParentNode = document) => {
  const node = parent.querySelector<T>(selector)
  if (!node) throw new Error("找不到界面元素 " + selector)
  return node
}
export function avatar() {
  return '<span class="avatar" aria-hidden="true">玖</span>'
}
export const weekdays = ["日", "一", "二", "三", "四", "五", "六"]
export const pad = (n: number) => String(n).padStart(2, "0")
export const dateKey = (day: Date) => `${day.getFullYear()}-${pad(day.getMonth() + 1)}-${pad(day.getDate())}`
export const dateLabel = (d: Date) => `${d.getMonth() + 1}月${d.getDate()}日 星期${weekdays[d.getDay()]}`
export function timeLabel(d: Date, hour12 = false) {
  return pad(hour12 ? (d.getHours() % 12 || 12) : d.getHours()) + ":" + pad(d.getMinutes())
}
export function external(url: string, content: string, cls = "") {
  return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" class="${cls}">${content}<span class="sr-only">（在新标签页打开）</span></a>`
}
