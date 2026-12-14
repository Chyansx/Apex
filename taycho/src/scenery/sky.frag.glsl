in vec2 uv;
out vec4 frag;

// Two cloud decks of different thickness. Their angular scale diminishes
// toward the horizon. Distortion is in ray space, including in the lake.
vec2 cirrus(vec2 ray) {
  vec2 p = ray / (ray.y+.092);
  p.y += .036*p.x+.0015*p.x*p.x;
  float base = multi(p*vec2(1.65,9.) + vec2(8.,2.));
  float shape = multi(p*vec2(3.7,19.)+vec2(.65*base,.94*base));
  vec2 streaks = p*vec2(6.5,79.)+vec2(base+shape,2.*shape+base*1.4);
  float threads = multi(streaks);
  float deck = smoothstep(.42,.71,base*.38+shape*.46+threads*.16);
  return vec2(deck,threads*.72+shape*.28);
}
// Aperture-sized lights with subcell offsets and a sparse layer of larger
// nearby stars. Seed each layer independently to avoid visible grid lines.
vec3 stars(vec2 coord, float density, float bright) {
  vec2 bin = floor(coord);
  float mass = randomValue(bin+vec2(13.8,71.2));
  if (mass < 1.-density) return vec3(0.);
  vec2 jitter = vec2(randomValue(bin.yx+4.27),randomValue(bin+3.42));
  vec2 delta = fract(coord) - mix(vec2(.19),vec2(.81),jitter);
  float size = (mass-(1.-density))/density;
  float radius = mix(.058,.19,size*size);
  float spot = dot(delta,delta)/(radius*radius);
  float point = (exp(-spot*2.) + .07*exp(-spot*.29))*(.26+.84*size);
  vec3 tint = mix(vec3(.697,.824,1.),vec3(1.,.914,.734),randomValue(bin+vec2(55.3,22.6)));
  return tint*point*bright;
}

void main() {
  vec2 ray = (uv*2.-vec2(1.,1.+projection.z))*projection.xy;
  float el = abs(ray.y);
  float height = el / projection.y;
  float glow = exp(-3.7*length(vec2(ray.x+.29,el*1.28)));
  vec3 color = mix(vec3(.98,.704,.588),vec3(.994,.805,.737),smoothstep(.04,.395,height));
  color = mix(color,vec3(.521,.673,.849),smoothstep(.35,.963,height));
  color = mix(color,vec3(.121,.25,.449),smoothstep(.774,1.4,height));
  color += vec3(.166,.11,.033) * glow;
  vec2 cloud = cirrus(vec2(ray.x,el));
  float strength = smoothstep(.16,.39,height)*(1.-smoothstep(.81,1.35,height));
  float wisps = cloud.x*(.28+.54*strength);
  float light = smoothstep(.25,.77,cloud.y);
  vec3 skyBlue = vec3(.884,.909,.98);
  vec3 warm = mix(vec3(.76,.593,.624),vec3(1.1,.862,.758),light);
  vec3 vapor = mix(warm,skyBlue,smoothstep(.44,1.04,height));
  color = mix(color,vapor,wisps*(.43+.35*light));
  if (winter > .5) {
    color = mix(vec3(.881,.935,.99),vec3(.148,.412,.72),smoothstep(.10,1.32,height));
    color = mix(color,vec3(.993,.984,.981),cloud.x*(.57+.23*light));
  }
  if (night > .5) {
    color = mix(vec3(.405,.387,.538),vec3(.024,.055,.14),smoothstep(.06,1.24,height));
    vec2 space = vec2(ray.x+.69*el-.32,el);
    float dust = multi(space*12.8);
    float veil = multi(space*57.+dust*1.38);
    float galaxy = exp(-abs(space.x+.052*(dust-.42))*14.)*(.049+.40*dust*veil);
    color += galaxy*vec3(.664,.609,.792)+.021*(veil-.44);
    vec2 field = vec2(ray.x,el);
    vec3 points = stars(field*412.,.093,.82) + stars(field*175.+3.37,.046,1.08)
                  + stars(field*680.+4.151,.17,.38);
    color += points*smoothstep(.24,.65,height)*(1.-.67*wisps);
    color += wisps*vec3(.083,.058,.08);
  }
  // Alpha encodes which side of the lake we shade in the final pass.
  frag=vec4(color,ray.y>0. ? 1. : 0.);
}
