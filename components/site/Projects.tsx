'use client'
/* The export has no image server, so sizes are prepared by hand in public/projects. */
/* eslint-disable @next/next/no-img-element */
import { Fragment, type ReactNode, useEffect, useRef } from 'react'
import { asset } from '@/lib/paths'
import { projects, type Project } from './content'
import { icons, type IconName } from './icons'

/** Opens anything marked .rv once, when it scrolls into view. Without JavaScript it is simply visible. */
function useReveals() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.remove('wait'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -14% 0px' })
    ref.current!.querySelectorAll('.rv').forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('wait'); io.observe(el) } })
    return () => io.disconnect()
  }, [])
  return ref
}

const Icon = ({ name }: { name: IconName }) => <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d={icons[name]} /></svg>
/** A tool with its mark, or just its name when it has no open-licence mark. */
type Tool = string | [string, IconName]
const Tech = ({ list }: { list: Tool[] }) => <ul className="tech" aria-label="Tools">{list.map((t) => (typeof t === 'string' ? <li key={t}>{t}</li> : <li key={t[0]}><Icon name={t[1]} />{t[0]}</li>))}</ul>

function Photo({ src, alt, by, w = 1800, h, note, className = '', sizes = '(max-width:860px) 100vw, 62vw', children }: { src: string; alt: string; by: string; w?: number; h: number; note?: string; className?: string; sizes?: string; children?: ReactNode }) {
  const at = (s: string) => asset(`/projects/${src}${s}.webp`)
  return (
    <figure className={`photo ${className}`}>
      <div className="frame rv"><img src={at('')} srcSet={`${at('-800')} 800w, ${at('')} ${w}w`} sizes={sizes} width={w} height={h} alt={alt} loading="lazy" decoding="async" />{children}</div>
      <figcaption>{note && <span>{note}</span>}<small>Photo: {by}, Unsplash</small></figcaption>
    </figure>
  )
}

const Flow = ({ steps }: { steps: { title: string; text: string; tools?: Tool[] }[] }) => (
  <ol className="flow">{steps.map((s) => <li key={s.title}><h4>{s.title}</h4><p>{s.text}</p>{s.tools && <Tech list={s.tools} />}</li>)}</ol>
)

/* Forest study */
const Tree = ({ x, y, k }: { x: number; y: number; k: 'tree' | 'thin' | 'stump' }) => k === 'stump'
  ? <path d={`M${x - 5} ${y}h10v-8h-10z`} fill="#a9785a" />
  : <g opacity={k === 'thin' ? 0.55 : 1}><path d={`M${x - 2.5} ${y}h5v-12h-5z`} fill="#6d4a35" /><path d={`M${x} ${y - 56}L${x + 17} ${y - 10}H${x - 17}Z`} fill="#1f5444" /></g>
const STANDS = [
  { name: 'Forest', text: 'Dense canopy, carbon stored.', kind: (): 'tree' => 'tree' },
  { name: 'Degradation', text: 'Still forest, but thinner.', kind: (i: number) => ([1, 4, 6, 10, 13, 15].includes(i) ? 'tree' : [3, 8, 17].includes(i) ? 'thin' : 'stump') as 'tree' | 'thin' | 'stump' },
  { name: 'Deforestation', text: 'Forest cleared for another use.', kind: (): 'stump' => 'stump' },
]
const Stands = () => (
  <ul className="stands">{STANDS.map((s) => (
    <li key={s.name}><svg viewBox="0 0 270 170" aria-hidden="true"><rect y="58" width="270" height="112" fill="#d9e4d6" />{Array.from({ length: 18 }, (_, i) => <Tree key={i} x={28 + (i % 6) * 41 + (Math.floor(i / 6) % 2) * 12} y={82 + Math.floor(i / 6) * 38} k={s.kind(i)} />)}</svg><h4>{s.name}</h4><p>{s.text}</p></li>
  ))}</ul>
)
const Forest = () => (
  <>
    <section className="part"><h4>1. Field work with foresters</h4><p>Sample plots recorded trees, forest type and condition. They became the reference data for training the models and checking the maps.</p></section>
    <section className="part"><h4>2. Land cover mapping with AI</h4>
      <Flow steps={[
        { title: 'Imagery', text: 'Radar and optical images combined, so clouds leave no gaps.', tools: [['Python', 'python']] },
        { title: 'Deep learning', text: 'TempCNN and L‑TAE read how each place changes through the seasons.', tools: [['PyTorch', 'pytorch']] },
        { title: 'Land cover maps', text: 'One map each for 2016, 2020 and 2024, checked for accuracy.', tools: [['ArcGIS Pro', 'arcgis'], 'Collect Earth'] },
      ]} /></section>
    <section className="part"><h4>3. Deforestation and degradation</h4><p>Comparing the maps showed where forest was cleared. A Random Forest canopy model showed where it had thinned.</p><Stands /></section>
    <Photo src="clearing" w={1600} h={1200} by="Jason Dodd" alt="Cleared ground covered in cut wood in front of a dense conifer slope" note="Cleared land beside standing forest: the boundary these maps have to find." />
    <section className="part"><h4>4. Emissions</h4><p>Each area of change was multiplied by the carbon it lost, using the field inventory and IPCC methods, with uncertainty reported.</p>
      <div className="equation"><p><b>Area changed</b><span>hectares</span></p><i>×</i><p><b>Carbon lost</b><span>tCO₂e per hectare</span></p><i>=</i><p className="total"><b>Emissions</b><span>tCO₂e</span></p></div></section>
  </>
)

/* UNCCD */
const SUBS = [
  { src: 'landcover', w: 1800, h: 1013, by: 'Sebastian Dario', name: 'Land cover', text: 'Has the land changed to a poorer type?', alt: 'Fields, bare soil and water in one wide valley' },
  { src: 'crops', w: 1600, h: 1066, by: 'Bruno Aguirre', name: 'Land productivity', text: 'Is vegetation growing less than before?', alt: 'A dense green crop' },
  { src: 'soil', w: 1800, h: 1200, by: 'Alicia Christin Gerald', name: 'Soil organic carbon', text: 'Is the soil losing its carbon?', alt: 'A hand holding dark soil' },
]
const Unccd = () => (
  <>
    <div className="sdg">
      <img src={asset('/projects/sdg-15.webp')} width={640} height={640} alt="Sustainable Development Goal 15: Life on Land" loading="lazy" />
      <div><h4>SDG indicator 15.3.1</h4><p className="big">The share of a country’s land that is degraded.</p><p>Three measurements decide it.</p></div>
    </div>
    <ul className="subs">{SUBS.map((s) => <li key={s.name}><Photo {...s} sizes="(max-width:860px) 100vw, 21vw" /><h4>{s.name}</h4><p>{s.text}</p></li>)}</ul>
    <p className="rule">If any one of the three declines, the land counts as degraded.</p>
    <Photo src="drought" w={1600} h={1200} by="Md Hasanuzzaman Himel" alt="Cracked, dry ground in a harvested field" note="Drought is reported alongside land degradation." />
    <Tech list={[['Python', 'python'], 'Trends.Earth', 'High-performance computing']} />
  </>
)

/* National Forest Monitoring System */
const Nfms = () => (
  <>
    <Photo src="forest" h={1013} by="Gabriel Francesco" alt="A forested mountain slope under low cloud" className="tiled" note="Large maps are cut into tiles, so a browser loads only what is on screen."><span className="cuts" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <i key={i} style={{ transitionDelay: `${((i * 7) % 12) * 70}ms` }} />)}</span></Photo>
    <Flow steps={[
      { title: 'Check', text: 'Incoming rasters are aligned to one grid and checked for errors.', tools: [['Python', 'python'], ['GDAL', 'gdal']] },
      { title: 'Pack', text: 'Each layer becomes one compact tile file that is easy to move and serve.', tools: ['MBTiles'] },
      { title: 'Deliver', text: 'The web application streams the tiles to the map.', tools: [['Next.js', 'next']] },
    ]} />
  </>
)

/* Mottainai */
const APPS = [
  ['app-customer', 'Customer', 'Request a pickup', 'Customer app: choosing what to collect, the address and the date', 1061],
  ['app-driver', 'Driver', 'Navigate to it', 'Driver app: a map with the next pickup and navigation buttons', 1248],
  ['app-route', 'Field manager', 'Plan the route', 'Field manager app: a route with five numbered stops on a map', 1246],
  ['app-buildings', 'Field manager', 'Map the buildings', 'Field manager app: building outlines with labels on a map', 1246],
] as const
const Mottainai = () => (
  <>
    <ul className="phones">{APPS.map(([src, who, what, alt, h]) => <li key={src} className="rv"><img src={asset(`/projects/${src}.webp`)} width={560} height={h} alt={alt} loading="lazy" className={src} /><h4>{who}</h4><p>{what}</p></li>)}</ul>
    <p className="credit">Screens from the published apps on Google Play.</p>
    <Flow steps={[
      { title: 'Capture', text: 'Field teams record locations in the app, with or without a connection.', tools: [['Kotlin', 'kotlin'], ['Mapbox SDK', 'mapbox']] },
      { title: 'Manage', text: 'The map layers behind pickup and dispatch live in ArcGIS Online.', tools: [['ArcGIS', 'arcgis']] },
      { title: 'Route', text: 'A self-hosted engine orders the stops and sends the route to the driver.', tools: ['GraphHopper'] },
    ]} />
  </>
)

/* Move SMART */
const ROUTES = [
  { name: 'Shortest route', text: 'Less distance, more sun', len: 74, parts: [[8, 0], [30, 1], [6, 0], [38, 1], [18, 1]] },
  { name: 'Climate‑aware route', text: 'A little longer, mostly in shade', len: 100, parts: [[34, 0], [8, 1], [30, 0], [7, 1], [21, 0]] },
]
const Move = () => (
  <>
    <Photo src="street" w={1600} h={1066} by="You Le" alt="A person walking on a wide path shaded by large trees" />
    <div className="routes">
      {ROUTES.map((r) => <div key={r.name}><h4>{r.name}</h4><p>{r.text}</p><div className="bar rv" style={{ width: `${r.len}%` }} aria-hidden="true">{r.parts.map(([w, sun], i) => <i key={i} className={sun ? 'sun' : 'shade'} style={{ flexGrow: w }} />)}</div></div>)}
      <p className="key"><i className="shade" />Shade<i className="sun" />Direct sun<span>Illustration of the idea</span></p>
    </div>
    <Flow steps={[
      { title: 'Measure', text: 'Heat and vegetation from satellites, trees from a vision model, readings from our own sensors.', tools: [['Earth Engine', 'earthengine']] },
      { title: 'Score', text: 'Every street gets a comfort score, weighted with AHP.', tools: [['PostGIS', 'postgres']] },
      { title: 'Route', text: 'The routing engine uses the score as well as the distance.', tools: ['GraphHopper', ['FastAPI', 'fastapi'], ['Next.js', 'next']] },
    ]} />
  </>
)

/* GeoLLM: the architecture from the project report, redrawn */
const ARCH: { name: string; items: { t: string; x: string; tools: Tool[] }[]; next?: string }[] = [
  { name: 'Interface', next: 'Request and data', items: [
    { t: 'Ask', x: 'Type a request in plain English.', tools: [['React', 'react'], ['Tailwind', 'tailwind']] },
    { t: 'Add data', x: 'Upload GeoJSON, shapefile or GeoTIFF.', tools: [] },
    { t: 'View', x: 'See the result on the map.', tools: [] },
  ] },
  { name: 'Processing', next: 'Results', items: [
    { t: 'Receive', x: 'The API passes on the request and the data.', tools: [['Flask', 'flask'], ['FastAPI', 'fastapi']] },
    { t: 'Reason', x: 'The model reads both and writes GIS code.', tools: [['DeepSeek R1', 'deepseek']] },
    { t: 'Run', x: 'The code runs in a restricted environment.', tools: [['GDAL', 'gdal'], ['GeoPandas', 'geopandas']] },
  ] },
  { name: 'Data', items: [
    { t: 'Vector', x: 'Stored in a spatial database.', tools: [['PostgreSQL, PostGIS', 'postgres']] },
    { t: 'Raster', x: 'Stored as files in object storage.', tools: [['S3', 's3']] },
    { t: 'Versions', x: 'Every change to the data is tracked.', tools: [['GeoGig', 'branch']] },
  ] },
]
const GeoLlm = () => (
  <div className="arch rv">
    <p className="ask"><span>Example request</span>“Show the closest facility to every village.”</p>
    <div className="cols">{ARCH.map((c) => (
      <Fragment key={c.name}>
        <section><h4>{c.name}</h4><ol>{c.items.map((i) => <li key={i.t}><h5>{i.t}</h5><p>{i.x}</p>{i.tools.length > 0 && <Tech list={i.tools} />}</li>)}</ol></section>
        {c.next && <p className="link"><span>{c.next}</span><i aria-hidden="true" /></p>}
      </Fragment>
    ))}</div>
    <p className="back"><i aria-hidden="true" /><span>GeoServer publishes the result, and it appears on the user’s map.</span></p>
  </div>
)

const show: Record<Project['id'], () => ReactNode> = { forest: Forest, unccd: Unccd, nfms: Nfms, mottainai: Mottainai, move: Move, geollm: GeoLlm }

export function Projects() {
  const ref = useReveals()
  return (
    <div ref={ref}>
      {projects.map((p) => {
        const Show = show[p.id]
        return (
          <article key={p.id} id={`project-${p.id}`} className={`proj ${p.id}`} aria-labelledby={`p-${p.id}`}>
            {p.id === 'forest' && <Photo src="tree" h={1013} by="Guille B" sizes="100vw" className="lead-photo" alt="A person measuring the trunk of a large tree with a yellow tape" note="Measuring trunk size is how a field plot becomes a carbon estimate." />}
            <div className="wrap proj-grid">
              <div className="proj-copy"><div>
                <h3 id={`p-${p.id}`}>{p.title}</h3>
                <p className="lead">{p.what}</p>
                <dl><div><dt>Role</dt><dd>{p.role}</dd></div><div><dt>For</dt><dd>{p.client}</dd></div>{p.part && <div><dt>My part</dt><dd>{p.part}</dd></div>}</dl>
                {p.link && <a className="btn" href={p.link[1]} target="_blank" rel="noreferrer">{p.link[0]}</a>}
              </div></div>
              <div className="proj-show"><Show /></div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
