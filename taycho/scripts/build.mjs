import { build } from "esbuild"
import { checkPage } from "./check-page.mjs"
import { readFile, mkdir, writeFile } from "node:fs/promises"
import { createHash } from "node:crypto"
import { resolve } from "node:path"
import { fileURLToPath } from "node:url"

export const root = fileURLToPath(new URL("../", import.meta.url))
const path = name => resolve(root, name)
const digest = (data, form = "hex") => createHash("sha256").update(data).digest(form)

export async function buildSite({ standalone = false, target = path("dist") } = {}) {
  await mkdir(target, { recursive: true })
  const opts = {
    absWorkingDir: root, bundle: true, write: false, charset: "utf8",
    minify: true, target: ["es2021", "safari16"], legalComments: "none"
  }
  const [js, css, template, license] = await Promise.all([
    build({ ...opts, entryPoints: ["src/main.ts"], format: "iife", loader: { ".dem": "binary", ".glsl": "text" } }),
    build({ ...opts, entryPoints: ["src/styles/main.css"], loader: { ".woff2": "dataurl" } }),
    readFile(path("src/index.html"), "utf8"),
    Promise.all(["newsreader", "figtree", "NotoSansSC", "NotoSerifSC"].map(
      family => readFile(path("fonts/" + family + "-LICENSE.txt"), "utf8")
    ))
  ])
  const script = js.outputFiles[0].text.replace(/<\/script/gi, "<\\/script")
  const html = template.replace("{{FONT_TERMS}}", () => license.join("\n\n").replace(/--/g, "—")).replace("{{HASH}}", digest(script, "base64"))
    .replace("{{STYLE}}", () => css.outputFiles[0].text)
    .replace("{{SCRIPT}}", () => script)
  const {bytes,sha256} = checkPage(html)
  const out = resolve(target, standalone ? "Taycho OS.html" : "index.html")
  await writeFile(out, html)
  console.log("Built", out, bytes, "bytes", sha256)
}

if (import.meta.main) {
  await buildSite({ standalone: process.argv.includes("--standalone") })
}
