import { createHash } from "node:crypto"
import { readFile } from "node:fs/promises"

// Check the actual bundled page, after minification and injection of the licenses.
// Browser tests also observe DOM content and requests after user interaction.
export function checkPage(html) {
  const fail = reason => { throw new Error("交付页检查失败，"+reason) }
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)]
  const css = [...html.matchAll(/<style>([\s\S]*?)<\/style>/gi)]
  if (scripts.length!==1 || css.length!==1) fail("未找到唯一的本地样式和脚本")
  const hash = createHash("sha256").update(scripts[0][1].replace(/\r\n?/g,"\n")).digest("base64")
  const policy = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/)?.[1]
  const rules = policy?.split(";").map(x=>x.trim()) || []
  for (const rule of ["default-src 'none'","img-src 'none'","font-src data:","script-src 'sha256-"+hash+"'","base-uri 'none'","form-action 'none'"]) {
    if (!rules.includes(rule)) fail("安全策略或脚本校验值与正文不一致")
  }
  if (/<(?:img|image|picture|source|iframe|video|object|embed)\b/i.test(html) || /data\s*:\s*image\//i.test(html)) {
    fail("存在图片或外部嵌入媒体")
  }
  const urls = [...css[0][1].matchAll(/url\(([^)]+)\)/gi)].map(m=>m[1].replace(/['"]/g,""))
  if (urls.length !== 4 || urls.some(url=>!/^data:font\/woff2;base64,d09GMg/.test(url)) ||
    /@import\b|image-set\(/i.test(css[0][1])) fail("样式资源必须只有四套内嵌 WOFF2 字体")
  if (/<(?:script|link)\b[^>]*\b(?:src|href)=/i.test(html) || !html.includes("SIL OPEN FONT LICENSE")) fail("额外加载资源或缺少字体授权")
  return {bytes:Buffer.byteLength(html),sha256:createHash("sha256").update(html).digest("hex")}
}

if (import.meta.main) {
  const file = process.argv[2] ?? new URL("../dist/index.html",import.meta.url)
  console.log(checkPage(await readFile(file,"utf8")))
}
