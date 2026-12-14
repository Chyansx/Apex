// Integration suite. Run explicitly after building the site and installing Playwright browsers.
// Optional arguments select a browser and subset, e.g. node tests/browser.mjs firefox mobile.
import { strict as assert } from "node:assert"
import { readFile } from "node:fs/promises"
import { pathToFileURL } from "node:url"
import { resolve } from "node:path"
import { chromium, firefox, webkit } from "playwright"
import { serve } from "../scripts/preview.mjs"

const engines = {chromium, firefox, webkit}
const [engineName = "all", scenario = "all"] = process.argv.slice(2)
const folder = new URL("../dist/",import.meta.url)
const standalone = process.env.TAYCHO_HTML
  ? pathToFileURL(resolve(process.env.TAYCHO_HTML)).href
  : new URL("index.html",folder).href
const data = JSON.parse(await readFile(new URL("../src/content/github.json",import.meta.url)))
const pageCount = data.repos.filter(r=>!r.fork && r.name !== "ntars").length
const asURL = value => new URL(value).hash
const tasks = { desktop, mobile, resilience, layout, returns, projectIcons, materials, windowMotion }
assert.ok(engineName === "all" || Object.hasOwn(engines,engineName),"Unknown browser")
assert.ok(scenario === "all" || Object.hasOwn(tasks,scenario),"Unknown scenario")
const server = await serve()
const served = "http://127.0.0.1:"+server.address().port+"/"

async function openPage(browser, opts = {}, url = served, script) {
  const page = await browser.newPage({
    viewport:{width:1440,height:900}, locale:"zh-CN", colorScheme:"light",
    timezoneId:"Asia/Shanghai", ...opts
  })
  page.setDefaultTimeout(8000)
  const faults = [], requests = [], notices = new Set()
  page.on("pageerror",error=>faults.push(error.message))
  page.on("console",message=>{
    const text = message.text().slice(0,210)
    // Firefox may probe /favicon.ico on HTTP pages that deliberately declare no icon.
    // CSP must reject that browser default before a request or any image is produced.
    const blockedDefault = browser.browserType().name()==="firefox" &&
      text.includes("Content-Security-Policy") && text.includes("(img-src) at "+served+"favicon.ico")
    if (blockedDefault) notices.add("Firefox blocked its built-in favicon probe under img-src 'none'")
    else if (message.type()==="error") faults.push(text)
    else if (message.type()==="warning") notices.add(text.replace(/0x[a-f0-9]+/gi,"<id>"))
  })
  page.on("request",request=>{
    if (!request.url().startsWith("data:")) requests.push(request.url())
  })
  if (script) await page.addInitScript(script)
  await page.goto(url)
  await page.locator(".profile-widget").waitFor()
  await page.evaluate(()=>document.fonts.ready)
  return {
    page,
    find: selector=>page.locator(selector),
    click: selector=>page.locator(selector).click(),
    press: key=>page.keyboard.press(key),
    async route(expected) {
      await page.waitForFunction(hash=>location.hash===hash,expected)
      assert.equal(asURL(page.url()),expected)
    },
    async finish() {
      const engine = await page.locator(".wallpaper").getAttribute("data-engine")
      assert.equal(await page.evaluate(()=>document.images.length),0)
      assert.deepEqual(requests.filter(value=>![served,standalone].includes(value.split("#")[0])),[])
      assert.deepEqual(faults,[])
      await page.close()
      return {engine,warnings:[...notices]}
    }
  }
}

async function desktop(browser) {
  const {page,click,find,press,route,finish} = await openPage(browser)
  await find(".wallpaper[data-rendered=dawn]").waitFor()
  assert.equal(await find(".avatar").first().textContent(),"玖")
  await click(".profile-widget")
  await route("#/github")
  assert.equal(await find(".cells i").count(),data.contributions.length)
  await find(".scrubber input").focus()
  await press("Home")
  assert.match(await find("[data-summary]").innerText(),/01-01/)
  await click('[data-language="Rust"]')
  await route("#/github/repos")
  assert.equal(await find(".repo-entry").count(),data.repos.filter(r=>r.language==="Rust").length)
  await find(".repo-search input").fill("__unknown__")
  await click("[data-reset-repos]")
  assert.equal(await find(".repo-entry").count(),data.repos.length)
  await click('[data-github-tab="activity"]')
  await route("#/github/activity")
  assert.equal(await find(".gh-activity button").count(),data.repos.length)
  await page.goBack()
  await route("#/github/repos")
  await page.goForward()
  await route("#/github/activity")
  await press("Escape")
  await click("[data-dock=projects]")
  await route("#/projects")
  assert.equal(await find(".inspect").count(),pageCount)
  await click('[data-layout-button="list"]')
  await find(".catalog-top input").fill("中文 行简")
  assert.equal(await find(".inspect").count(),1)
  await click('[data-favorite="Serica"]')
  await click(".inspect")
  await route("#/projects/Serica")
  await click('[data-demo-value="Go"]')
  assert.match(await find(".language code").innerText(),/func sum/)
  await click(".detail-bar [data-tour]")
  await route("#/tour/Serica")
  await press("ArrowRight")
  await route("#/tour/Xael")
  const day = await find(".tour .almanac-sheet").innerText()
  await click(".tour .demo-date button:last-child")
  assert.notEqual(await find(".tour .almanac-sheet").innerText(),day)
  await press("ArrowRight")
  await route("#/tour/Ondra")
  await click('.tour [data-demo-value="0"]')
  assert.match(await find(".tour .memory").innerText(),/咖啡店/)
  await press("Escape")
  await route("#/projects/Serica")
  await click("[data-return]")
  assert.equal(await find(".catalog-top input").inputValue(),"中文 行简")
  await click('[data-group="我的收藏"]')
  assert.equal(await find(".inspect").count(),1)
  await press("Escape")
  await press("Control+k")
  await find(".global-search input").fill("空谷")
  await press("Enter")
  await route("#/projects/Ondra")
  await page.reload()
  await find(".detail-heading").waitFor()
  assert.match(await find(".detail-heading").innerText(),/空谷/)
  await click("[data-return]")
  await click('[data-group="我的收藏"]')
  assert.equal(await find("[data-favorite=Serica]").getAttribute("aria-pressed"),"true")
  await click(".win-projects [data-op=min]")
  await click("[data-dock=projects]")
  await click(".win-projects [data-op=max]")
  assert.equal(await find(".win-projects").getAttribute("data-placement"),"max")
  await click(".win-projects [data-op=max]")
  async function drag(selector, destination) {
    const rect = await find(selector).boundingBox()
    assert.ok(rect)
    const x = rect.x+rect.width/2,y = rect.y+rect.height/2
    await page.mouse.move(x,y)
    await page.mouse.down()
    await page.mouse.move(...destination(x,y),{steps:6})
    await page.mouse.up()
  }
  await page.waitForFunction(()=>document.querySelector(".win-projects").getAnimations().length === 0)
  const former = await find(".win-projects").boundingBox()
  await drag(".win-projects [data-edge=e]",(x,y)=>[x-116,y])
  const resized = await find(".win-projects").boundingBox()
  assert.ok(resized.width<former.width-100)
  await drag(".win-projects .titlebar",(_,y)=>[4,y])
  assert.equal(await find(".win-projects").getAttribute("data-placement"),"left")
  await click("[data-dock=github]")
  await click(".win-github .arrange")
  await click('[data-action="right"]')
  assert.equal(await find(".win-github").getAttribute("data-placement"),"right")
  await click(".menubar [data-panel=windows]")
  await click('[data-action="desktop"]')
  assert.equal(await find(".window:not([inert]):visible").count(),0)
  await page.waitForFunction(()=>!document.querySelector(".window[data-departing]"))
  assert.equal(await find(".window:visible").count(),0)
  await click("[data-dock=terminal]")
  await find(".console input").fill("open 空谷")
  await press("Enter")
  await route("#/projects/Ondra")
  await click(".win-projects [data-op=close]")
  await find(".console input").focus()
  await press("ArrowUp")
  assert.equal(await find(".console input").inputValue(),"open 空谷")
  await find(".console input").fill("<input id='unsafe'>")
  await press("Enter")
  assert.equal(await find("#unsafe").count(),0)
  await press("Escape")
  await page.locator("#desktop").click({button:"right",position:{x:700,y:444}})
  await click(".panel-context [data-action=scenery]")
  await press("ArrowLeft")
  await find(".wallpaper[data-rendered=night]").waitFor()
  await press("Escape")
  await click("[data-panel=control]")
  await click(".panel-control [data-appearance=dark]")
  await click(".panel-control [data-open=settings]")
  await click("[data-toggle=reduce]")
  await click("[data-toggle=widgets]")
  assert.equal(await find("html").getAttribute("data-theme"),"dark")
  assert.equal(await find("html").getAttribute("data-motion"),"reduce")
  assert.ok(await find(".widgets").isHidden())
  await click("[data-reset-settings]")
  assert.ok(await find(".widgets").isVisible())
  assert.equal(await find("html").getAttribute("data-theme"),"light")
  await press("Escape")
  await click("[data-panel=help]")
  await click(".menu [data-action=guide]")
  await click(".panel-guide [data-open=launcher]")
  await click(".app-tray [data-open=mail]")
  assert.equal(await find(".contact-lines [data-copy]").count(),4)
  assert.match(await find(".letter-heading a").getAttribute("href"),/^mailto:ntars/)
  await press("Escape")
  await click("[data-panel=network]")
  await page.context().setOffline(true)
  await find(".panel-network h2").getByText("浏览器显示离线").waitFor({timeout:2500}).catch(async()=>{
    // Some engines do not expose simulated network changes through navigator.onLine.
    const connected = await page.evaluate(()=>navigator.onLine)
    assert.equal(await find(".panel-network h2").innerText(),connected?"浏览器显示在线":"浏览器显示离线")
  })
  await click(".panel-network [data-open=github]")
  await route("#/github")
  await page.context().setOffline(false)
  return finish()
}

async function mobile(browser) {
  const {page,click,press,find,route,finish} = await openPage(browser,{
    hasTouch:true,viewport:{width:390,height:844},reducedMotion:"reduce"
  },standalone)
  const tap = selector => find(selector).tap()
  assert.equal(await find("html").getAttribute("data-motion"),"reduce")
  await tap(".compact-tour")
  await route("#/tour/Ondra")
  // Dispatch the same touch deltas on engines without Playwright's swipe API.
  async function swipe(selector) {
    await find(selector).evaluate(el=>{
      const fire = (name,x)=> {
        const point = {screenX:x,screenY:405,clientX:x,clientY:405}
        const event = new Event(name,{bubbles:true,cancelable:true})
        Object.defineProperties(event,{touches:{value:name==="touchstart"?[point]:[]},changedTouches:{value:[point]}})
        el.dispatchEvent(event)
      }
      fire("touchstart",300)
      fire("touchend",86)
    })
  }
  await swipe(".tour-copy p")
  await route("#/tour/Serica")
  await tap(".tour-detail")
  await route("#/projects/Serica")
  await tap('.detail-view [data-demo-value="C"]')
  assert.match(await find(".detail-view .language code").innerText(),/int sum/)
  await tap("[data-return]")
  await tap('[data-group="研究"]')
  assert.ok(await find(".inspect").count()>0)
  await find(".inspect").first().tap()
  await tap("[data-return]")
  assert.equal(await find('[data-group="研究"]').getAttribute("aria-pressed"),"true")
  await tap(".win-projects [data-op=close]")
  await tap(".profile-widget")
  await tap('[data-github-tab="repos"]')
  await find(".repo-search input").fill("Ondra")
  await tap(".repo-inspect[data-project=Ondra]")
  await route("#/projects/Ondra")
  assert.equal(await find(".window:visible").count(),1)
  await tap(".win-projects .arrange")
  await tap(".panel-windows [data-resume][data-open=github]")
  await route("#/github/repos")
  assert.equal(await find(".repo-search input").inputValue(),"Ondra")
  await tap(".win-github [data-op=close]")
  await tap(".win-projects [data-op=close]")
  await tap(".desktop-clock")
  await tap('[data-month="1"]')
  assert.equal(await find("[data-select-day]").count(),42)
  await click(".calendar-grid [aria-pressed=true]")
  const date = asURL(page.url())
  await press("ArrowLeft")
  assert.notEqual(asURL(page.url()),date)
  await tap('[data-month="0"]')
  await route("#/calendar")
  await tap(".lights [data-op=close]")
  await tap("[data-panel=control]")
  await tap(".panel-control [data-action=scenery]")
  await swipe(".observation")
  await find(".wallpaper[data-rendered=snow]").waitFor()
  await page.touchscreen.tap(155,325)
  await find("dialog.observation").waitFor({state:"hidden"})
  await tap("[data-dock=launcher]")
  await tap(".app-tray [data-open=system]")
  assert.match(await find(".credit").innerText(),/Geological Survey/)
  return finish()
}

async function resilience(browser) {
  const cases = []
  const {page,click,find,finish} = await openPage(browser,{},standalone+"#/projects/Ondra",()=>{
    Object.defineProperty(window,"localStorage",{get(){throw new DOMException("storage denied","SecurityError")}})
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (type,options) {
      return type === "webgl2" ? null : original.call(this,type,options)
    }
  })
  await find('.wallpaper[data-engine="2d"]').waitFor()
  await click(".detail-bar .pin")
  assert.equal(await find(".detail-bar .pin").getAttribute("aria-pressed"),"true")
  await page.evaluate(()=>{location.hash="#/projects/%E0%A4%A"})
  await find(".gallery").waitFor()
  await page.evaluate(()=>{location.hash="#/calendar/2024-02-29"})
  await find('[data-select-day="2024-02-29"][aria-pressed="true"]').waitFor()
  await click("[data-panel=control]")
  await click(".panel-control [data-preset=night]")
  await find('.wallpaper[data-engine="2d"][data-rendered="night"]').waitFor()
  cases.push(await finish())
  if (browser.browserType().name()==="chromium") {
    const gl = await openPage(browser,{viewport:{width:1152,height:720}})
    await gl.find('.wallpaper[data-engine="webgl2"]').waitFor()
    const canLose = await gl.page.evaluate(()=>{
      const ctx = document.querySelector("canvas").getContext("webgl2")
      window.lose = ctx.getExtension("WEBGL_lose_context")
      window.lose?.loseContext()
      return !!window.lose
    })
    if (canLose) {
      await gl.find('.wallpaper[data-engine="2d"]').waitFor()
      await gl.click("[data-dock=wallpapers]")
      await gl.click(".scenery-page [data-preset=snow]")
      await gl.find('.wallpaper[data-engine="2d"][data-rendered="snow"]').waitFor()
      await gl.page.setViewportSize({width:430,height:860})
      await gl.page.evaluate(()=>window.lose.restoreContext())
      await gl.find('.wallpaper[data-engine="webgl2"][data-rendered="snow"]').waitFor()
      assert.equal(await gl.find("canvas").count(),1)
    } else console.warn("SKIP context loss extension unavailable")
    cases.push(await gl.finish())
    const basic = await openPage(browser,{forcedColors:"active"},standalone,()=>{
      HTMLCanvasElement.prototype.getContext = ()=>null
    })
    await basic.find('.wallpaper[data-engine="css"]').waitFor()
    await basic.click("[data-dock=projects]")
    await basic.click(".inspect[data-project=Xael]")
    assert.ok(await basic.find(".almanac").isVisible())
    cases.push(await basic.finish())
    const noScript = await browser.newPage({javaScriptEnabled:false,viewport:{width:480,height:320}})
    await noScript.goto(served)
    assert.equal(await noScript.locator(".fallback li").count(),3)
    const tip = noScript.locator(".fallback p").last()
    await tip.scrollIntoViewIfNeeded()
    const tipRect = await tip.boundingBox()
    assert.ok(tipRect.y + tipRect.height <= 321)
    await noScript.close()
  }
  return cases
}

async function returns(browser) {
  const {page,find,click,route,finish} = await openPage(browser,{
    viewport:{width:390,height:844},hasTouch:true,reducedMotion:"reduce"
  },standalone)
  await click("[data-dock=projects]")
  await route("#/projects")
  for (const name of ["Ondra","Serica","Xael","Chiubay"]) {
    const open = find(`.inspect[data-project="${name}"]`)
    await open.scrollIntoViewIfNeeded()
    await open.tap()
    await route("#/projects/"+name)
    await click("[data-return]")
    await route("#/projects")
    const box = await open.boundingBox()
    const list = await find(".catalog-list").boundingBox()
    assert.ok(box.y >= list.y-1 && box.y+box.height <= list.y+list.height+1,"Returned item must be visible")
    assert.ok(await open.evaluate(button=>document.activeElement===button))
  }
  // Dispatch the next command in the same task, before a local history.back()
  // has completed. Its delayed hashchange must not undo the new interaction.
  await click(".inspect[data-project=Ondra]")
  await page.evaluate(() => {
    document.querySelector("[data-return]").click()
    document.dispatchEvent(new KeyboardEvent("keydown",{key:"k", ctrlKey:true}))
  })
  await route("#/projects")
  assert.equal(await find(".global-search input").count(),1)
  await page.keyboard.press("Escape")
  await click(".inspect[data-project=Ondra]")
  await page.evaluate(() => {
    document.querySelector("[data-return]").click()
    document.querySelector(".inspect[data-project=Serica]").click()
  })
  await route("#/projects/Serica")
  assert.match(await find(".detail-heading").innerText(),/行简/)
  await page.goBack()
  await route("#/projects")
  await page.goBack()
  await route("")
  await page.goto(standalone+"#/projects/Serica")
  await click("[data-return]")
  await route("#/projects")
  await find(".gallery").waitFor()
  return finish()
}

async function windowMotion(browser) {
  const {page,find,click,route,finish} = await openPage(browser,{},standalone)
  const frame = find(".win-projects")
  const settle = () => page.waitForFunction(()=>[...document.querySelectorAll(".window")].every(el=>!el.getAnimations().length))
  await click(".stack-toggle")
  await page.waitForFunction(()=>!document.querySelector("#desktop-projects").getAnimations({subtree:true}).length)
  // Measure the actual geometry in the frame in which the animation was made.
  const fromProject = await page.evaluate(()=>{
    const button = document.querySelector("#desktop-projects [data-project=Serica]")
    const center = rect=>[rect.x+rect.width/2,rect.y+rect.height/2]
    const start = center(button.querySelector(".project-icon").getBoundingClientRect())
    button.click()
    const win = document.querySelector(".win-projects")
    const first = center(win.getBoundingClientRect())
    return Math.hypot(start[0]-first[0], start[1]-first[1])
  })
  assert.ok(fromProject<2,"Window should start at the selected project, distance "+fromProject)
  await route("#/projects/Serica")
  await settle()
  await click("[data-return]")
  const name = find(".catalog-top input")
  await name.fill("行简")
  const state = await frame.evaluate(win=>{
    win.querySelector("[data-op=min]").click()
    const animation = win.getAnimations()[0]
    animation.pause()
    animation.currentTime = Number(animation.effect.getTiming().duration) * .5
    const mid = win.getBoundingClientRect()
    const inert = win.inert
    document.querySelector("[data-dock=projects]").click()
    const reversed = win.getBoundingClientRect()
    return {inert, visible:!win.hidden && !win.inert, delta:Math.abs(mid.x-reversed.x)+Math.abs(mid.width-reversed.width)}
  })
  assert.ok(state.inert && state.visible && state.delta<2,JSON.stringify(state))
  await settle()
  assert.equal(await name.inputValue(),"行简")
  await frame.evaluate(win=>{
    const max = win.querySelector("[data-op=max]")
    max.click()
    max.click()
    win.querySelector("[data-op=close]").click()
    document.querySelector("[data-dock=projects]").click()
  })
  await settle()
  assert.equal(await frame.count(),1)
  assert.equal(await find("#projects-title").count(),1)
  assert.equal(await find(".window[data-departing]").count(),0)
  await frame.evaluate(win=>win.querySelector("[data-op=min]").click())
  await page.emulateMedia({reducedMotion:"reduce"})
  await find('html[data-motion=reduce]').waitFor()
  assert.ok(await frame.isHidden())
  await click("[data-dock=projects]")
  assert.equal(await frame.evaluate(el=>el.getAnimations().length),0)
  await click(".win-projects [data-op=close]")
  assert.equal(await frame.count(),0)
  return finish()
}

async function materials(browser) {
  const {page,click,find,press,finish} = await openPage(browser)
  const root = find("html")
  const dock = find(".dock")
  const settings = find("[data-dock=settings]")
  const solid = find("[data-toggle=solid]")
  const material = () => root.getAttribute("data-material")
  const startMaterial = await material()
  const hover = await page.evaluate(()=>matchMedia("(hover: hover) and (pointer: fine)").matches)
  if (hover) {
    await settings.hover()
    await page.waitForFunction(()=>Number(document.querySelector("[data-dock=settings]").style.getPropertyValue("--zoom"))>1.15)
    assert.ok(await find("[data-dock=wallpapers]").evaluate(el=>parseFloat(el.style.getPropertyValue("--zoom"))>1))
    await page.mouse.move(1,1)
    assert.ok(!await dock.evaluate(el=>el.hasAttribute("data-tracking")))
  }
  await settings.click()
  if (startMaterial === "glass") {
    await solid.click()
    assert.equal(await material(),"solid")
    assert.ok(await dock.evaluate(el=>{
      const css=getComputedStyle(el)
      return (css.backdropFilter || css.webkitBackdropFilter) === "none" && !css.backgroundColor.startsWith("rgba(")
    }))
    await page.reload()
    await solid.waitFor()
    assert.equal(await material(),"solid")
    await solid.click()
    assert.equal(await material(),"glass")
  }
  await click("[data-toggle=contrast]")
  assert.equal(await root.getAttribute("data-contrast"),"more")
  assert.equal(await material(),"solid")
  assert.ok(await solid.isDisabled())
  assert.equal(await solid.getAttribute("aria-checked"),"true")
  await click("[data-toggle=contrast]")
  assert.equal(await material(),startMaterial)
  await page.emulateMedia({reducedMotion:"reduce"})
  await find('html[data-motion=reduce]').waitFor()
  assert.ok(await find("[data-toggle=reduce]").isDisabled())
  await press("Escape")
  await settings.hover()
  assert.ok(!await dock.evaluate(el=>el.hasAttribute("data-tracking")))
  await click(".stack-toggle")
  assert.equal(await find("#desktop-projects").evaluate(el=>el.getAnimations({subtree:true}).length),0)
  await page.emulateMedia({reducedMotion:"no-preference"})
  await find('html[data-motion=full]').waitFor()
  return {hover,startMaterial,...await finish()}
}

async function projectIcons(browser) {
  const {page,find,click,press,route,finish} = await openPage(browser,{},standalone)
  const toggle = find(".stack-toggle")
  const grid = find("#desktop-projects")
  const first = grid.locator("button").first()
  const last = grid.locator("button").last()
  assert.ok(await grid.isHidden())
  await toggle.click()
  assert.equal(await toggle.getAttribute("aria-expanded"),"true")
  assert.equal(await grid.locator("button").count(),pageCount)
  await toggle.focus()
  await press("ArrowUp")
  assert.ok(await first.evaluate(b=>b===document.activeElement))
  await press("End")
  assert.ok(await last.evaluate(b=>b===document.activeElement))
  const name = await last.getAttribute("data-project")
  await press("Enter")
  await route("#/projects/"+name)
  assert.equal(await find(".detail-intro").getAttribute("data-name"),name)
  await click(".win-projects [data-op=close]")
  await route("")
  assert.ok(await last.evaluate(b=>b===document.activeElement))
  await page.reload()
  await grid.waitFor()
  assert.equal(await toggle.getAttribute("aria-expanded"),"true")
  await press("Escape")
  await grid.waitFor({state:"hidden"})
  assert.ok(await toggle.evaluate(b=>b===document.activeElement))
  // A second action may interrupt either half of the stack transition.
  await toggle.evaluate(b=>{b.click(); b.click(); b.click()})
  await grid.waitFor()
  await first.click()
  await route("#/projects/Ondra")
  await click(".win-projects [data-op=close]")
  await click("[data-panel=view]")
  await click(".panel-view [data-action=projectIcons]")
  await grid.waitFor({state:"hidden"})
  await click("[data-dock=settings]")
  await click("[data-toggle=projectIcons]")
  assert.equal(await find("[data-toggle=projectIcons]").getAttribute("aria-checked"),"true")
  await click("[data-toggle=reduce]")
  await click("[data-toggle=hour12]")
  await click("[data-toggle=contrast]")
  await click(".win-settings [data-op=close]")
  assert.equal(await grid.evaluate(el=>el.getAnimations({subtree:true}).length),0)
  // High contrast adds a clock background. Its full box needs space at the
  // short desktop breakpoint and when a phone shows a 12-hour suffix.
  for (const [width,height] of [[1512,581],[761,581],[320,610],[568,320],[390,844]]) {
    await page.setViewportSize({width,height})
    const overlap = await grid.evaluate(el=>{
      const rect = selector => document.querySelector(selector).getBoundingClientRect()
      const clock = rect(".desktop-clock")
      const toggle = rect(".stack-toggle")
      const desk = document.querySelector("#desktop")
      return (clock.height > 0 && clock.bottom>el.getBoundingClientRect().top+1)
        || desk.scrollWidth>desk.clientWidth+1 || toggle.bottom>rect(".dock").top+1
    })
    assert.ok(!overlap,"Desktop project clearance at "+width+"×"+height)
  }
  await last.click()
  await route("#/projects/"+name)
  await click(".win-projects [data-op=close]")
  await toggle.click()
  assert.ok(await grid.isHidden())
  assert.ok(await find(".widgets").isVisible())
  await page.reload()
  await toggle.waitFor()
  assert.ok(await grid.isHidden())
  return {count:pageCount,...await finish()}
}

async function layout(browser) {
  const sizes = browser.browserType().name()==="chromium"
    ? [[1440,900],[1280,720],[1024,768],[820,600],[768,1024],[390,844],[360,740],[320,568],[844,390]]
    : [[1280,720],[360,740]]
  const {page,find,finish} = await openPage(browser,{reducedMotion:"reduce"})
  const appPages = ["projects","projects/Ondra","projects/Serica","projects/Xael","github","github/repos",
    "about","mail","settings","calendar","wallpapers","system","terminal","tour/Ondra","tour/Serica","tour/Xael"]
  const failures = []
  for (const [width,height] of sizes) {
    await page.setViewportSize({width,height})
    await page.waitForFunction(w=>document.querySelector("#root").offsetWidth===w,width)
    const measurements = await page.evaluate(async urls=>{
      const result = []
      function measure(root,label) {
        if (!root) {result.push(label+" missing");return}
        const {left,top,right,bottom} = root.getBoundingClientRect()
        if (left < -2 || right>innerWidth+2 || top < -2 || bottom > innerHeight+2) result.push(label+" outside")
        for(const node of [root,...root.querySelectorAll("*")]) {
          if (node.clientWidth<1 || node.classList.contains("sr-only") || node.matches("pre,input,textarea,code")) continue
          const style = getComputedStyle(node)
          if (node.scrollWidth>node.clientWidth+3 && ["auto","scroll"].includes(style.overflowX)) {
            result.push(label+" horizontal overflow "+node.className+" "+(node.scrollWidth-node.clientWidth))
          }
        }
      }
      const nav = async path=>{
        location.hash = path ? "#/"+path : ""
        await new Promise(ok=>window.addEventListener("hashchange",ok,{once:true}))
      }
      if (location.hash) await nav("")
      measure(document.querySelector("#desktop"),"desktop")
      const dock = document.querySelector(".dock").getBoundingClientRect()
      if (dock.left<0 || dock.right>innerWidth) result.push("dock outside")
      const bar = document.querySelector(".menubar")
      if (bar.scrollWidth>bar.clientWidth+1) result.push("menu outside")
      for(const path of urls) {
        await nav(path)
        measure(document.querySelector(path.startsWith("tour") ? ".tour[open]":".window.front"),path)
      }
      await nav("")
      return result
    },appPages)
    if (measurements.length) failures.push({width,height,measurements})
    await find(".profile-widget").waitFor()
  }
  assert.deepEqual(failures,[])
  return {sizes,...await finish()}
}

try {
  for (const [type,engine] of Object.entries(engines)) {
    if (engineName !== "all" && type !== engineName) continue
    const browser = await engine.launch()
    try {
      console.log(type,browser.version())
      for (const [name,run] of Object.entries(tasks)) {
        if (scenario!=="all" && name!==scenario) continue
        const start = Date.now()
        try {
          const result = await run(browser)
          console.log("PASS",type,name,Date.now()-start+"ms",JSON.stringify(result))
        } catch (error) {
          console.error("FAIL",type,name,error)
          process.exitCode=1
          for (const context of browser.contexts()) await context.close()
        }
      }
    } finally {await browser.close()}
  }
} finally {server.close()}
