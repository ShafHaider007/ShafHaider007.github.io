'use client'
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react'
import TextType from '@/components/reactbits/TextType'
import { noise, r1, region, rnd } from './geo'

/** Starts a drawing when it scrolls into view. */
function Stage({ children, label, className = '' }: { children: (on: boolean) => ReactNode; label: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, set] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { set(true); io.disconnect() } }, { threshold: 0.35 })
    io.observe(ref.current!)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`art ${on ? 'in' : ''} ${className}`} role="img" aria-label={label}>{children(on)}</div>
}
const d = (s: number) => ({ '--d': `${s}s` }) as CSSProperties

const Label = ({ x, y, children, end }: { x: number; y: number; children: string; end?: boolean }) => <text x={x} y={y} textAnchor={end ? 'end' : 'start'}>{children}</text>

const field = (s: number, k = 3) => (u: number, v: number) => noise(u * k + 7, v * k + 3, s) * 0.8 + noise(u * k * 2.2, v * k * 2.2, s + 9) * 0.2
const LAYERS = [41, 52, 67].map((s) => field(s))
const shape = (k: number, x: number, y: number, size: number) => ({ up: region(LAYERS[k], 0.61, x, y, size), down: region((u, v) => -LAYERS[k](u, v), -0.285, x, y, size) })
const SMALL = [0, 1, 2].map((k) => shape(k, 14, 34 + k * 170, 132)), BIG = [0, 1, 2].map((k) => shape(k, 270, 74, 360))
function Unccd() {
  return (
    <Stage label="Land cover, productivity and soil carbon combine into one land degradation map.">
      {() => (
        <svg viewBox="0 0 640 520">
          {['Land cover', 'Productivity', 'Soil carbon'].map((t, k) => (
            <g key={t}><Label x={14} y={24 + k * 170}>{t}</Label>
              <g className="cell" style={d(k * 0.25)}><rect x="14" y={34 + k * 170} width="132" height="132" fill="#c9d5cf" /><path d={SMALL[k].up} fill="#1f5444" fillRule="evenodd" /><path d={SMALL[k].down} fill="#ff5a1f" fillRule="evenodd" /></g>
              <path className="draw" style={d(0.8)} pathLength={1} d={`M156 ${100 + k * 170}H208V254H260`} /></g>
          ))}
          <Label x={270} y={56}>SDG 15.3.1</Label>
          <rect className="cell" style={d(1.3)} x="270" y="74" width="360" height="360" fill="#c9d5cf" />
          {BIG.map((b, k) => <path key={k} className="cell" style={d(1.6 + k * 0.2)} d={b.up} fill="#1f5444" fillRule="evenodd" />)}
          {BIG.map((b, k) => <path key={k} className="cell" style={d(2.2 + k * 0.2)} d={b.down} fill="#ff5a1f" fillRule="evenodd" />)}
          <g className="key"><rect x="270" y="456" width="14" height="14" fill="#ff5a1f" /><text x="292" y="469">Degraded</text><rect x="396" y="456" width="14" height="14" fill="#c9d5cf" /><text x="418" y="469">Stable</text><rect x="502" y="456" width="14" height="14" fill="#1f5444" /><text x="524" y="469">Improved</text></g>
        </svg>
      )}
    </Stage>
  )
}

function Nfms() {
  const iso = (n: number, y: number, s: number, k: number) => Array.from({ length: n * n }, (_, i) => {
    const u = i % n, v = Math.floor(i / n), g = 0.06, c = s / n
    const p = (a: number, b: number) => `${r1(250 + (a - b) * c)} ${r1(y + (a + b) * c * 0.5)}`
    const hot = k === 2 && u >= 1 && u <= 2 && v >= 1 && v <= 2
    return <path key={`${k}${i}`} className="cell" style={d(r1(k * 0.45 + i * 0.03))} d={`M${p(u + g, v + g)}L${p(u + 1 - g, v + g)}L${p(u + 1 - g, v + 1 - g)}L${p(u + g, v + 1 - g)}Z`} fill={hot ? '#ff5a1f' : ['#12201d', '#4d625a', '#a9b8b2'][k]} />
  })
  return (
    <Stage label="A raster is cut into a pyramid of tiles and only the visible tiles reach the browser.">
      {() => (
        <svg viewBox="0 0 640 520">
          {iso(1, 24, 92, 0)}{iso(2, 124, 150, 1)}{iso(4, 276, 226, 2)}
          <Label x={352} y={74}>Zoom 1</Label><Label x={412} y={196}>Zoom 2</Label><Label x={476} y={360}>Zoom 3</Label>
          <g className="key"><rect x="444" y="452" width="14" height="14" fill="#ff5a1f" /><text x="466" y="465">Sent to screen</text></g>
        </svg>
      )}
    </Stage>
  )
}

/** Depot and stops, ordered by nearest neighbour then improved with 2-opt. */
function solve() {
  const r = rnd(19), pts = [[320, 262]]
  while (pts.length < 17) { const p = [46 + r() * 548, 46 + r() * 428]; if (pts.every((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) > 84)) pts.push(p.map(Math.round)) }
  const D = (a: number, b: number) => Math.hypot(pts[a][0] - pts[b][0], pts[a][1] - pts[b][1])
  let o = [0]; const left = new Set(pts.map((_, i) => i).slice(1))
  while (left.size) { const l = o[o.length - 1]; const n = [...left].sort((a, b) => D(l, a) - D(l, b))[0]; o.push(n); left.delete(n) }
  o.push(0)
  for (let go = true; go;) { go = false; for (let i = 1; i < o.length - 2; i++) for (let j = i + 1; j < o.length - 1; j++) if (D(o[i - 1], o[j]) + D(o[i], o[j + 1]) < D(o[i - 1], o[i]) + D(o[j], o[j + 1]) - 0.01) { o = [...o.slice(0, i), ...o.slice(i, j + 1).reverse(), ...o.slice(j + 1)]; go = true } }
  return { pts, o }
}
const TOUR = solve()
function Mottainai() {
  return (
    <Stage label="A pickup route that starts at a depot and visits every stop in the shortest order.">
      {() => (
        <svg viewBox="0 0 640 520">
          <path className="draw thick" style={{ ...d(0.4), '--t': '2.4s' } as CSSProperties} pathLength={1} d={'M' + TOUR.o.map((i) => TOUR.pts[i].join(' ')).join('L')} />
          {TOUR.o.slice(1, -1).map((i, k) => <g key={i} className="cell" style={d(r1(0.4 + k * 0.14))}><circle cx={TOUR.pts[i][0]} cy={TOUR.pts[i][1]} r="17" fill="#12201d" /><text className="num" x={TOUR.pts[i][0]} y={TOUR.pts[i][1] + 6} textAnchor="middle">{k + 1}</text></g>)}
          <rect x="298" y="240" width="44" height="44" fill="#fff" stroke="#12201d" strokeWidth="5" /><text x="320" y="226" textAnchor="middle" className="on-orange">Depot</text>
        </svg>
      )}
    </Stage>
  )
}

/** A street lattice with heat on every edge; both routes are solved with Dijkstra. */
function city() {
  const C = 10, R = 8, id = (x: number, y: number) => y * C + x
  const xy = (i: number) => [r1(32 + (i % C) * 64 + (noise(i, 1, 3) - 0.5) * 22), r1(32 + Math.floor(i / C) * 65 + (noise(i, 5, 8) - 0.5) * 22)]
  const E: { a: number; b: number; l: number; h: number }[] = []
  for (let y = 0; y < R; y++) for (let x = 0; x < C; x++) for (const [dx, dy] of [[1, 0], [0, 1]]) {
    if (x + dx >= C || y + dy >= R || noise(x * 3 + dx, y * 3, 77) > 0.93) continue
    const a = id(x, y), b = id(x + dx, y + dy), [p, q] = [xy(a), xy(b)]
    const mx = x + dx / 2, my = y + dy / 2
    E.push({ a, b, l: Math.hypot(p[0] - q[0], p[1] - q[1]), h: Math.min(1, Math.max(0, 1.25 - Math.hypot(mx - 4.6, my - 3.4) / 3.1)) })
  }
  const path = (w: (e: (typeof E)[0]) => number) => {
    const D = Array(C * R).fill(Infinity), prev = Array(C * R).fill(-1), done = new Set<number>(); const s = id(1, 6), t = id(8, 1); D[s] = 0
    for (;;) { let u = -1; D.forEach((v, i) => { if (!done.has(i) && v < Infinity && (u < 0 || v < D[u])) u = i }); if (u < 0 || u === t) break; done.add(u)
      E.forEach((e) => { const o = e.a === u ? e.b : e.b === u ? e.a : -1; if (o >= 0 && D[u] + w(e) < D[o]) { D[o] = D[u] + w(e); prev[o] = u } }) }
    const out = [t]; while (prev[out[0]] >= 0) out.unshift(prev[out[0]]); return 'M' + out.map((i) => xy(i).join(' ')).join('L')
  }
  return { E, xy, short: path((e) => e.l), cool: path((e) => e.l * (1 + e.h * 5)), ends: [xy(id(1, 6)), xy(id(8, 1))] }
}
const CITY = city()
function Move() {
  const [cool, set] = useState(true)
  const mix = (h: number) => (h > 0.75 ? '#ff5a1f' : h > 0.45 ? '#ff9a73' : h > 0.2 ? '#c9b9b0' : '#b3c1bb')
  return (
    <div className="move-art">
      <Stage label={`A street network coloured by heat with the ${cool ? 'coolest' : 'shortest'} route drawn on it.`}>
        {() => (
          <svg viewBox="0 0 640 520">
            {CITY.E.map((e, i) => { const [p, q] = [CITY.xy(e.a), CITY.xy(e.b)]; return <line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={mix(e.h)} strokeWidth={r1(3 + e.h * 5)} strokeLinecap="round" /> })}
            <path key={String(cool)} className="draw route" style={{ ...d(0.2), '--t': '1.1s' } as CSSProperties} pathLength={1} d={cool ? CITY.cool : CITY.short} />
            {CITY.ends.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="12" fill="#fff" stroke="#12201d" strokeWidth="6" />)}
          </svg>
        )}
      </Stage>
      <div className="toggle" role="group" aria-label="Choose a route">
        <button aria-pressed={!cool} onClick={() => set(false)}>Shortest</button><button aria-pressed={cool} onClick={() => set(true)}>Coolest</button>
      </div>
    </div>
  )
}

const ASK = [
  { q: 'Classify this area by land cover', code: "bands  = load('scene.tif')\nmodel  = train(bands, samples)\nlabels = model.predict(bands)\nsave_map(labels)" },
  { q: 'Show the closest facility', code: "sites = load('facilities.geojson')\ncells = voronoi(sites, clip=area)\nsave_map(cells)" },
]
const SITES = [[70, 80], [310, 60], [190, 185], [410, 220], [90, 290], [290, 320]]
const FILL = ['#ff5a1f', '#dfe8e3', '#7f958d', '#ffb79c', '#2c6552', '#b3c1bb']
/** Each site keeps the part of the frame that is closer to it than to any other site. */
const VORONOI = SITES.map((a, i) => {
  let p = [[0, 0], [480, 0], [480, 360], [0, 360]]
  SITES.forEach((b, j) => {
    if (i === j) return
    const side = (q: number[]) => (q[0] - (a[0] + b[0]) / 2) * (b[0] - a[0]) + (q[1] - (a[1] + b[1]) / 2) * (b[1] - a[1]), out: number[][] = []
    p.forEach((q, k) => { const r = p[(k + 1) % p.length], u = side(q), v = side(r); if (u <= 0) out.push(q); if (u * v < 0) { const t = u / (u - v); out.push([q[0] + (r[0] - q[0]) * t, q[1] + (r[1] - q[1]) * t]) } })
    p = out
  })
  return 'M' + p.map((q) => `${r1(q[0])} ${r1(q[1])}`).join('L') + 'Z'
})
const COVER = [[0.36, '#7f958d'], [0.5, '#2c6552'], [0.63, '#ff5a1f']].map(([t, c]) => [region(field(88, 2.6), t as number, 0, -60, 480), c as string])
function GeoLlm() {
  const [k, set] = useState(0)
  return (
    <div className="llm-art">
      <div className="asks" role="group" aria-label="Example requests">{ASK.map((a, i) => <button key={a.q} aria-pressed={k === i} onClick={() => set(i)}>{a.q}</button>)}</div>
      <Stage key={k} label={`Generated code and the resulting map for: ${ASK[k].q}.`}>
        {(on) => (
          <>
            <pre>{on && <TextType as="code" text={ASK[k].code} typingSpeed={9} loop={false} cursorStyle="block" cursorColor="#ff5a1f" />}</pre>
            <svg viewBox="0 0 480 360" className="clip"><rect width="480" height="360" fill="#dfe8e3" className="cell" style={d(1.4)} />
              {k === 0 ? COVER.map(([p, c], i) => <path key={c} className="cell" style={d(1.6 + i * 0.25)} d={p} fill={c} fillRule="evenodd" />) : VORONOI.map((p, i) => <path key={p} className="cell" style={d(1.4 + i * 0.12)} d={p} fill={FILL[i]} stroke="#1c2e2a" strokeWidth="3" />)}
              {k === 1 && SITES.map((s) => <circle key={s.join()} className="cell" style={d(2.3)} cx={s[0]} cy={s[1]} r="8" fill="#12201d" stroke="#fff" strokeWidth="3" />)}</svg>
          </>
        )}
      </Stage>
    </div>
  )
}
export const art: Record<string, () => ReactNode> = { unccd: Unccd, nfms: Nfms, mottainai: Mottainai, move: Move, geollm: GeoLlm }
