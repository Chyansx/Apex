import type { App } from "../app.ts"
import { calendarGrid, earliest, latest, lunarDate, offsetDay, readDay } from "../calendar.ts"
import { icon } from "../icons.ts"
import { dateKey, qs, weekdays } from "../ui.ts"

export function lunarText(day: Date) {
  const lunar = lunarDate(day)
  return lunar ? lunar.year + " · " + lunar.month + lunar.day : ""
}
export function shiftMonth(d: Date, months: number) {
  const y = d.getFullYear()
  const m = d.getMonth() + months
  const last = new Date(y,m+1,0,12).getDate()
  return readDay(dateKey(new Date(y,m,Math.min(last,d.getDate()),12)),d)
}
export const calendarApp: App = ({ el, route }) => {
  let selected = new Date()
  let followsToday = true
  function draw() {
    const y = selected.getFullYear()
    const m = selected.getMonth()
    const today = dateKey(new Date())
    const key = dateKey(selected)
    const cells = calendarGrid(selected).map(d => {
      const date = dateKey(d)
      const lunar = lunarDate(d)
      const secondary = lunar ? lunar.day === "初一" ? lunar.month : lunar.day : ""
      const other = d.getMonth() !== m
      return `<button class="${other ? "outside" : ""}" data-select-day="${date}" tabindex="${date === key ? 0 : -1}"
        ${date < earliest || date > latest ? "disabled" : ""} aria-label="${date} 星期${weekdays[d.getDay()]} ${lunarText(d)}"
        ${date === today ? 'aria-current="date"' : ""} aria-pressed="${date === key}">
        ${d.getDate()}<small>${secondary}</small></button>`
    })
    el.innerHTML = `<div class="calendar-layout">
      <aside aria-live="polite">
        <div class="year-heading">${y} 年 ${m+1} 月</div>
        <strong>${selected.getDate()}</strong>
        <div><p>星期${weekdays[selected.getDay()]}</p>
        <small>${lunarText(selected) || "浏览器未提供农历"}</small></div>
      </aside>
      <section>
        <header><h3>${y} 年 ${m+1} 月</h3>
          <button data-month="-1" aria-label="上个月" ${key.slice(0,7) === earliest.slice(0,7) ? "disabled" : ""}>${icon("back",16)}</button>
          <button data-month="0">今天</button>
          <button data-month="1" aria-label="下个月" ${key.slice(0,7) === latest.slice(0,7) ? "disabled" : ""}>${icon("right",16)}</button>
        </header>
        <div class="calendar-grid" role="group" aria-label="方向键选择日期">
          ${[1,2,3,4,5,6,0].map(i => `<span>${weekdays[i]}</span>`).join("")}
          ${cells.join("")}
        </div>
      </section>
    </div>`
  }
  function choose(next: Date, button?: string) {
    selected = next
    followsToday = button === "0"
    draw()
    const target = el.querySelector<HTMLButtonElement>(`[data-month="${button}"]:enabled`) || qs('[aria-pressed="true"]',el)
    target.focus({preventScroll:button !== undefined})
    route(followsToday ? "" : dateKey(selected),true)
  }
  el.addEventListener("click", event => {
    const button = (event.target as Element).closest("button")
    if (!button) return
    const { month, selectDay } = button.dataset
    if (selectDay) choose(readDay(selectDay))
    if (month !== undefined) choose(month === "0" ? new Date() : shiftMonth(selected,+month),month)
  })
  el.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey || !(event.target as Element).closest("[data-select-day]")) return
    const step: Record<string,number> = { ArrowLeft:-1,ArrowRight:1,ArrowDown:7,ArrowUp:-7 }
    if (step[event.key]) choose(offsetDay(selected,step[event.key]!))
    else if (event.key === "PageUp" || event.key === "PageDown") choose(shiftMonth(selected,event.key === "PageUp" ? -1 : 1))
    else return
    event.preventDefault()
  })
  return {
    navigate(path) { followsToday = !path; selected = readDay(path); draw() },
    onDate() { if (followsToday) selected = new Date(); draw() }
  }
}
