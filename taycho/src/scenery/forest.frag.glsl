in float seed;
in float dist;
in float grove;
in float heightRatio;
uniform float mirror;
out vec4 frag;
void main() {
  float t = mirror>0. ? gl_PointCoord.y : 1.-gl_PointCoord.y;
  float x = gl_PointCoord.x-.5+(seed-.5)*(1.-t)*.037;
  // Noise follows tree space so the same branches appear in the reflection.
  float needle = randomValue(floor(vec2(x,t)*vec2(18.,48.)+seed*143.));
  float branches = fract(t*(6.+4.*seed)+seed-abs(x)*2.);
  float crown = (.017+t*(.082+.078*seed))*(.79+.31*needle+.28*branches);
  crown *= 1.-.74*smoothstep(.81+seed*.07,.985,t);
  if (abs(x)>crown || t>.947+heightRatio) discard;
  float skyLight = (.72+.24*needle+.42*(1.-t))*(1.17-.33*grove);
  vec3 pine = mix(vec3(.035,.076,.095),vec3(.099,.149,.137),seed);
  pine += vec3(.041,.042,.02)*smoothstep(.85,1.,seed);
  pine += vec3(.13,.16,.20)*winter*max(0.,branches-t*.6);
  vec3 haze = mix(vec3(.235,.321,.392),vec3(.415,.482,.519),winter);
  float depth = smoothstep(1500.,6540.,dist);
  vec3 base = mix(pine*skyLight,haze,.077+.43*depth*depth);
  base = mix(base,vec3(.437,.478,.54),.46*smoothstep(5210.,6680.,dist));
  frag=vec4(base*(1.-.46*night),mirror>0. ? 1. : 0.);
}
