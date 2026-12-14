import type { App } from "../app.ts"
import { catalog, projectNamed } from "../content/projects.ts"
import { appNames, isApp } from "../shell.ts"
import { dateLabel, qs, timeLabel } from "../ui.ts"

const greeting = "Taycho OS   /   个人桌面\n使用 help 查看命令，或输入 open Ondra 打开空谷。"
const commands = [
  "whoami       个人简介",
  "ls           浏览作品",
  "apps         列出应用",
  "open <名称>   打开应用或作品",
  "date         本机时间",
  "clear        清空当前记录",
  "exit         关闭终端"
].join("\n")

export const terminalApp: App = ({ el, open, close }) => {
  el.innerHTML = `<div class="console">
    <div class="console-scroll">
      <div class="console-lines" role="log" aria-label="终端记录"></div>
      <label><span>ntars ~ $</span><input autofocus autocomplete="off" autocapitalize="off" maxlength="128"
        aria-label="输入站内命令" spellcheck="false" enterkeyhint="go"></label>
    </div>
    <footer><span>仅支持站内命令</span>
      ${["help","ls","whoami","clear"].map(cmd => `<button data-command="${cmd}">${cmd}</button>`).join("")}
    </footer>
  </div>`
  const lines = qs(".console-lines",el)
  const area = qs(".console-scroll",el)
  const input = qs<HTMLInputElement>("input",el)
  const history: string[] = []
  let pos = 0
  let draft = ""
  function print(text: string, command = false) {
    const line = document.createElement("div")
    line.textContent = text
    line.classList.toggle("typed",command)
    lines.append(line)
    if (lines.children.length > 200) lines.firstElementChild?.remove()
    area.scrollTop = area.scrollHeight
  }
  print(greeting)
  function run(raw: string) {
    const text = raw.trim()
    input.value = ""
    if (!text) return
    if (text !== history.at(-1)) history.push(text)
    if (history.length > 100) history.shift()
    pos = history.length
    draft = ""
    print("ntars ~ $ " + text,true)
    const [cmd, ...parts] = text.toLowerCase().split(/\s+/)
    const name = parts.join(" ")
    switch (cmd) {
      case "clear": lines.replaceChildren(); break
      case "help": print(commands); break
      case "date": {
        const d = new Date()
        print(d.getFullYear()+"年"+dateLabel(d)+"  "+timeLabel(d))
        break
      }
      case "whoami": print("白玖玄 @ntars · 成都\n独立开发者，星玖工作室创始人"); break
      case "ls": print(catalog.map(p => p.name.padEnd(17)+" "+p.subject).join("\n")); break
      case "apps": print(Object.entries(appNames).map(([id, label]) => id.padEnd(14)+" "+label).join("\n")); break
      case "exit": close(); break
      case "open": {
        const item = projectNamed(name) || catalog.find(p => p.title.toLowerCase() === name)
        const app = isApp(name) ? name : Object.keys(appNames).find(id => isApp(id) && appNames[id].toLowerCase() === name)
        if (app && isApp(app)) open(app)
        else if (item) open("projects",item.name)
        else print("找不到这个名称。用 ls 或 apps 查看可打开的项目和应用。")
        break
      }
      default: print("不支持这条命令。输入 help 查看命令。")
    }
  }
  input.onkeydown = event => {
    if (event.isComposing || event.metaKey || event.ctrlKey || event.altKey) return
    if (event.key === "Enter") run(input.value)
    else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      if (pos === history.length) draft = input.value
      pos = Math.min(history.length, Math.max(0,pos+(event.key === "ArrowUp" ? -1 : 1)))
      input.value = history[pos] ?? draft
      input.setSelectionRange(input.value.length,input.value.length)
    } else return
    event.preventDefault()
  }
  el.addEventListener("click",event => {
    const cmd = (event.target as Element).closest("button")?.dataset.command
    if (!cmd && window.getSelection()?.toString()) return
    input.focus()
    if (cmd) run(cmd)
  })
  return { navigate() { input.focus() } }
}
