import field from "./field.glsl"
import screenVertex from "./screen.vert.glsl"
import terrainVertex from "./terrain.vert.glsl"
import terrainFragment from "./terrain.frag.glsl"
import skyFragment from "./sky.frag.glsl"
import waterFragment from "./finish.frag.glsl"
import forestVertex from "./forest.vert.glsl"
import forestFragment from "./forest.frag.glsl"
import { buildMesh } from "./mesh.ts"
import { camera } from "./camera.ts"

type GL = WebGL2RenderingContext
function shader(gl: GL, type: number, source: string) {
  const handle = gl.createShader(type)!
  gl.shaderSource(handle, source)
  gl.compileShader(handle)
  if (!gl.getShaderParameter(handle, gl.COMPILE_STATUS)) {
    const reason = gl.getShaderInfoLog(handle)
    gl.deleteShader(handle)
    throw new Error(reason || "着色器编译失败")
  }
  return handle
}
function program(gl: GL, vertex: string, fragment: string) {
  const p = gl.createProgram()!
  const v = shader(gl, gl.VERTEX_SHADER, vertex)
  const f = shader(gl, gl.FRAGMENT_SHADER, "#version 300 es\n" + field + "\n" + fragment)
  gl.attachShader(p, v)
  gl.attachShader(p, f)
  gl.linkProgram(p)
  gl.deleteShader(v)
  gl.deleteShader(f)
  if (!gl.getProgramParameter(p,gl.LINK_STATUS)) {
    const reason = gl.getProgramInfoLog(p)
    gl.deleteProgram(p)
    throw new Error(reason || "无法链接着色器")
  }
  return p
}

// A single context handles all terrain presets. The lake samples an in-memory
// reflection pass with the camera mirrored about the water plane.
export function terrainRenderer(gl: GL) {
  const mesh = buildMesh()
  const land = program(gl, terrainVertex, terrainFragment)
  const sky = program(gl, screenVertex, skyFragment)
  const forest = program(gl, forestVertex, forestFragment)
  const finish = program(gl, screenVertex, waterFragment)
  const vao = gl.createVertexArray()
  gl.bindVertexArray(vao)
  const survey = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, survey)
  gl.bufferData(gl.ARRAY_BUFFER, mesh.vertex, gl.STATIC_DRAW)
  gl.vertexAttribPointer(0, 1, gl.FLOAT, false, 20, 0)
  gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 20, 4)
  gl.enableVertexAttribArray(0)
  gl.enableVertexAttribArray(1)
  const indices = gl.createBuffer()
  const count = mesh.index.length
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices)
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.index, gl.STATIC_DRAW)
  gl.bindVertexArray(null)
  const target = gl.createFramebuffer()
  const pass = gl.createTexture()
  const depth = gl.createRenderbuffer()
  gl.bindTexture(gl.TEXTURE_2D, pass)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.useProgram(land)
  gl.uniform3fv(gl.getUniformLocation(land,"sun"), mesh.sun)
  for (const p of [land,forest]) {
    gl.useProgram(p)
    gl.uniform1i(gl.getUniformLocation(p,"cols"), mesh.cols)
    gl.uniform2f(gl.getUniformLocation(p,"grid"), mesh.step, mesh.start)
  }
  let width = 0, height = 0
  function render(mode: "dawn" | "night" | "snow") {
    const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight
    const { spanX, spanY, center, pitch } = camera(w,h)
    const projection = [spanX, spanY, pitch]
    function use(p: WebGLProgram) {
      gl.useProgram(p)
      gl.uniform3fv(gl.getUniformLocation(p,"projection"),projection)
      gl.uniform2f(gl.getUniformLocation(p,"resolution"),w,h)
      gl.uniform1f(gl.getUniformLocation(p,"night"), mode === "night" ? 1 : 0)
      gl.uniform1f(gl.getUniformLocation(p,"winter"), mode === "snow" ? 1 : 0)
      gl.uniform1f(gl.getUniformLocation(p,"axis"),center)
    }
    gl.viewport(0,0,w,h)
    gl.bindFramebuffer(gl.FRAMEBUFFER, target)
    gl.bindTexture(gl.TEXTURE_2D, pass)
    if (width !== w || height !== h) {
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null)
      gl.bindRenderbuffer(gl.RENDERBUFFER, depth)
      gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w,h)
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,depth)
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,pass,0)
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE) throw new Error("地形缓冲区不可用")
      width=w
      height=h
    }
    gl.disable(gl.DEPTH_TEST)
    use(sky)
    gl.drawArrays(gl.TRIANGLES,0,3)
    gl.enable(gl.DEPTH_TEST)
    gl.clear(gl.DEPTH_BUFFER_BIT)
    use(land)
    gl.bindVertexArray(vao)
    for (const reflection of [1,-1]) {
      gl.uniform1f(gl.getUniformLocation(land,"mirror"),reflection)
      gl.drawElements(gl.TRIANGLE_STRIP,count,gl.UNSIGNED_INT,0)
    }
    use(forest)
    for (const reflection of [1,-1]) {
      gl.uniform1f(gl.getUniformLocation(forest,"mirror"),reflection)
      gl.drawArraysInstanced(gl.POINTS,0,mesh.cols*180,8)
    }
    gl.bindVertexArray(null)
    gl.disable(gl.DEPTH_TEST)
    gl.bindFramebuffer(gl.FRAMEBUFFER,null)
    use(finish)
    gl.uniform1i(gl.getUniformLocation(finish,"view"),0)
    gl.drawArrays(gl.TRIANGLES,0,3)
    if (gl.getError() !== gl.NO_ERROR && !gl.isContextLost()) throw new Error("地形渲染失败")
  }
  function dispose() {
    gl.deleteFramebuffer(target)
    gl.deleteTexture(pass)
    gl.deleteRenderbuffer(depth)
    gl.deleteVertexArray(vao)
    gl.deleteBuffer(survey)
    gl.deleteBuffer(indices)
    for (const p of [land,sky,finish,forest]) gl.deleteProgram(p)
  }
  return { render, dispose }
}
