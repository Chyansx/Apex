#version 300 es
precision highp float;
layout(location = 0) in float altitude;
layout(location = 1) in vec4 survey;
uniform int cols;
uniform vec2 grid;
uniform vec3 projection;
uniform float mirror;
uniform float axis;
out vec3 point;
out vec4 slope;

void main() {
  int x = gl_VertexID % cols;
  int z = gl_VertexID / cols;
  point = vec3(float(x-cols/2) * grid.x, altitude, grid.y + float(z) * grid.x);
  slope = survey;
  float depth = point.z;
  float eye = 24.;
  gl_Position = vec4((point.x-axis*depth) / projection.x,
                     (point.y*mirror-eye) / projection.y + projection.z * depth,
                     1.09 * depth - 2090., depth);
}
