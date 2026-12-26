'use client'
/* The export has no image server, so sizes are prepared by hand in public/story. */
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react'
import { asset } from '@/lib/paths'
import { services } from './content'
import { icons, type IconName } from './icons'
import { map, preview, trees } from './story-data'

type Rect = { x: number; y: number; w: number; h: number }
const N = services.length
/** Where each chapter rests: used by the chapter buttons and by the still scenes for reduced motion. */
const REST = [0.74, 0.84, 0.8, 0.72, 0.8, 0.8]
const BEST = trees.reduce((b, t, i) => (t.s > trees[b].s ? i : b), 0)
const WEIGHT = [0.5, 0.3, 0.2]
const FACTORS = ['Close to a road', 'Away from buildings', 'Open ground around it']
const LEGEND = [['Trees', '#1f5444'], ['Buildings', '#fafcfb'], ['Roads', '#ff5a1f'], ['Grass', '#c7d9a3']]
const STATIONS: { name: string; text: string; icon?: IconName[] }[] = [
  { name: 'Raw files', text: 'Many formats, nothing aligned' },
  { name: 'Python, GDAL', text: 'Clean and align every layer', icon: ['python', 'gdal'] },
  { name: 'PostGIS', text: 'Store with real geometry', icon: ['postgres'] },
  { name: 'GeoServer', text: 'Publish as a live service' },
]
const LAYERS = [['Woodland', '#8fb39a'], ['Roads', '#ffffff'], ['Buildings', '#4d625a'], ['Sample trees', '#ff5a1f']]

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const seg = (v: number, a: number, b: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t) }
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const blend = (a: string, b: string, t: number) => { const x = rgb(a), y = rgb(b); return `rgb(${x.map((v, i) => Math.round(mix(v, y[i], t))).join(' ')})` }
const cover = (r: Rect, u: number, v: number, zoom = 1) => {
  const k = Math.max(r.w / 1000, r.h / 640) * zoom
  return { k, x: r.x + clamp(r.w / 2 - u * k, r.w - 1000 * k, 0), y: r.y + clamp(r.h / 2 - v * k, r.h - 640 * k, 0) }
}

export function Services() {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const el = stage.current!, sec = root.current!
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const $ = <T extends HTMLElement = HTMLElement>(s: string) => el.querySelector<T>(s)!, $$ = (s: string) => [...el.querySelectorAll<HTMLElement>(s)]
    const world = $('.world'), detail = $('.world .detail'), classes = $('.world .classes'), scan = $('.scan'), keys = $$('.key-row'), count = $('.count'), num = $('.count b')
    const toks = $$('.tok'), tags = $$('.tok i'), frame = $('.mapframe'), svg = $('.mapframe svg'), chrome = $('.chrome'), layers = $('.layers'), checks = $$('.layers li'), pop = $('.pop')
    const groups = ['.m-wood', '.m-road', '.m-built'].map((s) => $(s)), land = $('.m-land')
    const factors = $('.factors'), bars = $$('.factors i'), table = $('.table'), rows = $$('.table .row'), head = $('.table .thead'), track = $('.track'), stops = $$('.track li')
    const app = $('.app'), app2 = $('.app2'), chips = $$('.sync span'), sync = $('.sync'), panel = $('.panel'), ticks = $$('.ticks i')
    const on = (x: HTMLElement, o: number) => { x.style.opacity = o.toFixed(3); x.style.visibility = o < 0.004 ? 'hidden' : 'visible' }
    const move = (x: HTMLElement, a: number, b: number, k = 1) => { x.style.transform = `translate3d(${a.toFixed(1)}px,${b.toFixed(1)}px,0)${k === 1 ? '' : ` scale(${k.toFixed(4)})`}` }
    let W = 0, H = 0, wide = true, raf = 0, last = 0, raw = -1, seen = -1
    let vis: Rect = { x: 0, y: 0, w: 0, h: 0 }, photo: Rect = vis

    const size = () => {
      W = el.clientWidth; H = el.clientHeight; wide = W > 860 || (W > H && H <= 520)
      const g = parseFloat(getComputedStyle(panel).left) || 20, p = panel.getBoundingClientRect(), s = el.getBoundingClientRect()
      vis = wide ? { x: p.right - s.left + g, y: 52 + 30, w: W - (p.right - s.left) - 2 * g, h: H - 52 - 60 } : { x: g, y: 52 + 14, w: W - 2 * g, h: p.top - s.top - 52 - 28 }
      photo = wide ? { x: 0, y: 0, w: W, h: H } : { x: 0, y: 0, w: W, h: p.top - s.top + 40 }
      layers.style.top = wide ? '' : `${vis.y + vis.h - layers.offsetHeight - 10}px`
    }

    const draw = (r: number) => {
      const p = Math.max(0, r)
      // Entry: the photo opens from a smaller window as the section arrives.
      const open = calm ? 1 : seg(r, -0.62, -0.02)
      el.style.setProperty('--in', `${((1 - open) * 11).toFixed(2)}%`)
      el.style.backgroundColor = p < 2.9 ? '#e3eae6' : p < 3.95 ? blend('#e3eae6', '#12201d', seg(p, 2.9, 3.15)) : p < 4.6 ? blend('#12201d', '#dbe5df', seg(p, 3.95, 4.2)) : blend('#dbe5df', '#ff5a1f', seg(p, 4.85, 5.15))

      // 1 and 2: one photo, classified, then a closer look at the hill
      const z = seg(p, 0.86, 1.36)
      const k0 = Math.max(photo.w / 1600, photo.h / 1200) * mix(1.1, 1, open), x0 = photo.x + (photo.w - 1600 * k0) * 0.42, y0 = photo.y + clamp(photo.h * 0.52 - 610 * k0, photo.h - 1200 * k0, 0)
      const k1 = Math.max(Math.min(vis.w / 640, vis.h / 330), (vis.x + vis.w / 2) / 738), x1 = vis.x + vis.w / 2 - 740 * k1, y1 = vis.y + vis.h / 2 - 502 * k1
      // Zoom at an even visual rate, so it feels like one camera move.
      const k = k0 * Math.pow(k1 / k0, z), f = Math.abs(k1 - k0) < 1e-4 ? z : (k - k0) / (k1 - k0), cx = mix(x0, x1, f), cy = mix(y0, y1, f)
      const fade = 1 - seg(p, 1.98, 2.26)
      move(world, cx, cy, k); on(world, fade)
      detail.style.opacity = String(seg(p, 1.0, 1.25))
      const w = seg(p, 0.1, 0.62), edge = mix(-20, W + 20, w), out = 1 - seg(p, 0.88, 1.16)
      classes.style.clipPath = `inset(0 ${clamp(100 - ((edge - cx) / (1600 * k)) * 100, 0, 100).toFixed(2)}% 0 0)`; on(classes, out)
      move(scan, edge, 0); on(scan, w > 0 && w < 1 ? 1 : 0)
      keys.forEach((x, i) => on(x, seg(p, 0.2 + i * 0.1, 0.28 + i * 0.1) * (1 - seg(p, 0.9, 1.0))))
      on(count, seg(p, 1.28, 1.36) * (1 - seg(p, 1.94, 2.04)))

      // The frame that holds the map: open in 3, a browser in 5, a phone in 6
      const ph = seg(p, 4.86, 5.24), open3: Rect = wide ? { x: vis.x - 50, y: 52, w: W - vis.x + 50, h: H - 52 } : { x: 0, y: 178, w: W, h: photo.h - 178 }, full = p < 3.5 ? open3 : vis
      const phH = Math.min(vis.h * (wide ? 0.96 : 0.98), 760), phW = phH * 0.47, two = wide && vis.w > phW * 2 + 60
      const phone: Rect = { x: vis.x + (two ? (vis.w - phW * 2 - 44) / 2 : (vis.w - phW) / 2 - (wide ? 0 : vis.w * 0.2)), y: vis.y + (vis.h - phH) / 2, w: phW, h: phH }
      const R: Rect = { x: mix(full.x, phone.x, ph), y: mix(full.y, phone.y, ph), w: mix(full.w, phone.w, ph), h: mix(full.h, phone.h, ph) }
      const web = seg(p, 3.98, 4.2), early = seg(p, 2.08, 2.34) * (1 - seg(p, 2.86, 3.02)), top = mix(0, 46, web) * (1 - ph)
      on(frame, Math.max(early, web))
      frame.style.width = `${R.w.toFixed(1)}px`; frame.style.height = `${R.h.toFixed(1)}px`; move(frame, R.x, R.y)
      frame.classList.toggle('soft', p < 3.5)
      frame.style.setProperty('--b', `${(web * mix(2, wide ? 8 : 5, ph)).toFixed(1)}px`); frame.style.borderRadius = `${(ph * phW * 0.13).toFixed(1)}px`; frame.style.setProperty('--rad', `${(ph * phW * 0.13).toFixed(1)}px`)
      frame.style.backgroundColor = web > 0 ? '#e9efe3' : 'transparent'
      on(chrome, web * (1 - seg(p, 4.86, 4.98)))
      const inner = { x: 0, y: top, w: R.w, h: R.h - top }, m = cover(inner, mix(520, trees[BEST].u + 40, ph), mix(300, trees[BEST].v - 60, ph))
      move(svg, m.x, m.y, m.k)
      const lay = [seg(p, 4.24, 4.32), seg(p, 4.34, 4.42), seg(p, 4.44, 4.52), seg(p, 4.54, 4.62)]
      groups.forEach((x, i) => { x.style.opacity = String(web > 0 ? lay[i] : [0.34, 1, 1][i] * seg(p, 2.1 + i * 0.07, 2.3 + i * 0.07)) }); land.style.opacity = String(web)
      checks.forEach((x, i) => x.classList.toggle('on', lay[i] > 0.5)); on(layers, seg(p, 4.18, 4.26) * (1 - seg(p, 4.84, 4.92)))

      // 3: three factors score every tree
      const g = [seg(p, 2.38, 2.5), seg(p, 2.5, 2.62), seg(p, 2.62, 2.74)]
      on(factors, seg(p, 2.28, 2.38) * (1 - seg(p, 2.84, 2.92))); bars.forEach((x, i) => { x.style.transform = `scaleX(${(g[i] * WEIGHT[i] * 2).toFixed(3)})` })

      // 4: the same trees as rows, while the tools pass above them
      const tb = seg(p, 3.02, 3.16) * (1 - seg(p, 3.9, 4.0)), trackH = wide ? 150 : 104, headH = wide ? 40 : 26
      const rowH = Math.min(38, (vis.h - trackH - headH) / trees.length), ty = vis.y + trackH + headH
      const st = seg(p, 3.2, 3.32) + seg(p, 3.42, 3.54) + seg(p, 3.62, 3.74), step = wide ? Math.min(310, vis.w * 0.4) : vis.w * 0.62
      on(table, tb); on(track, tb); move(track, vis.x - st * step, vis.y); track.style.setProperty('--s', `${step}px`); track.style.setProperty('--p', `${(st * step).toFixed(1)}px`)
      stops.forEach((x, i) => { x.style.opacity = String(st > i + 0.6 ? 0 : clamp(1 - Math.abs(i - st) * 0.62, 0.3)) })
      move(table, vis.x, vis.y + trackH); table.style.width = `${vis.w}px`; head.style.height = `${headH}px`
      const mess = 1 - seg(st, 0.15, 0.95), geo = seg(st, 1.2, 1.9), pub = seg(st, 2.2, 2.9)
      rows.forEach((x, i) => { x.style.height = `${rowH}px`; x.style.transform = `translate3d(${(mess * [22, 0, 58, 10, 40, 4, 70, 26, 0, 48, 14, 34][i % 12]).toFixed(1)}px,${headH + i * rowH}px,0)`; x.style.setProperty('--g', String(geo)); x.style.setProperty('--pub', String(clamp(pub * 2.2 - i * 0.1))) })

      // The twelve trees themselves: a box, a point, a row, then a point again
      trees.forEach((t, i) => {
        const x = toks[i], [bx, by, bw, bh] = t.box, d = i * 0.028
        const lock = seg(p, 1.34 + d, 1.44 + d), a = seg(p, 2.0 + d * 0.5, 2.3 + d * 0.5), b = seg(p, 2.88 + d * 0.6, 3.1 + d * 0.6), c = seg(p, 3.92 + d * 0.6, 4.16 + d * 0.6)
        const grow = mix(1.9, 1, lock), pad = 4
        const box = { x: cx + (bx + bw / 2) * k, y: cy + (by + bh / 2) * k, w: (bw * k + pad * 2) * grow, h: (bh * k + pad * 2) * grow }
        const sc = t.f.reduce((s, v, j) => s + v * WEIGHT[j] * g[j], 0), dot = mix(wide ? 15 : 11, (wide ? 13 : 9) + sc * (wide ? 30 : 20), g[0])
        const pt = { x: R.x + m.x + t.u * m.k, y: R.y + m.y + t.v * m.k }
        const row = { x: vis.x + 14 + mess * [22, 0, 58, 10, 40, 4, 70, 26, 0, 48, 14, 34][i % 12], y: ty + (i + 0.5) * rowH }
        const o = c > 0 ? mix(1, 0, c) : b
        const q = { x: mix(mix(box.x, pt.x, a), row.x, o), y: mix(mix(box.y, pt.y, a), row.y, o), w: mix(mix(box.w, dot, a), 11, o), h: mix(mix(box.h, dot, a), 11, o) }
        // On the way into the table and back out, points swing through an arc instead of a straight line.
        q.x += Math.sin(Math.PI * (c > 0 ? c : b)) * (i % 2 ? 46 : -46) * (b > 0 && (c > 0 || b < 1) ? 1 : 0)
        const top2 = i === BEST, hot = top2 ? Math.max(seg(p, 2.72, 2.8), 0) : 0
        x.style.width = `${q.w.toFixed(1)}px`; x.style.height = `${q.h.toFixed(1)}px`; move(x, q.x - q.w / 2, q.y - q.h / 2)
        x.style.borderRadius = `${(a * 50 * (1 - o)).toFixed(1)}%`; x.style.backgroundColor = a < 0.02 ? 'transparent' : p > 2.9 && p < 4 ? (top2 ? '#ff5a1f' : '#c7d9a3') : hot > 0.02 ? blend('#12201d', '#ff5a1f', hot) : `rgb(18 32 29 / ${a.toFixed(2)})`
        const past = Math.max(R.x - pt.x, pt.x - R.x - R.w)
        on(x, lock * (ph > 0 ? 1 - seg(past, -14, 6) : 1) * (p > 4.16 ? Math.max(lay[3], top2 ? 0.001 : 0) : 1) * (1 - seg(p, 5.26, 5.34)))
        tags[i].style.opacity = String(seg(p, 1.42 + d, 1.48 + d) * (1 - seg(p, 1.94, 2.02)))
      })
      num.textContent = String(trees.filter((_, i) => p > 1.4 + i * 0.028).length)
      const bp = { x: R.x + m.x + trees[BEST].u * m.k, y: R.y + m.y + trees[BEST].v * m.k }
      on(pop, Math.max(seg(p, 2.76, 2.82) * (1 - seg(p, 2.84, 2.9)), seg(p, 4.64, 4.7) * (1 - seg(p, 4.84, 4.9)))); move(pop, bp.x, bp.y)

      // 6: the real app takes over the phone
      const slide = seg(p, 5.24, 5.5); app.style.transform = `translate3d(0,${((1 - slide) * 101).toFixed(2)}%,0)`; app.style.visibility = slide > 0 ? 'visible' : 'hidden'
      on(app2, two ? seg(p, 5.4, 5.58) : 0); app2.style.width = `${phW}px`; app2.style.height = `${phH}px`; app2.style.borderRadius = `${phW * 0.13}px`; move(app2, phone.x + phW + 44 + (1 - seg(p, 5.4, 5.66)) * 160, phone.y)
      on(sync, seg(p, 5.52, 5.58)); chips.forEach((x, i) => { x.style.opacity = String(i ? seg(p, 5.68, 5.74) : 1 - seg(p, 5.66, 5.7)) })
      if (wide) move(sync, phone.x - 64, phone.y + phH * 0.68); else move(sync, phone.x + phW - 14, phone.y + phH * 0.42)

      const ch = clamp(Math.floor(p + 0.1), 0, N - 1)
      ticks.forEach((x, i) => { x.style.transform = `scaleX(${clamp(p - i)})` })
      if (ch !== seen) { seen = ch; setActive(ch) }
    }

    const goal = () => { const b = sec.getBoundingClientRect(), len = b.height - H; return b.top > 0 ? -b.top / H : clamp(-b.top / len) * N }
    const frameLoop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000), t = goal(); last = now
      if (calm) { const i = clamp(Math.floor(t), 0, N - 1), still = i + REST[i]; if (still !== raw) { raw = still; draw(raw) } }
      else if (Math.abs(t - raw) > 0.0004) { raw += (t - raw) * (1 - Math.exp(-dt * 10)); if (Math.abs(t - raw) > 1.6) raw = t; draw(raw) }
      raf = requestAnimationFrame(frameLoop)
    }
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) { last = performance.now(); raf = requestAnimationFrame(frameLoop) } }, { rootMargin: '10% 0px' })
    const ro = new ResizeObserver(() => { size(); if (raw !== -1) draw(raw) })
    el.classList.add('live'); size(); raw = calm ? REST[0] : Math.max(-1, goal()); draw(raw)
    io.observe(sec); ro.observe(el); ro.observe(panel)
    return () => { io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf) }
  }, [])

  const go = (i: number) => {
    const s = root.current!, top = s.getBoundingClientRect().top + scrollY, len = s.offsetHeight - innerHeight
    window.scrollTo({ top: top + (len * (i + REST[i])) / N, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  return (
    <section id="services" className="tale" ref={root} aria-labelledby="sv" style={{ '--n': N } as React.CSSProperties}>
      <div className="tale-stage" ref={stage}>
        <div className="tale-art" aria-hidden="true">
          <div className="world" style={{ backgroundImage: `url(${preview})` }}>
            <img src={asset('/story/hills.webp')} srcSet={`${asset('/story/hills-1100.webp')} 1100w, ${asset('/story/hills.webp')} 2000w`} sizes="100vw" width={2000} height={1500} alt="" loading="lazy" decoding="async" />
            <img className="detail" src={asset('/story/detail.webp')} width={2100} height={1100} alt="" loading="lazy" decoding="async" />
            <img className="classes" src={asset('/story/classes.webp')} width={2000} height={1500} alt="" loading="lazy" decoding="async" />
          </div>
          <div className="scan" />
          <ul className="keys">{LEGEND.map(([t, c]) => <li className="key-row" key={t}><i style={{ background: c }} />{t}</li>)}</ul>
          <p className="count"><b>0</b> trees found</p>

          <div className="mapframe">
            <div className="clip">
              <svg viewBox="0 0 1000 640" width="1000" height="640"><rect className="m-land" width="1000" height="640" fill="#dfe9cf" /><path className="m-wood" d={map.wood} fill="#8fb39a" /><path className="m-road" d={map.road} fill="#fff" stroke="#8b9c94" strokeWidth="2" /><path className="m-built" d={map.built} fill="#4d625a" /></svg>
              <div className="chrome"><i /><span>yoursite.org/map</span></div>
              <img className="app" src={asset('/projects/app-route.webp')} width={560} height={1246} alt="" loading="lazy" />
            </div>
          </div>
          <img className="app2" src={asset('/projects/app-buildings.webp')} width={560} height={1246} alt="" loading="lazy" />

          <ol className="track">{STATIONS.map((s) => <li key={s.name}><b>{s.icon?.map((n) => <svg key={n} viewBox="0 0 24 24"><path d={icons[n]} /></svg>)}{s.name}</b><span>{s.text}</span></li>)}</ol>
          <div className="table"><div className="thead"><span>Tree</span><span>Location</span><span>Score</span><span>Service</span></div>
            {trees.map((t, i) => <div className={`row ${i === BEST ? 'best' : ''}`} key={i}><span>T{String(i + 1).padStart(2, '0')}</span><span className="loc"><em>{t.u} ; {t.v}</em><em>POINT ({t.u} {t.v})</em></span><span>{t.s.toFixed(2)}</span><span className="pub">Live</span></div>)}</div>

          {trees.map((t, i) => <div className="tok" key={i}><i>{Math.round(t.p * 100)}%</i></div>)}
          <div className="pop"><p><b>Best site to sample</b>Tree T{String(BEST + 1).padStart(2, '0')}, score {trees[BEST].s.toFixed(2)}</p></div>
          <ul className="factors">{FACTORS.map((t, i) => <li key={t}><span>{t}</span><b>{WEIGHT[i] * 100}%</b><div><i /></div></li>)}</ul>
          <ul className="layers">{LAYERS.map(([t, c]) => <li key={t} style={{ '--c': c } as React.CSSProperties}>{t}</li>)}</ul>
          <p className="sync"><span>No signal: saved on the phone</span><span>Back online: synced</span></p>
        </div>

        <div className="panel">
          <h2 id="sv">What I do</h2>
          <div className="lines">{services.map(([name, text, used], i) => <div key={name} className={`line ${i === active ? 'now' : i < active ? 'past' : ''}`}><h3>{name}</h3><p>{text}</p><p className="used">{used}</p></div>)}</div>
          <nav className="ticks" aria-label="Services">{services.map(([name], i) => <button key={name} onClick={() => go(i)} aria-label={name} aria-current={i === active ? 'step' : undefined} title={name}><span><i /></span></button>)}</nav>
          <p className="note">{active < 5 ? 'A demonstration on one photo by Star, Unsplash.' : 'Screens from the Mottainai field app.'}</p>
        </div>
      </div>
    </section>
  )
}
