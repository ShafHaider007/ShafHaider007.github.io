'use client'
import { Story, type Chapter, type Tag } from './Story'
import { forest as f } from './content'
import { at, forestBias, plotAt, type State } from './scene'

const D = '#0e1a17', W = '#ffffff'
const base = { bias: forestBias, amp: 0.5, tree: 1, dist: 5.9 }
const states: State[] = [
  { ...base, yaw: -0.55, pitch: 0.42, dist: 5.5 },
  { ...base, plots: 1, tree: 0.62, yaw: -0.2, pitch: 1.02, dist: 5.6 },
  { ...base, cover: 1, tree: 0.55, yaw: 0.3, pitch: 0.95 },
  { ...base, cover: 1, loss: 1, deg: 1, tree: 0.8, yaw: 0.4, pitch: 0.9 },
  { ...base, cover: 1, loss: 1, deg: 1, emit: 1, tree: 0.8, yaw: 0.72, pitch: 0.62, ty: 0.12 },
]
const chapters: Chapter[] = f.steps.map(([name, title, text], i) => ({
  name, bg: D, fg: W, state: states[i],
  body: i === 0 ? <><h3 id="p-forest" className="big">{f.title}</h3><p className="lead">{f.what}</p></> : (
    <><h4>{title}</h4><p>{text}</p>
      {i === 4 && <dl className="sum"><div><dt>Area changed</dt><dd>hectares, from the maps</dd></div><div><dt>× Carbon lost</dt><dd>tCO₂e per hectare, from field inventory</dd></div><div className="total"><dt>= Emissions</dt><dd>tCO₂e</dd></div></dl>}</>
  ),
}))
const tags: Tag[] = [
  { step: 1, text: 'Field plot', q: plotAt },
  { step: 2, text: 'Forest', q: at.deg }, { step: 2, text: 'Water', q: at.water },
  { step: 3, text: 'Deforestation', q: at.loss }, { step: 3, text: 'Degradation', q: at.deg },
  { step: 4, text: 'Higher emissions', q: at.loss, y: (s) => s.emit * 0.5 + 0.16 },
]
export function ForestStudy() {
  return (
    <article id="project-forest" className="forest-study" aria-labelledby="p-forest">
      <Story id="forest-story" label="Forest study steps" heading={null} chapters={chapters} tags={tags} trees />
      <div className="wrap facts"><dl><div><dt>Role</dt><dd>{f.role}</dd></div><div><dt>For</dt><dd>{f.client}</dd></div></dl><dl><div><dt>My part</dt><dd>{f.part}</dd></div><div><dt>Tools</dt><dd>{f.tools}</dd></div></dl></div>
    </article>
  )
}
