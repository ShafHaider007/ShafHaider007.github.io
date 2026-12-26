'use client'
import { Story, type Chapter, type Tag } from './Story'
import { services } from './content'
import { at, type State } from './scene'

const LIGHT = '#e3eae6', INK = '#12201d'
const look: Pick<Chapter, 'bg' | 'fg' | 'state'>[] = [
  { bg: LIGHT, fg: INK, state: { cover: 1, beam: 1, yaw: -0.5, pitch: 0.62 } },
  { bg: LIGHT, fg: INK, state: { cover: 1, classH: 1, yaw: 0.25, pitch: 0.78, amp: 0.7 } },
  { bg: '#fbe4d8', fg: INK, state: { cover: 1, heat: 1, amp: 0.95, yaw: 0.85, pitch: 0.56, ty: 0.16, dist: 6.2 } },
  { bg: INK, fg: '#ffffff', state: { hyps: 1, amp: 0.2, sep: 0.56, thick: 0.08, yaw: -0.72, pitch: 0.5, dist: 7.1, ty: 0.82 } },
  { bg: LIGHT, fg: INK, state: { hyps: 1, map: 1, bar: 1, amp: 0, hx: 1.4, hy: 0.92, r: 0.06, thick: 0.05, yaw: -0.28, pitch: 1.02, dist: 5.7 } },
  { bg: '#ff5a1f', fg: INK, state: { map: 1, phone: 1, amp: 0, hx: 0.5, hy: 1.02, r: 0.13, thick: 0.075, yaw: 0.34, pitch: 0.98, dist: 5.2 } },
]
const chapters: Chapter[] = services.map(([name, text, used], i) => ({ name, ...look[i], body: <><h3>{name}</h3><p>{text}</p><p className="used">{used}</p></> }))
const layer = (i: number) => (s: State) => i * s.sep + 0.08
const tags: Tag[] = [
  { step: 1, text: 'Forest', q: at.forest }, { step: 1, text: 'Cropland', q: at.crop }, { step: 1, text: 'Water', q: at.water },
  { step: 2, text: 'Best location', q: at.peak },
  ...['Elevation', 'Land cover', 'Roads', 'Field points'].map((text, i) => ({ step: 3, text, q: [1.12, 0.86] as [number, number], y: layer(i) })),
]
/** Movement inside a chapter: the scan, the route and the recorded track follow the scroll too. */
const live = (raw: number, s: State) => {
  const p = Math.min(1, Math.max(0, raw / 0.72))
  s.scan = raw < 1 ? -1.0 + p * 2.35 : 2
  s.beam *= Math.min(1, Math.max(0, (1.3 - s.scan) * 6))
  s.route = Math.min(1, Math.max(0, (raw - 4.1) / 0.55)) * Math.min(1, Math.max(0, (5.05 - raw) * 6))
  s.track = Math.min(1, Math.max(0, (raw - 5.15) / 0.6))
}
export function Services() {
  return <section id="services" aria-labelledby="sv"><Story id="services-story" label="Services" heading={<h2 id="sv">What I do</h2>} chapters={chapters} tags={tags} live={live} /></section>
}
