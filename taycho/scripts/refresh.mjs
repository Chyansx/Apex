import { readFile, rename, writeFile } from "node:fs/promises"
import { snapshot } from "./github.mjs"

// Optional, manual refresh. Nothing in the browser calls GitHub.
async function request(path, optional = false) {
  const publicPage = path.startsWith("https://github.com/")
  const res = await fetch(publicPage ? path : "https://api.github.com" + path, {
    headers: { "User-Agent": "Taycho-OS-Portfolio", "Accept-Language": "en-US" },
    signal: AbortSignal.timeout(30_000)
  })
  if (res.status === 404 && optional) return null
  if (!res.ok) throw new Error(path + " 返回 HTTP " + res.status)
  return publicPage ? res.text() : res.json()
}

async function run() {
  const asOf = new Date().toISOString().slice(0, 10)
  const user = await request("/users/ntars")
  const repositories = []
  for (let page = 1; page <= Math.ceil(user.public_repos / 100); page++) {
    repositories.push(...await request(`/users/ntars/repos?type=owner&per_page=100&page=${page}`))
  }
  const releases = {}
  for (const name of ["Ondra", "Serica", "Xael", "lmstudio-zh-cn"]) {
    releases[name] = await request(`/repos/ntars/${name}/releases/latest`, true)
  }
  const graph = await request("https://github.com/users/ntars/contributions?to=" + asOf)
  const data = snapshot({ user, repositories, releases, graph, asOf })
  const path = new URL("../src/content/github.json", import.meta.url)
  const old = JSON.parse(await readFile(path, "utf8"))
  const names = d => d.repos.map(item => item.name).sort().join(", ")
  if (names(old) !== names(data)) {
    throw new Error("仓库清单发生变化，请先审核项目介绍并同步更新清单。" +
      "\n上次：" + names(old) + "\n当前：" + names(data))
  }
  const temp = new URL("./github.json.tmp", path)
  await writeFile(temp, JSON.stringify(data, null, 2) + "\n")
  await rename(temp, path)
  console.log(asOf, data.repos.length, "个公开仓库，已更新。请核实项目简介后运行 pnpm build。")
}

run().catch(error => {
  console.error("同步未完成，原数据已保留。", error.message)
  process.exitCode = 1
})
