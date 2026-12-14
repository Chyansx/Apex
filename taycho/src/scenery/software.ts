import { camera } from "./camera.ts"
import { buildMesh } from "./mesh.ts"
import type { Wallpaper } from "../wallpaper.ts"

const mix = (a:number,b:number,t:number) => a+(b-a)*t
const saturate = (n:number) => Math.min(1,Math.max(0,n))
const smooth = (n:number) => n*n*(3-2*n)
const fade = (lo:number,hi:number,n:number) => smooth(saturate((n-lo)/(hi-lo)))
function random(x:number, y:number) {
  let k = Math.imul(x,14302337)^Math.imul(y,393241)
  k = Math.imul(k^(k>>>15),0x53b3ab65)
  k = Math.imul(k^(k>>>11),0x9e3779b9)
  return ((k^(k>>>16))>>>0)/4294967296
}
function noise(x:number, y:number) {
  const u = Math.floor(x), v = Math.floor(y)
  const s = smooth(x-u)
  return mix(mix(random(u,v),random(u+1,v),s),mix(random(u,v+1),random(u+1,v+1),s),smooth(y-v))
}
function ridge(x:number,y:number) {
  return .58*noise(x,y)+.28*noise(1.7*x-y,x+1.7*y)+.14*noise(3*x+2.8*y,3*y-2.8*x)
}

// A column renderer for browsers without WebGL 2. Project successive elevation
// samples along the view ray, keeping only visible vertical spans. No external
// scene or raster source is used, even while the GPU context is unavailable.
export function softwareRenderer(ctx: CanvasRenderingContext2D) {
  const {cols,rows,start,step,vertex} = buildMesh()
  return (mode:Wallpaper) => {
    const w = ctx.canvas.width, h = ctx.canvas.height
    const {spanX,spanY,center,pitch} = camera(w,h)
    const horizon = Math.floor((1-pitch)*.5*h)
    const focal = h/(2*spanY)
    const night = mode === "night"
    const winter = mode === "snow"
    const frame = ctx.createImageData(w,h)
    const pixels = frame.data
    const shore = new Int32Array(w)
    const columnColors = new Uint8ClampedArray(h*3)
    const pixel = (i:number,r:number,g:number,b:number) => {
      const j = i*4
      pixels[j]=r
      pixels[j+1]=g
      pixels[j+2]=b
      pixels[j+3]=255
    }

    for (let x=0; x<w; x++) {
      const ray = (2*(x+.5)/w-1)*spanX
      let top = horizon, bottom = horizon
      let first = true
      for (let j=0; j<rows; j++) {
        const z = start+j*step
        const column = (ray+center)*z/step + (cols>>1)
        const left = Math.floor(column)
        if (left < 0 || left+1>=cols) break
        const i = (j*cols+left)*5
        const t = column-left
        const elevation = mix(vertex[i]!,vertex[i+5]!,t)
        if (elevation < .23) continue
        const scale = focal/z
        const base = horizon+24*scale
        if (first) {
          top = Math.round(base)
          bottom = top
          shore[x] = top
          first = false
        }
        const near = z < 5900
        const level = near && elevation > 2 ? 5+random(x,j)*11+4*Math.sin(x*.045):0
        const crest = Math.max(0,Math.floor(base-(elevation+level)*scale))
        const reflected = Math.min(h,Math.ceil(base+(elevation+level)*scale))
        if (crest >= top && reflected <= bottom) continue
        const dx = mix(vertex[i+1]!,vertex[i+6]!,t)
        const dz = mix(vertex[i+2]!,vertex[i+7]!,t)
        const ny = 1/Math.sqrt(1+dx*dx+dz*dz)
        const sky = mix(vertex[i+4]!,vertex[i+9]!,t)
        const beam = mix(vertex[i+3]!,vertex[i+8]!,t)
        const dot = (.89*dx+.456*dz+.164)*ny
        const up = Math.max(top-crest,0)
        const down = Math.max(reflected-bottom,0)
        for (let k=0; k<up+down; k++) {
          const y = k < up ? crest+k : bottom+k-up
          const alt = Math.abs(base-y)/scale
          const grain = random(x,Math.floor(alt*.45))
          if (near) {
            const light = (night ? .46 : 1)*(.76+.38*grain+.29*random(x,j)+.22*fade(2600,6000,z))
            pixel(y*w+x,17*light,32*light,37*light)
            continue
          }
          const a = (ray+center)*z
          const n = ridge(.017*a+z*.006,.014*alt+z*.0031)
          const texture = .72*(n-.48)+.135*(grain-.5)+.29*(noise(.06*a,.12*alt)-.49)
          const sunlit = fade(.02,.35,dot+texture)*beam*fade(510,1200,alt-a*.025)
          const snow = fade(-70,70,alt-510-(1-ny)*1560-dx*ny*130-texture*890+(winter?386:0))*fade(284,580,alt)
          const ambient = (.52+.42*sky)*(.75+.36*ny)*(1+texture*.36)
          const granite = ambient*(1+texture*.91)
          const key = saturate(dot+texture)
          let r = mix(36*granite,(103+83*key)*granite,sunlit)
          let g = mix(49*granite,(57+58*key)*granite,sunlit)
          let b = mix(65*granite,(48+53*key)*granite,sunlit)
          if (winter || night) {
            r = mix(43*granite+21*sunlit,137*ambient+93*sunlit,snow)
            g = mix(51*granite+23*sunlit,175*ambient+68*sunlit,snow)
            b = mix(72*granite+35*sunlit,213*ambient+42*sunlit,snow)
          } else {
            r = mix(r,mix(134*ambient,258,sunlit),snow)
            g = mix(g,mix(157*ambient,151+79*key,sunlit),snow)
            b = mix(b,mix(201*ambient,114+70*key,sunlit),snow)
          }
          const vapor = noise(a*.003,alt*.014+z*.00024)
          const fog = fade(3800,13600,z)*(1-fade(80,1490,alt))*(.27+.85*(1-fade(0,253+220*vapor,alt))*(.33+vapor))
          r=mix(r,174,fog)
          g=mix(g,179,fog)
          b=mix(b,200,fog)
          if (night) { r=r*.33;g=g*.45;b=b*.59 }
          pixel(y*w+x,r,g,b)
        }
        top = Math.min(top,crest)
        bottom = Math.max(bottom,reflected)
      }
      if (first) shore[x] = horizon
      for (let y=0; y<top; y++) {
        const el = (horizon-y)*2/h
        const north = fade(.32,.96,el)
        const high = fade(.78,1.4,el)
        let r = mix(mix(255,141,north),41,high)
        let g = mix(mix(205,173,north),72,high)
        let b = mix(mix(177,217,north),126,high)
        const s = ray/(el*spanY+.092)
        const v = el*spanY/(el*spanY+.092)+s*.04
        const clouds = ridge(s*2.5,v*15)
        const cloud = fade(.42,.78,clouds*.56+ridge(s*6.4+clouds,v*60+clouds)*.44)
        if (night) {
          const light = fade(.1,1.34,el)
          const seed = random(x,y)
          const star = seed > .9978 ? (seed-.9978)*79000 : 0
          const galactic = 22*clouds*Math.exp(-Math.abs(ray+.7*el*spanY-.34)*10)+star+11*cloud
          r=mix(112,4,light)+galactic
          g=mix(103,14,light)+galactic
          b=mix(138,36,light)+galactic
        } else {
          if (winter) {
            const light = fade(.08,1.31,el)
            r=mix(233,36,light)
            g=mix(244,106,light)
            b=mix(252,182,light)
          }
          const amount = cloud*(winter ? .76 : .4)
          r=mix(r,248,amount)
          g=mix(g,242,amount)
          b=mix(b,241,amount)
        }
        const grain = (random(y,x)-.5)*3
        pixel(y*w+x,r+grain,g+grain,b+grain)
      }
      // Beyond the last ridge, rays from below the plane meet the sky.
      for (let y=bottom; y<h; y++) {
        const src = Math.max(0,Math.min(top-1,2*horizon-y))
        const i = (src*w+x)*4
        pixel(y*w+x,pixels[i]!,pixels[i+1]!,pixels[i+2]!)
      }
    }
    // Sample the projected lower half before tinting, so adjacent ripples never
    // feed back into each other. No mirroring about individual islands.
    for (let x=0; x<w; x++) {
      const coast = shore[x]!
      for (let y=coast; y<h; y++) {
        const i = (y*w+x)*4
        columnColors[y*3] = pixels[i]!
        columnColors[y*3+1] = pixels[i+1]!
        columnColors[y*3+2] = pixels[i+2]!
      }
      for (let y=coast; y<h; y++) {
        const d = (y-coast)/h
        const wave = noise(x*.039,y*.46)
        const wind = ridge(x*.013,y*.074)
        const ripple = ((wave-.5)*.78+wind-.5)*Math.min(1,d*5)*h*.014
        const i = 3*Math.max(coast,Math.min(h-1,Math.round(y+ripple)))
        const tint = saturate(.065+d*.88)
        const light = (wave-.5)*7+(wind-.5)*12
        pixel(y*w+x,mix(columnColors[i]!,night?5:16,tint)+light,
          mix(columnColors[i+1]!,night?11:51,tint)+light,mix(columnColors[i+2]!,night?22:68,tint)+light)
      }
    }
    ctx.putImageData(frame,0,0)
  }
}
