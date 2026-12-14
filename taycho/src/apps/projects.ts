import { type App } from "../app.ts"
import { catalog, featuredNames, matches, projectLabel, projectNamed, type Project } from "../content/projects.ts"
import { icon, projectIcon, type Glyph } from "../icons.ts"
import { prefs, savePrefs } from "../preferences.ts"
import { avatar, esc, external, qs } from "../ui.ts"
import { demo } from "./demos.ts"

export const repoUrl = (item: Project) => "https://github.com/ntars/" + item.name

function pin(item: Project) {
  const selected = prefs.favorites.includes(item.name)
  const title = (selected ? "取消收藏 " : "收藏 ") + projectLabel(item)
  return `<button class="pin" data-favorite="${item.name}" title="${title}" aria-label="${title}" aria-pressed="${selected}">${icon("bookmark",17,selected)}</button>`
}
const groups: [string, Glyph][] = [["全部作品","grid"],["我的收藏","bookmark"],["应用","desktop"],["开发工具","code"],["研究","spark"],["网站","globe"]]

function catalogArticle(item: Project) {
  const special = featuredNames.includes(item.name)
  return `<article class="catalog-item ${special ? "highlight-project" : ""}" data-name="${item.name}">
    <button class="inspect" data-project="${item.name}" aria-label="打开${projectLabel(item)}">
      ${projectIcon(item)}
      <span class="project-label">${item.title}${item.name !== item.title ? `<small>${item.name}</small>` : ""}</span>
      <span class="project-subject">${item.subject}</span>
      <span class="project-brief">${item.intro}</span>
      <span class="project-meta">${item.tags[0]}<span>${item.group}</span></span>
    </button>${pin(item)}
  </article>`
}

function details(item: Project) {
  const isFeature = featuredNames.includes(item.name)
  const repo = repoUrl(item)
  const release = item.version
  const facts: [string, string | number][] = [
    ["主要语言", item.language || "未标注"],["开源许可", item.license || "未标注"],
    ["仓库创建", item.created],["最近推送", item.pushed.slice(0,10)],
    ["Star",item.stars],["Fork",item.forks]
  ]
  return `<div class="detail-view">
    <header class="detail-bar">
      <button data-return>${icon("back",16)} 项目集</button>
      ${isFeature ? `<button data-tour="${item.name}">${icon("book",16)} 作品漫游</button>` : ""}
      ${catalog.includes(item) ? pin(item) : ""}
      <button data-copy="${repo}" aria-label="复制仓库地址" title="复制仓库地址">${icon("copy",17)}</button>
    </header>
    <div class="detail-scroll">
      <section class="detail-intro" data-name="${item.name}">
        <div class="detail-heading">${projectIcon(item)}<div>
          <h2>${item.title}${item.name !== item.title ? `<span>${item.name}</span>` : ""}</h2>
          <span>${item.subject}${item.fork ? " · Fork" : ""}${item.archived ? " · 已归档" : ""}</span>
        </div></div>
        <p>${item.intro}</p>
        <div class="actions">
          ${external(repo,icon("git",16)+" GitHub 仓库 "+icon("upRight",14), "btn primary")}
          ${item.site ? external(item.site, "项目官网 "+icon("upRight",14), "btn") : ""}
          ${item.name === "ntars" ? '<button class="btn" data-open="github">站内个人主页</button>' : ""}
          ${release ? external(repo + "/releases/tag/" + encodeURIComponent(release.tag), "发布版 "+esc(release.tag)+" "+icon("upRight",13), "btn") : ""}
        </div>
      </section>
      <div class="detail-columns">
        <section class="detail-article">
          <h3>关于项目</h3>
          <p>${item.note}</p>
          <div class="tag-list">${item.tags.map(label => `<span>${label}</span>`).join("")}</div>
          <h3>仓库资料</h3>
          <dl>${facts.map(([title,value]) => `<div><dt>${title}</dt><dd>${esc(value)}</dd></div>`).join("")}</dl>
        </section>
        ${isFeature ? demo(item.name) : `<aside class="related"><h3>继续浏览</h3>${[...catalog.filter(p => p !== item && p.group === item.group), ...catalog.filter(p => p !== item && p.group !== item.group)].slice(0,3).map(p => `<button data-project="${p.name}">${projectIcon(p)}<span>${p.title}<small>${p.subject}</small></span>${icon("right",15)}</button>`).join("")}</aside>`}
      </div>
    </div>
  </div>`
}

export const projectApp: App = ({ el, route }) => {
  let active: Project | undefined
  let selected = groups[0]![0]
  let query = ""
  let scroll = 0

  function entries(group: string) {
    if (group === "我的收藏") return catalog.filter(p => prefs.favorites.includes(p.name))
    return group === "全部作品" ? catalog : catalog.filter(p => p.group === group)
  }
  function displayList() {
    const filtered = entries(selected).filter(p => matches(p, query))
    const list = qs(".catalog-list",el)
    list.dataset.layout = prefs.view
    qs(".result-count",el).textContent = filtered.length + " 项"
    list.innerHTML = filtered.length ? filtered.map(catalogArticle).join("") : `<div class="empty">
      ${icon(query ? "search" : "bookmark",32)}
      <h3>${query ? "没有匹配的项目" : "还没有收藏"}</h3>
      <p>${query ? "试试更短的名字，或换一个分类。" : "点击作品上的书签，就能在这里找到它。"}</p>
      <button class="btn" data-clear>${query ? "清空搜索" : "浏览全部作品"}</button></div>`
    for (const button of el.querySelectorAll<HTMLElement>("[data-group]")) {
      button.setAttribute("aria-pressed",String(button.dataset.group === selected))
      qs("small",button).textContent = String(entries(button.dataset.group!).length)
    }
    for (const button of el.querySelectorAll<HTMLElement>("[data-layout-button]")) {
      button.setAttribute("aria-pressed",String(button.dataset.layoutButton === prefs.view))
    }
    qs(".gallery-title",el).textContent = selected
  }
  function displayGallery() {
    el.innerHTML = `<div class="gallery">
      <aside class="catalog-sidebar">
        <button class="author" data-open="about">${avatar()}<span>白玖玄<small>星玖工作室</small></span></button>
        <nav aria-label="项目分类">${groups.map(([title,glyph]) => `<button data-group="${title}">${icon(glyph,17)}${title}<small></small></button>`).join("")}</nav>
        <button class="gallery-tour" data-tour>${icon("book",17)} 作品漫游 ${icon("next",16)}</button>
      </aside>
      <section class="catalog-main">
        <div class="catalog-top">
          <h2 class="gallery-title"></h2><span class="result-count" aria-live="polite"></span>
          <label class="search-field">${icon("search",17)}<input type="search" aria-label="搜索项目" placeholder="搜索项目" value="${esc(query)}" maxlength="80" autocomplete="off"></label>
          <div class="segmented">
            <button data-layout-button="grid" aria-label="网格视图" title="网格视图">${icon("grid",17)}</button>
            <button data-layout-button="list" aria-label="列表视图" title="列表视图">${icon("list",18)}</button>
          </div>
        </div>
        <div class="catalog-list"></div>
      </section>
    </div>`
    qs<HTMLInputElement>("input",el).addEventListener("input", e => {
      query = (e.target as HTMLInputElement).value
      displayList()
      qs(".catalog-list",el).scrollTop = 0
    })
    displayList()
    qs(".catalog-list",el).scrollTop = scroll
  }
  function navigate(path: string) {
    const item = projectNamed(path)
    if (!active) scroll = el.querySelector<HTMLElement>(".catalog-list")?.scrollTop || 0
    const before = active
    active = item
    if (item) {
      el.innerHTML = details(item)
      qs("[data-return]",el).focus({preventScroll:true})
    } else {
      if (path === "all") { query = ""; selected = "全部作品"; scroll = 0 }
      displayGallery()
      if (before) {
        const previous = el.querySelector<HTMLElement>(`[data-project="${before.name}"]`)
        if (previous) {
          previous.focus({preventScroll:true})
          previous.scrollIntoView({block:"nearest"})
        }
      }
    }
  }

  el.addEventListener("click", e => {
    const button = (e.target as Element).closest("button")
    if (!button) return
    const { group, layoutButton } = button.dataset
    if (button.hasAttribute("data-return")) {
      navigate("")
      route("",true)
    } else if (group) {
      selected = group
      displayList()
      qs(".catalog-list",el).scrollTop = 0
    } else if (button.hasAttribute("data-clear")) {
      if (!query) selected = "全部作品"
      query = ""
      const input = qs<HTMLInputElement>("input",el)
      input.value = ""
      displayList()
      input.focus()
    } else if (layoutButton === "grid" || layoutButton === "list") savePrefs({view:layoutButton})
  })
  return {
    navigate,
    onPrefs(change) {
      if (!change.favorites && !change.view) return
      const focused = el.querySelector<HTMLElement>("[data-favorite]:focus")
      const restore = focused?.dataset.favorite
      if (!active) displayList()
      else if (catalog.includes(active)) qs(".pin",el).outerHTML = pin(active)
      if (restore) (el.querySelector<HTMLElement>(`[data-favorite="${restore}"]`) || el.querySelector<HTMLElement>("[data-clear]") || el.querySelector<HTMLElement>(".pin"))?.focus({ preventScroll: true })
    }
  }
}
