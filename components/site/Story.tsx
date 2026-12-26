'use client'
import { type ReactNode, useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { BASE, Scene, type State } from './scene'

gsap.registerPlugin(ScrollTrigger, useGSAP)
export type Tag = { step: number; text: string; q: [number, number]; y?: (s: State) => number }
export type Chapter = { name: string; body: ReactNode; bg: string; fg: string; state: State }
const clamp = (v: number) => Math.min(1, Math.max(0, v))
const ease = (v: number) => { const t = clamp(v); return t * t * t * (t * (t * 6 - 15) + 10) }
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const mix = (a: string, b: string, t: number) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(' ')})` }

/** A pinned scene. Each chapter holds, then the landscape changes into the next one as you scroll. */
export function Story({ id, label, heading, chapters, tags, trees = false, live }: { id: string; label: string; heading: ReactNode; chapters: Chapter[]; tags: Tag[]; trees?: boolean; live?: (raw: number, s: State) => void }) {
  const root = useRef<HTMLDivElement>(null), stick = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null)
  const st = useRef<ScrollTrigger | null>(null), target = useRef(0)
  const [active, set] = useState(0)
  const n = chapters.length

  useGSAP(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    st.current = ScrollTrigger.create({ trigger: root.current, start: 'top top', end: 'bottom bottom', onUpdate: (t) => { target.current = t.progress * n } })
  }, { scope: root })

  useEffect(() => {
    const el = stick.current!, c = canvas.current!, calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const K = chapters.map((k) => ({ ...BASE, ...k.state })) as State[]
    const copy = [...el.querySelectorAll<HTMLElement>('.chapter')], bars = [...el.querySelectorAll<HTMLElement>('.rail i')], chips = [...el.querySelectorAll<HTMLElement>('.tag')]
    let scene: Scene | null = null, raf = 0, last = 0, raw = target.current, seen = -1, W = 0, H = 0
    const aim = [0, 0], tilt = [0, 0]
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now
      raw = calm ? target.current : raw + (target.current - raw) * (1 - Math.exp(-dt * 9))
      let s = 0; for (let b = 1; b < n; b++) s += ease((raw - (b - 0.3)) / 0.6)
      const i = Math.min(n - 2, Math.floor(s)), t = s - i, S: State = {}
      for (const k in BASE) S[k] = K[i][k] + (K[i + 1][k] - K[i][k]) * t
      live?.(calm ? Math.floor(raw) + 0.7 : raw, S)
      for (let k = 0; k < 2; k++) tilt[k] += (aim[k] - tilt[k]) * (1 - Math.exp(-dt * 4))
      S.yaw += tilt[0] * 0.12 + (raw - Math.round(s) - 0.5) * 0.12; S.pitch += tilt[1] * 0.06
      el.style.setProperty('--bg', mix(chapters[i].bg, chapters[i + 1].bg, t)); el.style.setProperty('--fg', t < 0.5 ? chapters[i].fg : chapters[i + 1].fg)
      copy.forEach((x, k) => { const d = k - s; x.style.opacity = String(clamp(1 - Math.abs(d) * 2.3)); x.style.transform = `translate3d(0,${(d * 34).toFixed(2)}vh,0)`; x.style.visibility = Math.abs(d) < 0.45 ? 'visible' : 'hidden' })
      bars.forEach((x, k) => { x.style.transform = `scaleX(${clamp(raw - k)})` })
      const now_ = Math.round(s); if (now_ !== seen) { seen = now_; set(now_) }
      if (scene) {
        const wide = W > 860; scene.render(S, wide)
        chips.forEach((x, k) => { const g = tags[k], [a, b] = scene!.project(g.q, g.y ? g.y(S) : scene!.height(g.q, S)); x.classList.toggle('flip', a * W > W - 130); x.style.opacity = String(clamp(1 - Math.abs(g.step - s) * 5)); x.style.transform = `translate3d(${(a * W).toFixed(1)}px,${(b * H).toFixed(1)}px,0)` })
      }
      raf = calm ? 0 : requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf); raf = 0
      if (!e.isIntersecting) return
      if (!scene) { try { scene = new Scene(c, trees) } catch (err) { console.warn(err); el.classList.add('no-gl') } size() }
      last = performance.now(); raf = requestAnimationFrame(frame)
    }, { rootMargin: '30% 0px' })
    const size = () => { W = el.clientWidth; H = el.clientHeight; const d = Math.min(W > 860 ? 2 : 1.6, devicePixelRatio); c.width = W * d; c.height = H * d }
    const ro = new ResizeObserver(() => { size(); if (calm && scene) frame(performance.now()) })
    const move = (e: PointerEvent) => { if (e.pointerType === 'mouse') { aim[0] = e.clientX / innerWidth - 0.5; aim[1] = e.clientY / innerHeight - 0.5 } }
    const redraw = () => { if (calm) frame(performance.now()) }
    io.observe(el); ro.observe(el); el.addEventListener('pointermove', move); el.addEventListener('story', redraw)
    return () => { io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); el.removeEventListener('pointermove', move); el.removeEventListener('story', redraw); scene?.dispose() }
    // The chapters are constants, so the scene is set up once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const go = (i: number) => {
    const t = st.current
    if (t) window.scrollTo({ top: t.start + ((t.end - t.start) * (i + (i ? 0.5 : 0.2))) / n, behavior: 'smooth' })
    else { target.current = i + 0.5; stick.current!.dispatchEvent(new Event('story')) }
  }
  return (
    <div className={`story ${id}`} ref={root} style={{ '--n': n } as React.CSSProperties}>
      <div className="stick" ref={stick} style={{ '--bg': chapters[0].bg, '--fg': chapters[0].fg } as React.CSSProperties}>
        {/* A canvas that was lost cannot be reused, so React must create a new one with the component. */}
        <canvas ref={canvas} aria-hidden="true" />
        <div className="tags" aria-hidden="true">{tags.map((t) => <span className="tag" key={t.step + t.text}><b>{t.text}</b></span>)}</div>
        <div className="story-copy">{heading}<div className="chapters">{chapters.map((c, i) => <div className="chapter" key={c.name} style={i ? { opacity: 0 } : undefined}>{c.body}</div>)}</div></div>
        <nav className="rail" aria-label={label}>{chapters.map((c, i) => <button key={c.name} aria-current={active === i ? 'step' : undefined} aria-label={c.name} onClick={() => go(i)}><i /><span>{c.name}</span></button>)}</nav>
      </div>
    </div>
  )
}
