import { icon } from "../icons.ts"
import { dateKey, dateLabel, esc, weekdays } from "../ui.ts"
import { earliest, latest, lunarDate, offsetDay, readDay } from "../calendar.ts"

const memories = [
  ["我的拿铁不加糖。", "路过上次那家咖啡店了，要帮你带一杯吗？拿铁，不加糖。"],
  ["我最喜欢栀子花。", "楼下的栀子花开了。你上回说最喜欢这个味道，下班要不要绕过来走走？"]
] as const
function memoryDemo(value: string) {
  const choice = memories[Number(value || -1)]
  return `<div class="demo memory">
    <div class="demo-caption">${icon("message",16)} 记忆示例<span>预设对话</span></div>
    <div class="memory-thread" aria-live="polite">${choice ? `
      <span class="bubble from-user">${choice[0]}</span>
      <small>几天后</small><span class="bubble">${choice[1]}</span>` : `
      <span class="bubble">有什么事，想让我下次见面也记得？</span>
      <div class="bubble-options">${memories.map((row, i) => `<button data-demo-value="${i}">${row[0]}</button>`).join("")}</div>`}
    </div>
    ${choice ? `<button data-demo-value="" class="demo-reset">${icon("refresh",14)} 换个话题</button>` : "<small>选一句话，看看下一次见面。</small>"}
  </div>`
}

const outputs = {
  "LLVM IR": "define i32 @sum(i32 %a, i32 %b) {\n  %s = add i32 %a, %b\n  ret i32 %s\n}",
  Rust: "fn sum(a: i32, b: i32) -> i32 {\n    a + b\n}",
  C: "int sum(int a, int b) {\n    return a + b;\n}",
  Go: "func sum(a, b int) int {\n    return a + b\n}"
}
function languageDemo(value: string) {
  const target = (Object.hasOwn(outputs, value) ? value : "Rust") as keyof typeof outputs
  return `<div class="demo language">
    <div class="demo-caption">${icon("code",17)} 编译目标<span>示意代码</span></div>
    <div class="program-title">两个整数求和</div>
    <div class="program-flow">中文源程序 ${icon("next",14)} 三层中间表示 ${icon("next",14)} ${target}</div>
    <pre aria-live="polite"><code>${esc(outputs[target])}</code></pre>
    <div class="targets">${Object.keys(outputs).map(key => `<button data-demo-value="${key}" aria-pressed="${key === target}">${key}</button>`).join("")}</div>
  </div>`
}

function almanacDemo(value: string) {
  const day = readDay(value)
  const lunar = lunarDate(day)
  const key = dateKey(day)
  const nav = (offset: number, label: string) => `<button data-demo-value="${dateKey(offsetDay(day, offset))}"
    ${(offset < 0 ? key === earliest : key === latest) ? "disabled" : ""} aria-label="${label}">${icon(offset < 0 ? "back" : "right",17)}</button>`
  return `<div class="demo almanac">
    <div class="demo-caption">${icon("calendar",16)} 公历与农历<span>浏览器历法</span></div>
    <div class="almanac-sheet" aria-live="polite">
      <small>${day.getFullYear()} 年 ${day.getMonth()+1} 月 · 星期${weekdays[day.getDay()]}</small>
      <strong>${day.getDate()}</strong>
      <b>${lunar ? lunar.year + " · " + lunar.month + lunar.day : dateLabel(day)}</b>
    </div>
    <div class="demo-date">${nav(-1,"前一天")}<button data-demo-value="">今天</button>${nav(1,"后一天")}</div>
    ${lunar ? "" : "<small>当前浏览器不支持农历</small>"}
  </div>`
}

function content(id: string, value: string) {
  if (id === "Ondra") return memoryDemo(value)
  if (id === "Serica") return languageDemo(value)
  if (id === "Xael") return almanacDemo(value)
  return ""
}
export function demo(id: string) {
  return `<div class="demo-host" data-demo="${id}">${content(id, "")}</div>`
}
export function interactDemo(button: HTMLElement) {
  const el = button.closest<HTMLElement>("[data-demo]")
  if (!el) return
  const focus = button === document.activeElement || el.closest("dialog[open]") !== null
  const value = button.dataset.demoValue || ""
  const old = Array.from(el.querySelectorAll("button")).indexOf(button as HTMLButtonElement)
  el.innerHTML = content(el.dataset.demo!, value)
  if (focus) {
    const options = Array.from(el.querySelectorAll("button"))
    const next = options[old]
    ;(next && !next.disabled ? next : el.querySelector<HTMLButtonElement>("button:enabled"))?.focus({ preventScroll: true })
  }
}
