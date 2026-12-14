import { type App } from "../app.ts"
import { featured, matches, projects, snapshot, stars, total, type Project } from "../content/projects.ts"
import { icon, projectIcon } from "../icons.ts"
import { avatar, esc, external, qs } from "../ui.ts"
import { repoUrl } from "./projects.ts"

const { profile, asOf, contributions } = snapshot
const year = asOf.slice(0, 4)
const firstDay = Date.parse(year + "-01-01")
const dateAt = (i: number) => new Date(firstDay + i * 86400000).toISOString().slice(0,10)
const activeDays = contributions.filter(n => n > 0).length
function languageColor(name: string) {
  const key = name.toLowerCase()
  return /^[a-z]+$/.test(key) ? `var(--language-${key}, var(--language-other))` : "var(--language-other)"
}
const languages = [...new Set(projects.map(p => p.language).filter((l): l is string => !!l))]
const counted = languages.map(name => ({ name, count: projects.filter(p => p.language === name).length })).sort((a,b) => b.count-a.count)
const tabs = [
  { name: "概览", key: "" },
  { name: "仓库", key: "repos" },
  { name: "动态", key: "activity" }
]
const daySummary = (i: number) => dateAt(i) + " · " + contributions[i] + " 次贡献"
function level(count: number) {
  return count >= 20 ? 4 : count >= 8 ? 3 : count >= 3 ? 2 : count > 0 ? 1 : 0
}
function identity() {
  return `<aside class="identity">
    <div class="gh-person">${avatar()}<div><h2>白玖玄</h2><p>${esc(profile.name)} · @${profile.login}</p></div></div>
    <p class="gh-bio">独立开发者，星玖工作室创始人。做能在自己设备上运行的软件。</p>
    <div class="gh-numbers"><span><b>${profile.followers}</b> 关注者</span><span><b>${profile.following}</b> 正在关注</span></div>
    <div class="gh-meta">
      <span>${icon("pin",15)} 中国成都</span><span>${icon("building",15)} ${esc(profile.company)}</span>
      <span>${icon("calendar",15)} 加入于 ${esc(profile.joined)}</span>
      <span>${icon("star",15)} 作品共获 ${stars} 次星标</span>
    </div>
    <div class="actions">${external("https://github.com/ntars","访问 GitHub "+icon("upRight",14),"btn primary")}
      <button class="btn" data-open="mail" aria-label="联系白玖玄" title="联系白玖玄">${icon("mail",17)}</button>
    </div>
    <small class="gh-asof">公开数据更新于 ${asOf}</small>
  </aside>`
}
function contributionChart() {
  const offset = new Date(firstDay).getUTCDay()
  const weeks = Math.ceil((contributions.length + offset) / 7)
  const chart = contributions.map((count,i) =>
    `<i data-day-index="${i}" data-level="${level(count)}" style="grid-column:${1 + Math.floor((i+offset)/7)};grid-row:${1 + (i+offset)%7}" title="${daySummary(i)}"></i>`).join("")
  const labels = Array.from({length:12}, (_,i) => {
    const days = (Date.UTC(+year,i,1)-firstDay) / 86400000
    const col = Math.floor((days+offset)/7)+1
    if (col > weeks) return ""
    const nearEnd = weeks-col < 3 && weeks > 4
    return `<span style="grid-column:${nearEnd ? Math.max(1,weeks-3)+"/-1;text-align:right" : col}">${i+1}月</span>`
  }).join("")
  return `<section class="contributions">
    <header><h3>${year} 年贡献</h3><span><b>${total}</b> 次 · ${activeDays} 天有贡献</span></header>
    <div class="timeline-scroll" tabindex="0" aria-label="全年贡献日历，可横向滚动">
      <div class="gh-heat" aria-hidden="true" style="--weeks:${weeks}"><div>${labels}</div><div class="cells">${chart}</div></div>
    </div>
    <div class="chart-legend">
      <span data-summary>${daySummary(contributions.length-1)}</span>
      <span class="levels" aria-hidden="true">少 ${[0,1,2,3,4].map(n => `<i data-level="${n}"></i>`).join("")} 多</span>
    </div>
    <label class="scrubber"><span class="sr-only">按日期查看贡献</span>
      <input type="range" min="0" max="${contributions.length-1}" value="${contributions.length-1}" aria-valuetext="${daySummary(contributions.length-1)}">
    </label>
  </section>`
}
function distribution() {
  return `<section class="distribution">
    <h3>主要语言<small>按有语言标记的仓库数</small></h3>
    <div class="proportions" aria-hidden="true">${counted.map(({name,count}) => `<span style="flex:${count};background:${languageColor(name)}"></span>`).join("")}</div>
    <div class="language-legend">${counted.map(({name,count}) =>
      `<button data-language="${esc(name)}">${languageDot(name)}${esc(name)} <b>${count}</b></button>`).join("")}</div>
  </section>`
}
const languageDot = (name: string) => `<i class="lang-dot" style="background:${languageColor(name)}"></i>`
function repoEntry(item: Project) {
  return `<article class="repo-entry">
    <button data-project="${item.name}" class="repo-inspect">
      <span class="repo-title">${projectIcon(item)}<b>${item.name}</b>${item.fork ? "<small>Fork</small>" : ""}${item.archived ? "<small>归档</small>" : ""}</span>
      <span>${item.subject}</span>
      <span class="repo-facts">
        ${item.language ? `<span>${languageDot(item.language)} ${esc(item.language)}</span>` : ""}
        <span>${icon("star",14)} ${item.stars}</span><span>${icon("git",14)} ${item.forks}</span>
        <span>${esc(item.license || "未标注许可")}</span>
      </span>
    </button>
    ${external(repoUrl(item),icon("upRight",16)+`<span class="sr-only">访问 ${item.name} 仓库</span>`,"repo-link")}
  </article>`
}
function activity() {
  const dates = [...new Set(projects.map(p => p.pushed.slice(0,10)))]
  return `<div class="gh-activity">
    <h3>最近推送</h3><p>按各公开仓库最后一次推送时间排列，时间采用 UTC。</p>
    ${dates.map(date => `<section><h4>${date}</h4>${projects.filter(p => p.pushed.startsWith(date)).map(p => `
      <button data-project="${p.name}"><time>${p.pushed.slice(11,16)}</time>${projectIcon(p)}
        <span>${p.name}<small>${p.subject}</small></span>${icon("right",15)}</button>`).join("")}</section>`).join("")}
  </div>`
}

export const githubApp: App = ({ el, route }) => {
  let search = ""
  let language = ""
  let tab = ""
  function showRepos() {
    const matchesRepo = projects.filter(item => matches(item, search) && (!language || item.language === language))
    qs(".repo-grid",el).innerHTML = matchesRepo.length ? matchesRepo.map(repoEntry).join("")
      : `<div class="empty"><h3>没有匹配的仓库</h3><button class="btn" data-reset-repos>清除筛选</button></div>`
    qs(".repo-total",el).textContent = matchesRepo.length + " 个公开仓库"
  }
  function navigate(next: string) {
    tab = tabs.find(v => next === v.key)?.key || ""
    el.innerHTML = `<div class="github-layout">${identity()}
      <div class="gh-content">
        <nav class="gh-tabs" aria-label="GitHub 主页栏目">${tabs.map(t =>
          `<button data-github-tab="${t.key}" aria-pressed="${t.key===tab}">${t.name}${t.key==="repos" ? " <small>"+projects.length+"</small>" : ""}</button>`).join("")}</nav>
        <div class="gh-page"></div>
      </div></div>`
    const area = qs(".gh-page",el)
    el.scrollTop = 0
    if (tab === "activity") area.innerHTML = activity()
    else if (tab === "repos") {
      area.innerHTML = `<div class="repo-search">
        <label class="search-field">${icon("search",17)}<input type="search" placeholder="查找仓库" aria-label="查找仓库" maxlength="80" value="${esc(search)}"></label>
        <select aria-label="主要语言"><option value="">全部语言</option>${languages.map(n => `<option value="${esc(n)}" ${n === language ? "selected" : ""}>${esc(n)}</option>`).join("")}</select></div>
        <p class="repo-total" aria-live="polite"></p><div class="repo-grid"></div>`
      qs<HTMLInputElement>("input",area).oninput = e => {
        search = (e.target as HTMLInputElement).value
        showRepos()
      }
      qs<HTMLSelectElement>("select",area).onchange = e => {
        language = (e.target as HTMLSelectElement).value
        showRepos()
      }
      showRepos()
    } else {
      area.innerHTML = `${contributionChart()}${distribution()}
        <section><h3>重点仓库</h3><div class="repo-grid">${featured.map(repoEntry).join("")}</div></section>`
      const timeline = qs(".timeline-scroll",area)
      timeline.scrollLeft = timeline.scrollWidth
      const slider = qs<HTMLInputElement>(".scrubber input",area)
      function selectDay(i: number, scroll: boolean) {
        const label = daySummary(i)
        qs("[data-summary]",area).textContent = label
        slider.value = String(i)
        slider.setAttribute("aria-valuetext", label)
        const cell = qs(`[data-day-index="${i}"]`,area)
        area.querySelector(".picked")?.classList.remove("picked")
        cell.classList.add("picked")
        if (scroll) timeline.scrollLeft = cell.offsetLeft - timeline.clientWidth/2
      }
      slider.oninput = () => selectDay(Number(slider.value),true)
      timeline.onpointerover = e => {
        const idx = (e.target as HTMLElement).dataset.dayIndex
        if (idx) selectDay(Number(idx),false)
      }
    }
  }
  el.addEventListener("click",event => {
    const button = (event.target as Element).closest("button")
    if (!button) return
    const dataset = button.dataset
    const fromTab = dataset.githubTab !== undefined
    if (dataset.language || button.hasAttribute("data-reset-repos")) {
      language = dataset.language || ""
      search = ""
    } else if (!fromTab) return
    navigate(dataset.githubTab || (fromTab ? "" : "repos"))
    route(tab)
    if (fromTab) qs(`[data-github-tab="${tab}"]`,el).focus({preventScroll:true})
    else qs("input",el).focus({preventScroll:true})
  })
  return {navigate}
}
