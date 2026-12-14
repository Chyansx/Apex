import { createServer } from "node:http"
import { readFile, watch } from "node:fs/promises"
import { resolve } from "node:path"
import { buildSite, root } from "./build.mjs"

export async function serve(port = 0) {
  const server = createServer(async (request, response) => {
    try {
      const url = new URL(request.url, "http://localhost")
      const path = url.pathname === "/" ? "/index.html" : url.pathname
      if (path !== "/index.html") throw new Error("Unknown path")
      const type = "text/html; charset=utf-8"
      const bytes = await readFile(resolve(root, "dist", path.slice(1)))
      response.writeHead(200, { "Content-Type": type, "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" })
      response.end(bytes)
    } catch {
      response.writeHead(404).end("Not Found")
    }
  })
  await new Promise((ok, fail) => server.once("error", fail).listen(port, "127.0.0.1", ok))
  return server
}

if (process.argv[1]?.endsWith("preview.mjs")) {
  const live = process.argv.includes("--watch")
  if (live) await buildSite()
  const server = await serve(Number(process.env.PORT || 4173))
  console.log("Taycho OS http://127.0.0.1:" + server.address().port + "/")
  if (live) {
    let timer
    for await (const event of watch(resolve(root, "src"), { recursive: true })) {
      if (!event.filename) continue
      clearTimeout(timer)
      timer = setTimeout(() => buildSite().catch(console.error), 100)
    }
  }
}
