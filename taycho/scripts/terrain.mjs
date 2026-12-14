// Convert the Wyoming Skadi tile's elevations into a local, regularly spaced mesh.
// Optional reproduction tool. Buildings, photographs and color rasters are not inputs.
import { readFile, writeFile } from "node:fs/promises"
import { createHash } from "node:crypto"
import { gunzipSync } from "node:zlib"

if (!process.argv[2]) throw new Error("请提供 N43W111.hgt.gz 的路径，详见 SOURCES.md。")
const tile = await readFile(process.argv[2])
const hash = createHash("sha256").update(tile).digest("hex")
if (hash !== "c37d88a8e34050cddeedab6e872e95ea3dab403ede81dc36e49e0ec2c5c52a44") {
  throw new Error("高程数据版本不符")
}
const source = gunzipSync(tile)
const read = (x, z) => source.readInt16BE((z * 3601 + x) * 2)
function altitude(lat, lon) {
  const u = 3600 * (111 + lon), v = 3600 * (44 - lat)
  const x = Math.floor(u), z = Math.floor(v)
  if (x < 0 || z < 0 || x >= 3600 || z >= 3600) throw new Error("网格超出范围")
  const a = u - x, b = v - z
  return ((1 - a) * read(x, z) + a * read(x + 1, z)) * (1 - b)
    + ((1 - a) * read(x, z + 1) + a * read(x + 1, z + 1)) * b
}
const lat = 43.851, lon = -110.653
const angle = 251 * Math.PI / 180
const sin = Math.sin(angle), cos = Math.cos(angle)
const dx = 111320 * Math.cos(lat * Math.PI / 180)
const cols = 653, rows = 630, spacing = 29, start = 1430, lake = 2063
const output = Buffer.alloc(10 + cols * rows * 2)
;[cols, rows, spacing, start, lake].forEach((v, i) => output.writeUInt16LE(v, i * 2))
let min = Infinity, max = -Infinity
for (let row = 0; row < rows; row++) {
  const z = start + row * spacing
  for (let column = 0; column < cols; column++) {
    const x = (column - (cols - 1) / 2) * spacing
    const y = altitude(lat + (z * cos - x * sin) / 111097, lon + (x * cos + z * sin) / dx)
    min = Math.min(min, y)
    max = Math.max(max, y)
    // Quarter-metre quantization keeps interpolated slopes smooth.
    output.writeInt16LE(Math.round((y - lake) * 4), 10 + 2 * (column + row * cols))
  }
}
if (min < 1800 || max < 3750 || max > 4350) throw new Error("高程极值异常")
await writeFile(new URL("../src/content/teton.dem", import.meta.url), output)
console.log({ vertices: cols * rows, min, max, bytes: output.length })
