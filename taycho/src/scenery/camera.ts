// Horizontal/vertical half-angles in tangent space; the projection is shared
// with the CPU path so a recovered graphics context doesn't move the peaks.
export function camera(width:number, height:number) {
  const aspect = width/height
  const spanX = Math.min(.46,aspect*.274)
  const spanY = Math.max(.16,spanX/aspect)
  const center = Math.max(0,Math.min(.16,(1.18-aspect)*.207))
  const pitch = aspect < 1 ? -.175 : -.34 - Math.min(.21,Math.max(0,aspect-2.1)*.28)
  return {spanX,spanY,center,pitch}
}
