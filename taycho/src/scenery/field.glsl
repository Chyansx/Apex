precision highp float;
uniform vec3 projection;
uniform float night;
uniform float winter;
uniform vec2 resolution;
float randomValue(vec2 p) {
  vec3 a = fract(p.xyx * vec3(.1129, .09931, .1573));
  a += dot(a.yzx, a.zxy + 19.13);
  return fract((a.x+a.z)*a.y);
}
float noise(vec2 p) {
  vec2 a = floor(p);
  vec2 f = fract(p);
  f = f*f*(3.0-2.0*f);
  return mix(mix(randomValue(a),randomValue(a+vec2(1.,0.)),f.x),
             mix(randomValue(a+vec2(0.,1.)),randomValue(a+1.),f.x),f.y);
}
const mat2 turn = mat2(1.71,1.128,-1.128,1.71);
float multi(vec2 p) {
  float v = 0.;
  float weight = .51;
  for (int i=0; i<5; i++) {
    v += noise(p)*weight;
    weight *= .50;
    p = turn*p + vec2(4.3,7.1);
  }
  return v;
}
