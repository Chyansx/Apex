import type { App } from "../app.ts"
import { featured, snapshot } from "../content/projects.ts"
import { icon, wordmark, projectIcon, type Glyph } from "../icons.ts"
import { avatar, external } from "../ui.ts"

const email = "ntarsx@163.com"
const contacts: [string, string][] = [
  ["电子邮箱", email], ["备用邮箱", "ntars@qq.com"], ["QQ", "3933361415"], ["微信", "Ntarsv"]
]
const channels: [string, string, Glyph][] = [
  ["工作室", "https://www.ntars.cn/", "globe"],
  ["哔哩哔哩", "https://space.bilibili.com/499925438", "play"],
  ["爱发电", "https://ifdian.net/a/ntars/", "heart"]
]

export const aboutApp: App = ({ el }) => {
  el.innerHTML = `<article class="letter">
    <div class="letter-heading">${avatar()}<div><h2>白玖玄 <i>ntars</i></h2>
      <p>独立开发者 · 星玖工作室创始人</p></div></div>
    <div class="letter-text">
      <p>你好，我是白玖玄，住在成都。</p>
      <p>我喜欢把软件做成能留在自己电脑上的工具。聊天记录存在本机，想看一个日期的来历，也能自己算一遍。</p>
      <p>最近，我在做这三件事。</p>
    </div>
    <div class="letter-projects">${featured.map(p => `<button data-project="${p.name}">
      ${projectIcon(p)}<span>${p.title}<small>${p.subject}</small></span>${icon("right",15)}
    </button>`).join("")}</div>
    <footer><span>无限进步，无限可能。</span>
      <div class="actions"><button class="btn" data-open="github">${icon("git",16)} GitHub</button>
      <button class="btn primary" data-open="mail">${icon("mail",16)} 联系我</button></div>
    </footer>
  </article>`
  return {}
}

export const mailApp: App = ({ el }) => {
  el.innerHTML = `<section class="address">
    <div class="letter-heading">${avatar()}<div><h2>白玖玄</h2><p>星玖工作室 · 成都</p></div>
    <a class="btn primary" href="mailto:${email}">${icon("mail",16)} 写邮件</a></div>
    <h3>联系方式</h3>
    <dl class="contact-lines">${contacts.map(([name,value]) => `<div>
      <dt>${name}</dt><dd>${value.includes("@") ? `<a href="mailto:${value}">${value}</a>` : value}</dd>
      <dd><button data-copy="${value}" aria-label="复制${name}" title="复制${name}">${icon("copy",17)}</button></dd>
    </div>`).join("")}</dl>
    <h3>在这些地方找到我</h3>
    <div class="channels">
      <button class="btn" data-open="github">${icon("git",17)} GitHub</button>
      ${channels.map(([label,url,glyph]) => external(url,icon(glyph,16)+label+icon("upRight",13),"btn")).join("")}
    </div>
  </section>`
  return {}
}

export const systemApp: App = ({ el }) => {
  el.innerHTML = `<section class="about-system">
    <h2>${wordmark()}</h2>
    <p>白玖玄的个人桌面 · 网页版 1.1</p>
    <div class="actions"><button class="btn" data-open="about">关于作者</button>
      <button class="btn" data-open="settings">系统设置</button></div>
    <dl>
      <div><dt>作品资料</dt><dd>${external("https://github.com/ntars","GitHub · ntars "+icon("upRight",13))}<small>更新于 ${snapshot.asOf}</small></dd></div>
      <div><dt>杰克逊湖地形</dt><dd>${external("https://www.mapzen.com/blog/elevation/","© Mapzen contributors "+icon("upRight",13))}<small>地形数据由美国地质调查局提供</small></dd></div>
      <div><dt>字体</dt><dd>Newsreader · Figtree<small>Noto Serif SC · Noto Sans SC · SIL OFL 1.1</small></dd></div>
    </dl>
    <small class="credit" lang="en">United States 3DEP (formerly NED) and global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey.</small>
  </section>`
  return {}
}
