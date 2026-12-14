#version 300 es
precision highp float;
out vec2 uv;
void main() {
  vec2 coords = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = coords;
  gl_Position = vec4(coords * 2. - 1., .99999, 1.);
}
