import { dateKey } from "./ui.ts"

export const earliest = "1901-01-01"
export const latest = "2099-12-31"
export function readDay(value: string, fallback = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value < earliest || value > latest) return fallback
  const result = new Date(value + "T12:00:00")
  return dateKey(result) === value ? result : fallback
}
export function offsetDay(day: Date, offset: number) {
  const copy = new Date(day)
  copy.setDate(day.getDate() + offset)
  return readDay(dateKey(copy), day)
}

let lunar: Intl.DateTimeFormat | undefined
try {
  const formatter = new Intl.DateTimeFormat("zh-CN-u-ca-chinese", { year: "numeric", month: "long", day: "numeric" })
  if (formatter.resolvedOptions().calendar === "chinese") lunar = formatter
} catch { /* Some minimal ICU distributions don't ship a Chinese calendar. */ }
export function lunarDate(date: Date) {
  const numbers = "一二三四五六七八九十"
  const parts = lunar?.formatToParts(date)
  if (!parts) return null
  const get = (name: string) => parts.find(p => p.type === name)?.value
  const month = get("month")
  const day = Number(get("day"))
  const year = get("yearName") || get("relatedYear")
  if (!day || !month || !year || day > 30) return null
  const number = day === 20 ? "二十" : day === 30 ? "三十"
    : (day <= 10 ? "初" : day <= 19 ? "十" : "廿") + numbers[(day - 1) % 10]
  return { year: year + "年", month, day: number }
}

export function calendarGrid(day: Date) {
  const first = new Date(day.getFullYear(), day.getMonth(), 1, 12)
  const offset = (first.getDay() + 6) % 7
  return Array.from({ length: 42 }, (_, i) => new Date(first.getFullYear(), first.getMonth(), 1 + i - offset, 12))
}
