in vec3 point;
in vec4 slope;
uniform vec3 sun;
uniform float mirror;
out vec4 frag;
void main() {
  if (point.y < .24) discard;
  float z = point.z;
  float h = point.y;
  // Two oblique projections break up long bands on steep faces. The smaller
  // fields perturb the lighting normal without changing the surveyed outline.
  vec2 uv = vec2(point.x + .35*z, h + .61*z);
  vec2 strata = vec2(.72*point.x-.42*z, h*.87+.27*point.x+.36*z);
  float ridge = multi(uv*.010);
  float rock = multi(uv*vec2(.044,.031)+ridge*1.55);
  float planes = multi(strata*vec2(.012,.081)+vec2(rock,.54*ridge));
  float fault = multi(vec2(.96*point.x-.19*z-.28*h,h*.41+z*.45)*vec2(.045,.025)+ridge*1.73);
  float clefts = abs(multi(uv*vec2(.061,.024) + fault*1.94)-.46);
  float cracks = multi(strata*vec2(.066,.084)+vec2(5.1,3.6));
  float grain = randomValue(floor(uv*.85));
  vec3 n = normalize(vec3(-slope.x,1.,-slope.y));
  float grade = 1. - n.y;
  float relief = (.48+grade*2.05)*smoothstep(60.,710.,h);
  float cut = (smoothstep(.23,.56,fault)-.5)*.32;
  vec3 normal = normalize(n + vec3(rock-.5+cut,planes-.48,cracks-.5-cut*.71)*relief);
  float key = clamp(dot(normal,normalize(sun))*1.23,0.,1.);
  float shade = smoothstep(.14,.92,slope.z);
  float sunlit = smoothstep(550.,1250.,h+72.*(ridge-.5) - point.x*.027);
  float ambient = (.15+.85*slope.w)*(.54+.46*normal.y);
  float grit = (cracks-.5)*.36+(rock-.48)*.37+(clefts-.11)*.51+(planes-.5)*.24+(grain-.5)*.084;
  float dust = grit + (fault-.5)*.22;
  // Wind sweeps away exposed snow. Sheltered shelves collect it lower down.
  float shelf = .34*(normal.y - n.y) + .36*(.71-slope.w);
  float snowline = 537. + (grade-shelf*.81)*1615. - n.x*125.+(ridge-.49)*391.+grit*694.+(rock-.5)*302. - winter*374.;
  float snow = smoothstep(snowline-63.,snowline+63.,h)*smoothstep(332.,612.,h);
  float forest = (1.-smoothstep(510.,800.,h+ridge*220.))*(1.-smoothstep(.17,.42,grade));
  float trees = noise(uv * vec2(.31,.126));
  vec3 pines = vec3(.068,.139,.176)*(.46+trees*.93+rock*.59+ridge*.29);
  float seam = smoothstep(.021,.122,clefts);
  vec3 stone = mix(vec3(.135,.148,.207),vec3(.253,.256,.31),.56*seam+.46*fault)*(1.+dust*1.26);
  vec3 surface = mix(stone,pines,forest)*ambient;
  float direct = shade*sunlit*smoothstep(.0,.41,key+.016);
  vec3 warm = mix(vec3(.815,.342,.272),vec3(.94,.674,.503),smoothstep(735.,1820.,h));
  vec3 granite = warm*(.37+.44*key+dust*.7+.081*seam);
  surface = mix(surface,granite,direct);
  vec3 blue = vec3(.547,.679,.849)*(.405+.57*ambient+.092*normal.y);
  vec3 alpenglow = mix(vec3(1.02,.556,.44),vec3(1.083,.938,.791),key);
  alpenglow *= .84+.146*ambient+.086*seam;
  surface = mix(surface, mix(blue,alpenglow,direct)*(.962+dust*.30),snow);
  float fissures = (1.-seam)*smoothstep(.19,.46,grade);
  surface *= (.945+.129*fault)*(1.-.28*fissures);
  surface += vec3(.021,.025,.041)*smoothstep(0.,650.,h)*(1.-snow);
  if (winter > .5) {
    vec3 ice = mix(vec3(.447,.611,.81)*(.47+.51*ambient),vec3(.93,.97,1.)*(.86+.19*key),shade*sqrt(key));
    surface = mix(mix(stone*1.3,pines,forest)*(ambient+.91*shade*key),ice*(1.+dust*.29),snow);
    surface *= 1.-fissures*.24;
  }
  if (night > .5) {
    surface = mix(stone*.5,vec3(.479,.615,.825),snow) * (.6*ambient+.42*direct);
    surface = mix(surface,pines*.48,forest);
  }
  float vapor = multi(vec2(point.x*.003+.54*ridge,h*.017+z*.00034));
  float fogTop = 235. + (vapor-.5)*440. + 81.*sin(point.x*.0022);
  float rolling = multi(vec2(point.x*.00154+z*.00045,h*.0064+.25*vapor));
  float distanceFog = (.068 + .62*smoothstep(2800.,22100.,z))*(1.-.63*smoothstep(390.,1350.,h));
  float valleyFog = (1.-smoothstep(0.,max(fogTop,30.)+210.,h)) * smoothstep(2700.,10300.,z);
  vec3 air = mix(vec3(.412,.533,.732),vec3(.172,.225,.38),night);
  vec3 mist = mix(vec3(.79,.746,.803),vec3(.277,.374,.572),night);
  vec3 color = mix(surface,air,distanceFog);
  color = mix(color,mist,valleyFog*(.16 + .46*vapor + .79*rolling));
  color += (1.-night*.85)*vec3(.1,.08,.11) * smoothstep(4500.,9310.,z) * (1.-smoothstep(0.,130.,h));
  float bank = 1.-smoothstep(4780.,6400.,z);
  vec3 ground = mix(vec3(.039,.077,.095),vec3(.156,.222,.24),trees*.53+rock*.17);
  ground = mix(ground,vec3(.19,.25,.28),.5*smoothstep(2270.,5280.,z));
  color = mix(color,ground*(1.-.46*night),bank);
  float shore = 1.-smoothstep(0.,2.,h);
  color = mix(color, mix(vec3(.099,.145,.174),vec3(.074,.104,.14),night), shore*.83);
  frag = vec4(color,mirror>0. ? 1. : 0.);
}
