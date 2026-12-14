import test from "node:test"
import assert from "node:assert/strict"
import { calendarGrid, earliest, latest, lunarDate, offsetDay, readDay } from "../src/calendar.ts"
import { dateKey } from "../src/ui.ts"
import { shiftMonth } from "../src/apps/date.ts"

test("month navigation handles leap years, a six-week grid and range boundaries", () => {
  const leap = shiftMonth(readDay("2024-01-31"),1)
  assert.equal(dateKey(leap),"2024-02-29")
  assert.equal(dateKey(shiftMonth(leap,12)),"2025-02-28")
  const grid = calendarGrid(readDay("2024-12-31"))
  assert.equal(dateKey(grid[0]),"2024-11-25")
  assert.equal(dateKey(grid.at(-1)),"2025-01-05")
  for (let i=1;i<grid.length;i++) assert.equal(dateKey(grid[i]),dateKey(offsetDay(grid[i-1],1)))
  assert.equal(dateKey(offsetDay(readDay(earliest),-1)),earliest)
  assert.equal(dateKey(shiftMonth(readDay(latest),1)),latest)
  assert.equal(readDay("2026-02-30",leap),leap)
})

test("Chinese calendar names change on Lunar New Year when the runtime provides the calendar", t => {
  const start = lunarDate(readDay("2026-02-17"))
  if (!start) return t.skip("ICU does not provide the Chinese calendar")
  assert.equal(start.day,"初一")
  assert.equal(start.month,"正月")
  assert.equal(lunarDate(readDay("2026-02-16")).day,"廿九")
  assert.equal(lunarDate(readDay("2026-09-25")).day,"十五")
})
