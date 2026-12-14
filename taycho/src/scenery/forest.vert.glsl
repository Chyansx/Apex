#version 300 es
precision highp float;
layout(location=0) in float altitude;
layout(location=1) in vec4 survey;
uniform int cols;
uniform vec2 grid;
uniform vec3 projection;
uniform float mirror;
uniform float axis;
uniform vec2 resolution;
out float seed;
out float dist;
out float grove;
out float heightRatio;

float scatter(uint a) {
  a ^= a >> 16;
  a *= 2246822519u;
  a ^= a >> 13;
  a *= 3266489917u;
  a ^= a >> 16;
  return float(a & 16777215u) / 16777215.;
}
void main() {
  gl_Position = vec4(2.,2.,2.,1.);
  gl_PointSize = 1.;
  if (altitude < .35 || altitude > 174. || length(survey.xy) > 1.15) return;
  uint id = uint(gl_VertexID)*53u + uint(gl_InstanceID)*5u;
  vec2 offset = vec2(scatter(id+1u),scatter(id+2u))-.5;
  float x = (float(gl_VertexID % cols - cols/2)+offset.x)*grid.x;
  float z = grid.y+(float(gl_VertexID / cols)+offset.y)*grid.x;
  float y = altitude + dot(offset*grid.x,survey.xy);
  seed = scatter(id+3u);
  if (y < 1.2 + seed*2.5 || z > 6100.-seed*790.) return;
  // Related species grow in groves, with gaps on exposed or steep slopes.
  grove = clamp(.46+.23*sin(x*.023+z*.017)+.22*cos(x*.011-z*.029)
                  +.17*sin(x*.063+z*.026)+.14*sin(z*.104-x*.017),0.,1.);
  if (scatter(id+4u) > .29+grove*.93) return;
  float tall = (7.+scatter(id)*15.)*(.53+.75*grove)*mix(.72,1.,smoothstep(2.,11.,y));
  dist = z;
  heightRatio = min(1.,y/tall);
  float level = ((y+.48*tall)*mirror - 24.)/projection.y;
  gl_Position = vec4((x-axis*z)/projection.x, level+projection.z*z,1.09*z-2090.,z);
  gl_PointSize = max(1.,tall*.54*resolution.y/(z*projection.y));
}
