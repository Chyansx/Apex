import dem from "../content/teton.dem"

// Coordinates in metres. Y is relative to Jackson Lake, Z points into the valley.
export function buildMesh() {
  const data = new DataView(dem.buffer, dem.byteOffset, dem.byteLength)
  const cols = data.getUint16(0, true)
  const rows = data.getUint16(2, true)
  const step = data.getUint16(4, true)
  const start = data.getUint16(6, true)
  if (10 + cols * rows * 2 !== dem.length) throw new Error("地形网格不完整")
  const count = cols * rows
  const vertex = new Float32Array(count * 5)
  const index = new Uint32Array((rows - 1) * (2 * cols + 1))
  const heights = new Float32Array(count)
  const horizon = new Float32Array(count)
  for (let i = 0; i < count; i++) heights[i] = data.getInt16(10 + i * 2, true) / 4
  const elevation = (i: number) => heights[i]!
  const sunX = -.89, sunZ = -.456, sunY = .164
  // Sweep the horizon along the sun azimuth. The two preceding samples define
  // the occluder at the incoming ray's fractional crossing of the grid line.
  const ratio = sunZ / sunX
  const fall = step * sunY / Math.abs(sunX)
  const neighbors = [1, cols, -1, -cols, cols + 1, 1 - cols, -cols - 1, cols - 1]
  let cursor = 0
  for (let z = 0; z < rows; z++) {
    for (let x = 0; x < cols; x++) {
      const i = z * cols + x
      const y = elevation(i)
      if (z < rows - 1) {
        index[cursor++] = i
        index[cursor++] = i + cols
      }
      const h = z && x ? horizon[i - 1]! * (1 - ratio) + horizon[i - 1 - cols]! * ratio - fall : y
      horizon[i] = Math.max(h, y)
      let ambient = 0
      if (x > 12 && z > 12 && x < cols - 12 && z < rows - 12) {
        for (let k = 0; k < 8; k++) {
          const offset = neighbors[k]!
          const slope = Math.max(0, (elevation(i + offset * 2) - y) / 2, (elevation(i + offset * 12) - y) / 12)
          ambient += Math.min(1, slope / (step * (k < 4 ? 1 : Math.SQRT2)))
        }
      }
      const dX = (elevation(i + 1) - elevation(i - 1)) / (step * 2)
      const dZ = (elevation(i + cols) - elevation(i - cols)) / (step * 2)
      vertex[5 * i] = y
      vertex[5 * i + 1] = x && x < cols - 1 ? dX : 0
      vertex[5 * i + 2] = z && z < rows - 1 ? dZ : 0
      vertex[5 * i + 3] = Math.min(1, Math.max(0, .78 + (y - h) / 10))
      vertex[5 * i + 4] = 1 - ambient * .093
    }
    if (z < rows - 1) index[cursor++] = 0xffffffff
  }
  return { cols, rows, step, start, vertex, index, sun: [sunX, sunY, sunZ] }
}
