in vec2 uv;
out vec4 frag;
uniform sampler2D view;

// The reflection pass stores zero in alpha. This keeps the waterline tied to
// the actual shore even where the hills and the treetops overlap the horizon.
void main(){
  float horizon = (1.+projection.z)*.5;
  float dy = horizon - uv.y;
  vec4 frame = texture(view,uv);
  vec3 c = frame.rgb;
  if (dy > 0. && frame.a < .5) {
    float v = max(.001,dy);
    float distanceScale = v / (v+.155);
    float perspective = log(1.+dy*27.)*.31;
    vec2 p = vec2((uv.x-.5)*projection.x*2.,perspective);
    float wave = multi(p * vec2(9.,57.));
    float ripple = noise(p * vec2(102.,633.) + wave*1.33);
    float crest = noise(p * vec2(40.,192.)+wave*.45);
    float lightWind = multi(p*vec2(7.,11.));
    float gust = smoothstep(.28,.66,lightWind)*.85+.23;
    float slope = (.35*(wave-.5)+.32*(ripple-.5)+.76*(crest-.5))*gust;
    vec2 offset = vec2((ripple-.5)*.0019,(slope+.22*(wave-.5))*.021)*distanceScale;
    float blur = min(.003,(.08+distanceScale*1.47)*gust/resolution.y);
    vec2 tap = uv+offset;
    vec3 reflected = texture(view,tap).rgb*.48
                   + texture(view,tap+vec2(.00042,blur)).rgb*.26
                   + texture(view,tap-vec2(.00042,blur)).rgb*.26;
    // Schlick reflectance for a water surface, softened for a rough lake.
    float incidence = clamp(2.*projection.y*v+slope*.031,0.,1.);
    float fresnel = .021+.979*pow(1.-incidence,5.);
    vec3 deep = mix(vec3(.049,.19,.249),vec3(.018,.04,.086),night);
    c = mix(deep,reflected*(.96+.04*fresnel),.61+.35*fresnel);
    c += ((ripple-.5)*.058+(wave-.48)*.045+(crest-.46)*.033)*(.69-.31*night)*gust;
    if (winter>.5) c *= vec3(.86,1.01,1.026);
  }
  vec2 p = uv-.5;
  c *= (1.-.27*dot(p,p));
  c = (c-.42)*1.043+.42;
  c += (randomValue(gl_FragCoord.xy)-.5)*.011;
  frag = vec4(c,1.);
}
