import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { calendar, snapshot } from "../scripts/github.mjs"

const load = name => JSON.parse(readFileSync(new URL(name, import.meta.url)))
const data = load("../src/content/github.json")

test("capture aligns consecutive UTC dates and rejects missing or inconsistent contribution data", () => {
  const fixture = "1,003 contributions in 2026" +
    ["No", "1", "1,002"].map((n, i) =>
      `<td data-date="2026-01-0${i + 1}" class="day"></td>\n<tool-tip>${n} contribution${i === 1 ? "" : "s"} on January.</tool-tip>`
    ).reverse().join("")
  assert.deepEqual(calendar(fixture, "2026-01-03"), [0, 1, 1002])
  assert.throws(() => calendar(fixture.replace("01-02", "01-03"), "2026-01-03"))
  assert.throws(() => calendar(fixture.replace("1,003", "12"), "2026-01-03"))
})

test("all featured stories are original public repos, not forks, and the calendar reaches the snapshot date", () => {
  assert.equal(new Set(data.repos.map(repo => repo.name)).size, data.repos.length)
  for (const name of ["Ondra", "Serica", "Xael"]) {
    assert.equal(data.repos.find(r => r.name === name)?.fork, false)
  }
  const start = Date.parse(data.asOf.slice(0, 4) + "-01-01")
  assert.equal(data.contributions.length, (Date.parse(data.asOf) - start) / 86400000 + 1)
  assert.ok(data.contributions.every(n => Number.isSafeInteger(n) && n >= 0))
})

test("refuse partial results or a private repo before writing any data", () => {
  const user = { login: "ntars", public_repos: 1, followers: 2, following: 3, created_at: "2026-01-01" }
  assert.throws(() => snapshot({ user, repositories: [] }), /仓库数/)
  assert.throws(() => snapshot({ user, repositories: [{ private: true }] }), /公开展示/)
})
