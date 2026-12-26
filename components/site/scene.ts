/**
 * A small WebGL2 renderer for one generated landscape. No place is shown: the terrain is a sum of sines,
 * so the same functions can run here (for labels) and on the GPU (for everything else).
 */
export type State = Record<string, number>
export const BASE: State = {
  hx: 1.25, hy: 1, r: 0.05, amp: 0.62, thick: 0.2, bias: 0, // slab
  classH: 0, heat: 0, hyps: 0, map: 0, cover: 0, scan: 2, beam: 0, sep: 0, bar: 0, phone: 0, route: 0, track: 0, // content
  tree: 0, plots: 0, loss: 0, deg: 0, emit: 0, // forest study
  yaw: 0, pitch: 0.7, dist: 5.9, ty: 0,
}
type V2 = [number, number]
const warp = ([x, y]: V2): V2 => { const a = x * 2.1, b = y * 2.1; return [a + 0.45 * Math.sin(b * 1.15 + 1.3), b + 0.45 * Math.sin(a * 1.15 + 4.1)] }
export const elev = (q: V2) => { const [x, y] = warp(q); return 0.5 + 0.24 * Math.sin(x * 1.1 + 0.4) * Math.cos(y * 0.9 - 0.5) + 0.13 * Math.sin(x * 2.1 - y * 1.4 + 2) + 0.05 * Math.sin(x * 3.7 + y * 3.1) }
export const wood = (q: V2, bias = 0) => { const [x, y] = warp(q); return 0.5 * Math.sin(x * 1.6 + 1) + 0.5 * Math.sin(y * 1.9 - x * 0.7) + bias }
const best = (f: (q: V2) => number, x0 = -1, x1 = 1) => {
  let b: V2 = [0, 0], v = -Infinity
  for (let x = x0; x <= x1; x += 0.05) for (let y = -0.75; y <= 0.75; y += 0.05) { const k = f([x, y]); if (k > v) { v = k; b = [x, y] } }
  return b
}
const BIAS = 0.42
export const at = {
  water: best((q) => -elev(q)),
  forest: best((q) => (elev(q) > 0.36 ? wood(q) : -9)),
  crop: best((q) => (elev(q) > 0.36 ? -wood(q) : -9)),
  peak: [0.35, 0.2] as V2,
  loss: best((q) => (elev(q) > 0.42 ? wood(q, BIAS) - Math.hypot(q[0] + 0.45, q[1] + 0.1) : -9), -0.9, 0),
  deg: best((q) => (elev(q) > 0.42 ? wood(q, BIAS) - 2 * Math.hypot(q[0] - 0.62, q[1] + 0.3) : -9), 0.25, 1),
}
export const forestBias = BIAS
const plots: V2[] = []
for (let i = 0; i < 400 && plots.length < 6; i++) {
  const q: V2 = [Math.sin(i * 12.9898) * 1.05, Math.sin(i * 78.233 + 1) * 0.8]
  if (elev(q) > 0.4 && wood(q, BIAS) > 0.35 && plots.every((p) => Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.44)) plots.push(q)
}
while (plots.length < 6) plots.push([9, 9])
export const plotAt = plots[0]

const COMMON = `#version 300 es
precision highp float;
uniform vec2 uHalf; uniform float uR,uAmp,uBias,uClassH,uHeat,uEmit; uniform vec4 uChange;
vec2 wp(vec2 q){vec2 p=q*2.1;return p+.45*sin(p.yx*1.15+vec2(1.3,4.1));}
float elev(vec2 q){vec2 p=wp(q);return .5+.24*sin(p.x*1.1+.4)*cos(p.y*.9-.5)+.13*sin(p.x*2.1-p.y*1.4+2.)+.05*sin(p.x*3.7+p.y*3.1);}
float wood(vec2 q){vec2 p=wp(q);return .5*sin(p.x*1.6+1.)+.5*sin(p.y*1.9-p.x*.7)+uBias;}
float water(vec2 q){return 1.-smoothstep(.315,.335,elev(q));}
float dens(vec2 q){vec2 a=q-vec2(.35,.2),b=q-vec2(-.55,-.35),c=q-vec2(-.3,.62);return exp(-dot(a,a)*5.)+.68*exp(-dot(b,b)*7.)+.42*exp(-dot(c,c)*9.);}
float blob(vec2 q,vec2 c,float r){return smoothstep(0.,.05,r-length(q-c+.06*sin(q.yx*8.+c*9.)));}
float inWood(vec2 q){return smoothstep(.03,.07,wood(q))*(1.-water(q));}
float lossAt(vec2 q){return blob(q,uChange.xy,.42)*inWood(q);}
float degAt(vec2 q){return blob(q,uChange.zw,.42)*inWood(q)*(1.-lossAt(q));}
float H(vec2 q){
  float e=max(elev(q),.31), l=.42+.3*smoothstep(-.06,.18,wood(q)); l=mix(l,.18,1.-smoothstep(.27,.40,elev(q)));
  float h=mix(mix(e,l,uClassH),.12+dens(q)*.95,uHeat);
  return uAmp*(h-.3)+(uEmit>0.?uEmit*(lossAt(q)*.5+degAt(q)*.2):0.);
}
vec2 rr(vec2 p){vec2 s=sign(p),a=abs(p),c=(a-(uHalf-uR))/uR;if(c.x>0.&&c.y>0.){c*=max(c.x,c.y)/max(length(c),1e-4);a=uHalf-uR+c*uR;}return a*s;}
const vec3 L=normalize(vec3(-.55,.78,-.32));
`
const TV = COMMON + `
in vec3 aP; uniform mat4 uM; uniform float uY,uThick; out vec2 q; out float vS; out vec3 vW;
void main(){q=rr(aP.xy*uHalf);vS=aP.z;float y=aP.z>.75?-uThick:H(q);vW=vec3(q.x,y+uY,-q.y);gl_Position=uM*vec4(vW,1.);}`
const TF = COMMON + `
in vec2 q; in float vS; in vec3 vW; out vec4 o;
uniform float uLayer,uAlpha,uCover,uScan,uBeam,uHyps,uMap,uBar,uPhone,uRoute,uTrack,uPlots,uLoss,uDeg,uTree; uniform vec2 uP[6];
const vec3 INK=vec3(.071,.125,.114),PINE=vec3(.125,.33,.267),SAGE=vec3(.60,.735,.655),CROP=vec3(.90,.875,.70),SEA=vec3(.18,.42,.47),PALE=vec3(.90,.93,.915),TAPE=vec3(1.,.353,.122),PEACH=vec3(1.,.77,.65);
float line(float v,float w){float f=fwidth(v);float d=abs(fract(v-.5)-.5);return 1.-smoothstep(f*w,f*(w+1.),d);}
vec3 landcover(vec2 q){float w=wood(q),e=elev(q),f=fwidth(w)*.8,g=fwidth(e)*.8;vec3 c=mix(CROP,SAGE,smoothstep(-.42-f,-.42+f,w));c=mix(c,PINE,smoothstep(.06-f,.06+f,w));return mix(SEA,c,smoothstep(.325-g,.325+g,e));}
vec2 street(vec2 q){return q*2.7+.22*sin(q.yx*2.3+vec2(.4,1.7));}
float seg(vec2 p,vec2 a,vec2 b,float len0,float shown){float L=length(b-a);float m=clamp((shown-len0)/L,0.,1.);if(m<=0.)return 9.;vec2 d=b-a,pa=p-a;return length(pa-d*clamp(dot(pa,d)/dot(d,d),0.,m));}
float route(vec2 w,float t){t*=8.;float d=9.;d=min(d,seg(w,vec2(-2,-2),vec2(-1,-2),0.,t));d=min(d,seg(w,vec2(-1,-2),vec2(-1,-1),1.,t));d=min(d,seg(w,vec2(-1,-1),vec2(0,-1),2.,t));d=min(d,seg(w,vec2(0,-1),vec2(0,0),3.,t));d=min(d,seg(w,vec2(0,0),vec2(2,0),4.,t));d=min(d,seg(w,vec2(2,0),vec2(2,1),6.,t));d=min(d,seg(w,vec2(2,1),vec2(3,1),7.,t));return d;}
float tx(float y){return .17*sin(y*4.4+.6)+.05*sin(y*9.);}
float fill(float d,float r){float f=fwidth(d);return 1.-smoothstep(r-f,r+f,d);}
vec3 mapStyle(vec2 q){
  vec2 w=street(q);vec3 c=vec3(.945,.955,.94);
  c=mix(c,vec3(.77,.865,.79),smoothstep(.2,.22,wood(q)));c=mix(c,vec3(.62,.80,.82),water(q));
  vec2 f=fwidth(w),d2=abs(fract(w*2.-.5)-.5)/2.,d1=abs(fract(w-.5)-.5);
  float mn=max(1.-smoothstep(.018,.018+f.x,d2.x),1.-smoothstep(.018,.018+f.y,d2.y));
  float cs=max(1.-smoothstep(.062,.062+f.x,d1.x),1.-smoothstep(.062,.062+f.y,d1.y));
  float mj=max(1.-smoothstep(.045,.045+f.x,d1.x),1.-smoothstep(.045,.045+f.y,d1.y));
  c=mix(c,vec3(.80,.845,.825),mn);c=mix(c,vec3(.70,.76,.735),cs);c=mix(c,vec3(1.),mj);
  float r=route(w,uRoute);c=mix(c,vec3(1.),fill(r,.10)*step(.001,uRoute));c=mix(c,TAPE,fill(r,.068)*step(.001,uRoute));
  if(uTrack>0.){float ye=mix(-.8,.52,uTrack),y=clamp(q.y,-.8,ye);float d=length(q-vec2(tx(y),y))*.86;c=mix(c,vec3(1.),fill(d,.036));c=mix(c,TAPE,fill(d,.023));
    float p=length(q-vec2(tx(ye),ye));c=mix(c,TAPE,fill(p,.15)*.22);c=mix(c,vec3(1.),fill(p,.062));c=mix(c,INK,fill(p,.042));}
  return c;
}
void main(){
  float e=elev(q);vec3 c;float a=uAlpha;
  vec2 ed=abs(q)-(uHalf-uR);float box=length(max(ed,0.))+min(max(ed.x,ed.y),0.)-uR;
  if(uLayer<.5){
    vec3 raw=mix(vec3(.74,.80,.77),vec3(.95,.965,.95),smoothstep(.3,.85,e));raw=mix(raw,vec3(.58,.68,.66),water(q));raw=mix(raw,INK,line(e*15.,.35)*.35);
    vec3 lc=landcover(q);
    c=mix(raw,lc,uCover*(1.-smoothstep(uScan-.004,uScan+.004,q.x)));
    c=mix(c,TAPE,uBeam*(1.-smoothstep(.006,.014,abs(q.x-uScan))));
    if(uHeat>0.){float d=dens(q);vec3 h=mix(vec3(.93,.95,.935),PEACH,smoothstep(.12,.5,d));h=mix(h,TAPE,smoothstep(.45,.95,d));h=mix(h,INK,line(d*11.,.4)*.5);c=mix(c,h,uHeat);}
    if(uHyps>0.){vec3 h=mix(PINE,SAGE,smoothstep(.3,.55,e));h=mix(h,vec3(.96,.93,.84),smoothstep(.55,.85,e));h=mix(h,INK,line(e*18.,.3)*.45);c=mix(c,h,uHyps);}
    if(uTree>0.){vec3 g=mix(vec3(.80,.85,.76),vec3(.36,.52,.42),inWood(q));g=mix(g,vec3(.55,.70,.70),water(q));c=mix(g,c,uCover);
      c=mix(c,TAPE,lossAt(q)*uLoss);c=mix(c,PEACH,degAt(q)*uDeg);
      if(uPlots>0.)for(int i=0;i<6;i++){float d=length(q-uP[i]);c=mix(c,vec3(1.),fill(d,.13)*uPlots*.45);c=mix(c,TAPE,(fill(d,.142)-fill(d,.112))*uPlots);}
    }
    if(uMap>0.)c=mix(c,mapStyle(q),uMap);
    if(uBar>0.){float b=smoothstep(uHalf.y-.151,uHalf.y-.149,q.y);vec3 t=vec3(1.);vec2 k=q-vec2(-uHalf.x+.1,uHalf.y-.075);
      t=mix(t,TAPE,fill(length(k),.02));t=mix(t,vec3(.72,.78,.75),max(fill(length(k-vec2(.065,0.)),.02),fill(length(k-vec2(.13,0.)),.02)));
      vec2 u=abs(q-vec2(.1,uHalf.y-.075))-vec2(uHalf.x*.62,.035);t=mix(t,vec3(.91,.935,.92),1.-smoothstep(0.,.006,max(u.x,u.y)));c=mix(c,t,b*uBar);}
    if(uPhone>0.){c=mix(c,INK,smoothstep(-.052,-.046,box)*uPhone);vec2 n=q-vec2(0.,uHalf.y-.1);n.x=max(abs(n.x)-.07,0.);c=mix(c,INK,fill(length(n),.022)*uPhone);}
  }else if(uLayer<1.5){c=landcover(q);}
  else if(uLayer<2.5){vec2 w=street(q),f=fwidth(w),d=abs(fract(w-.5)-.5),d2=abs(fract(w*2.-.5)-.5)/2.;float m=max(1.-smoothstep(.03,.03+f.x,d.x),1.-smoothstep(.03,.03+f.y,d.y)),n=max(1.-smoothstep(.008,.008+f.x,d2.x),1.-smoothstep(.008,.008+f.y,d2.y));c=mix(vec3(.93,.955,.94),INK,max(m,n*.6));a*=.9;}
  else{vec2 g=q*5.5,id=floor(g);vec2 j=vec2(sin(id.x*7.3+id.y*3.1),sin(id.x*2.7+id.y*9.2))*.27;float k=fract(sin(id.x*3.17+id.y*5.71)*43.7);float d=length(g-id-.5-j);c=mix(vec3(.98),k>.68?TAPE:INK,fill(d,.13+.07*k)*step(.22,k));a*=.9;}
  if(vS>.25){c=mix(vec3(.50,.59,.555),vec3(.33,.42,.39),smoothstep(.0,.18,-(vW.y)));c*=.9+.1*step(.5,fract(vW.y*17.));c=mix(c,INK,max(uMap,0.)*.85);
    vec3 n=abs(q.x)/uHalf.x>abs(q.y)/uHalf.y?vec3(sign(q.x),0,0):vec3(0,0,-sign(q.y));c*=.78+.34*max(dot(n,L),0.);if(uLayer>.5)c=mix(c,vec3(.8,.85,.83),.7);
    if(uEmit>0.&&vW.y>.02+uAmp*(max(e,.31)-.3))c=mix(c,TAPE*.85,lossAt(q));
  }else{
    float s=.007,h=H(q);vec3 n=normalize(vec3(H(q-vec2(s,0))-H(q+vec2(s,0)),2.*s,H(q+vec2(0,s))-H(q-vec2(0,s))));
    float sh=0.;if(uAmp>.02)for(int i=1;i<8;i++){float t=float(i)*float(i)*.012;vec2 p=q+vec2(L.x,-L.z)*t;if(any(greaterThan(abs(p),uHalf)))break;sh=max(sh,smoothstep(0.,.05,H(p)-h-L.y*t));}
    float lit=.60+.50*max(dot(n,L),0.)*(1.-sh*.75);c*=mix(lit,1.,uMap*(1.-uAmp));
  }
  o=vec4(c*a,a);
}`
const CV = COMMON + `
in vec3 aV; in vec3 aN; in vec3 aI; uniform mat4 uM; uniform float uTree,uLoss,uDeg,uPlots; uniform vec2 uP[6]; out vec3 n; out float k; out float y;
void main(){vec2 q=aI.xy;float r=aI.z,r2=fract(r*17.31);float s=.062*(.65+.75*r)*uTree*step(.5,inWood(q))*step(.12,abs(wood(q)));
  s*=1.-smoothstep(0.,1.,clamp(uLoss*1.6-r2*.6,0.,1.))*step(.5,lossAt(q));s*=1.-smoothstep(0.,1.,clamp(uDeg*1.6-r2*.6,0.,1.))*step(.5,degAt(q))*step(r,.74);s*=1.-.3*uDeg*degAt(q);
  for(int i=0;i<6;i++){float d=length(q-uP[i]);s*=1.-uPlots*(d<.1?.35:(d<.21?1.:0.));}
  n=aN;k=r2;y=aV.y;gl_Position=uM*vec4(vec3(q.x,H(q)-.004,-q.y)+aV*s*vec3(1.,2.5+r2,1.),s>0.?1.:0.);if(s<=0.)gl_Position=vec4(2.,2.,2.,1.);}`
const CF = COMMON + `
in vec3 n; in float k; in float y; out vec4 o;
void main(){vec3 c=mix(vec3(.10,.29,.225),vec3(.27,.47,.345),k);c*=(.55+.75*max(dot(normalize(n),L),0.))*(.72+.4*y);o=vec4(c,1.);}`
const SV = `#version 300 es
precision highp float;in vec2 aQ;uniform mat4 uM;uniform vec2 uHalf;uniform float uY,uScan,uMode;out vec2 p;out float t;
void main(){if(uMode<.5){p=aQ*(uHalf+.7);t=0.;gl_Position=uM*vec4(p.x+.12,uY,-p.y+.1,1.);}else{t=aQ.y*.5+.5;p=aQ;gl_Position=uM*vec4(uScan,mix(1.55,.12,t),-aQ.x*uHalf.y*t,1.);}}`
const SF = `#version 300 es
precision highp float;in vec2 p;in float t;uniform vec2 uHalf;uniform float uMode,uA;out vec4 o;
void main(){if(uMode<.5){vec2 e=abs(p)-uHalf+.12;float d=length(max(e,0.))+min(max(e.x,e.y),0.)-.12;float a=uA*(1.-smoothstep(-.25,.5,d));a*=a>0.?1.:0.;o=vec4(vec3(.03,.08,.07)*a,a);}else{float a=uA*(.10+.34*t*t);o=vec4(vec3(1.,.353,.122)*a,a);}}`

const mul = (a: number[], b: number[]) => Array.from({ length: 16 }, (_, i) => { const c = i >> 2, r = i & 3; return a[r] * b[c * 4] + a[r + 4] * b[c * 4 + 1] + a[r + 8] * b[c * 4 + 2] + a[r + 12] * b[c * 4 + 3] })
const NG = 256

export class Scene {
  gl: WebGL2RenderingContext
  m: number[] = []
  private T: WebGLProgram; private C?: WebGLProgram; private S: WebGLProgram
  private grid: WebGLVertexArrayObject; private quad: WebGLVertexArrayObject; private trees?: WebGLVertexArrayObject
  private count = 0; private nTree = 0; private nVert = 0
  private loc = new Map<WebGLProgram, Map<string, WebGLUniformLocation | null>>()
  constructor(private c: HTMLCanvasElement, withTrees: boolean) {
    const gl = c.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true })
    if (!gl) throw new Error('WebGL2 is not available')
    this.gl = gl
    this.T = this.prog(TV, TF, ['aP']); this.S = this.prog(SV, SF, ['aQ'])
    const P: number[] = [], I: number[] = [], n = NG
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) P.push((i / n) * 2 - 1, (j / n) * 2 - 1, 0)
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; I.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1) }
    const ring: V2[] = []
    for (let i = 0; i < n; i++) ring.push([(i / n) * 2 - 1, -1])
    for (let i = 0; i < n; i++) ring.push([1, (i / n) * 2 - 1])
    for (let i = 0; i < n; i++) ring.push([1 - (i / n) * 2, 1])
    for (let i = 0; i <= n; i++) ring.push([-1, 1 - (i / n) * 2])
    const o = P.length / 3
    ring.forEach(([x, y]) => P.push(x, y, 0.5, x, y, 1))
    for (let i = 0; i < ring.length - 1; i++) { const a = o + i * 2; I.push(a, a + 1, a + 2, a + 2, a + 1, a + 3) }
    this.count = I.length
    this.grid = this.vao(() => { this.buf(P, 0, 3); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(I), gl.STATIC_DRAW) })
    this.quad = this.vao(() => this.buf([-1, -1, 1, -1, -1, 1, 1, 1], 0, 2))
    if (withTrees) {
      this.C = this.prog(CV, CF, ['aV', 'aN', 'aI'])
      const V: number[] = [], N: number[] = [], Q: number[] = [], K = 7
      for (const [r, y0, y1] of [[1, 0.12, 0.68], [0.7, 0.45, 1]]) for (let i = 0; i < K; i++) {
        const a = (i / K) * 6.2832, b = ((i + 1) / K) * 6.2832, m = (a + b) / 2
        V.push(Math.cos(a) * r, y0, Math.sin(a) * r, 0, y1, 0, Math.cos(b) * r, y0, Math.sin(b) * r)
        for (let t = 0; t < 3; t++) N.push(Math.cos(m) * 0.85, 0.5, Math.sin(m) * 0.85)
      }
      const h = (i: number) => { const s = Math.sin(i * 127.1) * 43758.5453; return s - Math.floor(s) }
      const nx = 74, ny = 60
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const k = j * nx + i; Q.push(((i + 0.1 + h(k) * 0.8) / nx * 2 - 1) * 1.22, ((j + 0.1 + h(k + 0.5) * 0.8) / ny * 2 - 1) * 0.97, h(k + 0.25)) }
      this.nVert = V.length / 3; this.nTree = Q.length / 3
      this.trees = this.vao(() => { this.buf(V, 0, 3); this.buf(N, 1, 3); this.buf(Q, 2, 3); gl.vertexAttribDivisor(2, 1) })
    }
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  }
  private prog(v: string, f: string, attrs: string[]) {
    const gl = this.gl, p = gl.createProgram()!
    for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]] as const) { const h = gl.createShader(t)!; gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(h) ?? 'shader'); gl.attachShader(p, h) }
    attrs.forEach((a, i) => gl.bindAttribLocation(p, i, a)); gl.linkProgram(p)
    if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p) ?? 'link')
    this.loc.set(p, new Map()); return p
  }
  private vao(f: () => void) { const v = this.gl.createVertexArray()!; this.gl.bindVertexArray(v); f(); this.gl.bindVertexArray(null); return v }
  private buf(d: number[], i: number, n: number) { const gl = this.gl; gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 0, 0) }
  private u(p: WebGLProgram, o: Record<string, number | number[]>) {
    const gl = this.gl, m = this.loc.get(p)!
    for (const k in o) {
      if (!m.has(k)) m.set(k, gl.getUniformLocation(p, k))
      const l = m.get(k)!, v = o[k]; if (!l) continue
      if (typeof v === 'number') gl.uniform1f(l, v); else if (v.length === 16) gl.uniformMatrix4fv(l, false, v); else if (v.length === 2 || v.length === 12) gl.uniform2fv(l, v); else gl.uniform4fv(l, v)
    }
  }
  height(q: V2, s: State) {
    const e = Math.max(elev(q), 0.31), w = wood(q, s.bias), l = elev(q) < 0.33 ? 0.18 : w > 0.06 ? 0.72 : 0.42
    const g = (a: number, b: number, k: number, m: number) => m * Math.exp(-((q[0] - a) ** 2 + (q[1] - b) ** 2) * k)
    const d = 0.12 + (g(0.35, 0.2, 5, 1) + g(-0.55, -0.35, 7, 0.68) + g(-0.3, 0.62, 9, 0.42)) * 0.95
    const h = (e + (l - e) * s.classH); return s.amp * (h + (d - h) * s.heat - 0.3)
  }
  /** Screen position (0..1) of a point on the landscape. */
  project(q: V2, y: number): V2 { const m = this.m, v = [q[0], y, -q[1], 1], f = (r: number) => m[r] * v[0] + m[r + 4] * v[1] + m[r + 8] * v[2] + m[r + 12]; const w = f(3); return [(f(0) / w) * 0.5 + 0.5, 0.5 - (f(1) / w) * 0.5] }
  render(s: State, wide: boolean) {
    const gl = this.gl, { c } = this, asp = c.width / c.height
    const D = s.dist * (wide ? Math.max(1, 1.5 / asp) : Math.max(2, 1.16 / asp)), cy = Math.cos(s.yaw), sy = Math.sin(s.yaw), cp = Math.cos(s.pitch), sp = Math.sin(s.pitch)
    const R = [cy, sp * sy, -cp * sy, 0, 0, cp, sp, 0, sy, -sp * cy, cp * cy, 0, 0, 0, 0, 1]
    const T = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, -s.ty, 0, 1]
    const V = mul(R, T); V[14] -= D
    const f = 1 / Math.tan(0.262), n = 0.5, z = 40, sx = wide ? -0.4 : 0, sv = wide ? -0.07 : -0.4
    this.m = mul([f / asp, 0, 0, 0, 0, f, 0, 0, sx, sv, (z + n) / (n - z), -1, 0, 0, (2 * z * n) / (n - z), 0], V)
    gl.viewport(0, 0, c.width, c.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    const half = [s.hx, s.hy], chg = [...at.loss, ...at.deg]
    const shared = { uM: this.m, uHalf: half, uR: s.r, uAmp: s.amp, uBias: s.bias, uClassH: s.classH, uHeat: s.heat, uEmit: s.emit, uChange: chg }
    gl.useProgram(this.S); gl.bindVertexArray(this.quad); gl.depthMask(false)
    this.u(this.S, { uM: this.m, uHalf: half, uY: -s.thick - 0.012, uMode: 0, uA: 0.42 }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.depthMask(true)
    gl.useProgram(this.T); gl.bindVertexArray(this.grid)
    this.u(this.T, { ...shared, uP: plots.flat(), uCover: s.cover, uScan: s.scan, uBeam: s.beam, uHyps: s.hyps, uMap: s.map, uBar: s.bar, uPhone: s.phone, uRoute: s.route, uTrack: s.track, uPlots: s.plots, uLoss: s.loss, uDeg: s.deg, uTree: s.tree })
    for (let i = 0; i < 4; i++) {
      const a = i ? Math.min(1, Math.max(0, s.sep * 5 - 0.2 * i)) : 1
      if (a <= 0) continue
      this.u(this.T, { uLayer: i, uAlpha: a, uY: i * s.sep, uThick: i ? 0.012 : s.thick }); gl.drawElements(gl.TRIANGLES, this.count, gl.UNSIGNED_INT, 0)
    }
    if (this.C && this.trees && s.tree > 0) { gl.useProgram(this.C); this.u(this.C, { ...shared, uTree: s.tree, uLoss: s.loss, uDeg: s.deg, uPlots: s.plots, uP: plots.flat() }); gl.bindVertexArray(this.trees); gl.drawArraysInstanced(gl.TRIANGLES, 0, this.nVert, this.nTree) }
    if (s.beam > 0.01) { gl.useProgram(this.S); gl.bindVertexArray(this.quad); gl.depthMask(false); this.u(this.S, { uMode: 1, uA: s.beam, uScan: s.scan }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.depthMask(true) }
    gl.bindVertexArray(null)
  }
  dispose() { this.gl.getExtension('WEBGL_lose_context')?.loseContext() }
}
