'use client'

import { Scrolly, type ScrollState } from '@/components/scrolly/Scrolly'
import { DemoNote } from '@/components/viz/primitives'
import { seg, viz } from '@/lib/viz'
import { cn } from '@/lib/utils'

const PROMPT = 'Map the urban heat island in Islamabad from Landsat.'
const CODE = [
  'import geopandas as gpd, rasterio',
  "aoi = gpd.read_file('islamabad.geojson')",
  "scene = landsat_scene(aoi, season='summer')",
  'lst = surface_temperature(scene)',
  'uhi = lst - lst[rural_mask(aoi)].mean()',
  "save_map(uhi, cmap='inferno')",
  'report(uhi.describe())',
]

export function GeoLlmStory() {
  return (
    <>
      <Scrolly steps={STEPS} graphic={(s) => <Graphic s={s} />} />
      <DemoNote>
        An illustration of how GeoLLM works, not a recorded session: the prompt and code are examples of the kind of request the team
        tested, and the maps are open-data images made for this site (surface temperature of Islamabad, and three land-cover maps of hills
        near Murree).
      </DemoNote>
    </>
  )
}

const STEPS = [
  {
    kicker: 'The request',
    title: 'Ask a geographic question in plain English',
    body: (
      <p>
        GeoLLM started from a simple question in early 2025: could a language model answer geographic questions using real spatial data?
        A user types a request; no code, no GIS menus.
      </p>
    ),
  },
  {
    kicker: 'The code',
    title: 'The model writes its own analysis',
    body: (
      <p>
        Our Flask backend sent each request to the DeepSeek R1 API, which planned the analysis and wrote Python geospatial code: which data
        to load, which method to use, what to output.
      </p>
    ),
  },
  {
    kicker: 'The sandbox',
    title: 'The code runs in a restricted environment',
    body: (
      <p>
        Generated code is never trusted blindly. It ran in a restricted execution environment, and only the maps and statistics came back to
        the React web interface.
      </p>
    ),
  },
  {
    kicker: 'The result',
    title: 'Maps and statistics in the browser',
    body: (
      <p>
        We tested it on urban heat-island mapping, land-cover classification, Voronoi-based facility allocation, feature extraction in
        Islamabad and road-accident hotspots. Every result looked convincing.
      </p>
    ),
  },
  {
    kicker: 'The platform',
    title: 'Shared data and version control',
    body: (
      <p>
        GeoLLM was one part of GeoGit Intelligence. GeoHub stored shared data, and SpatialGit, built on GeoGig, kept a version history of
        spatial data so every change could be traced.
      </p>
    ),
  },
  {
    kicker: 'The question',
    title: 'Was it the right answer?',
    body: (
      <>
        <p>
          Convincing is not the same as correct. Why did the model choose one method over another, and how accurate was it? In this
          open-data example, three land-cover maps of the same hills put 45% of pixels in a different class at least once, yet only 12%
          looked like real change.
        </p>
        <p>That question is now my first research interest: GeoAI that runs an analysis two ways and flags where the results disagree.</p>
      </>
    ),
  },
]

function Graphic({ s }: { s: ScrollState }) {
  const { step, progress: p } = s
  const chars = step === 0 ? Math.round(seg(p, 0.05, 0.7) * PROMPT.length) : PROMPT.length
  const lines = step < 1 ? 0 : step === 1 ? Math.round(seg(p, 0.05, 0.8) * CODE.length) : CODE.length
  const ran = step >= 2 && (step > 2 || p > 0.35)
  const showMap = step >= 3
  return (
    <div className="flex h-full flex-col justify-center gap-3">
      {step < 4 && (
        <>
          <div className="rounded-xl border border-line bg-surface p-3 shadow-sm">
            <p className="font-mono text-[10.5px] uppercase tracking-wider text-ink-3">Request</p>
            <p className="mt-1.5 min-h-[1.5em] text-[15px] text-ink">
              {PROMPT.slice(0, chars)}
              {chars < PROMPT.length && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-ink" />}
            </p>
          </div>
          <div className={cn('rounded-xl border border-[#1b2220] bg-[#1b2220] p-3 transition-opacity duration-500', step >= 1 ? 'opacity-100' : 'opacity-30')}>
            <p className="font-mono text-[10.5px] uppercase tracking-wider text-[#b9c1bd]">Generated Python</p>
            <pre className="mt-1.5 overflow-hidden font-mono text-[11.5px] leading-[1.6] text-[#f6f4ef]">
              {CODE.map((l, i) => (
                <span key={l} className="block">
                  {i < lines ? l : ' '}
                </span>
              ))}
            </pre>
            <p className={cn('mt-1 font-mono text-[11px]', ran ? 'text-[#7fd1c0]' : 'text-[#b9c1bd]')}>{ran ? '✓ ran in a restricted sandbox' : step >= 2 ? '… running' : ' '}</p>
          </div>
          <div className={cn('relative overflow-hidden rounded-xl border border-line bg-surface transition-all duration-700', showMap ? 'h-[38%] opacity-100' : 'h-0 opacity-0')}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={viz('movesmart/lst.webp')} alt="Surface temperature over Islamabad, cool blue to hot orange." className="absolute inset-0 h-full w-full object-cover" />
            <span className="absolute left-2 top-2 bg-surface/90 px-1.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink">Result map</span>
          </div>
        </>
      )}
      {step === 4 && <VersionGraph p={p} />}
      {step === 5 && <Disagree p={p} />}
    </div>
  )
}

function VersionGraph({ p }: { p: number }) {
  const n = Math.max(1, Math.round(seg(p, 0, 0.8) * 6))
  return (
    <div className="rounded-xl border border-line bg-surface p-4">
      <p className="font-mono text-[10.5px] uppercase tracking-wider text-ink-3">GeoGit Intelligence</p>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[12.5px]">
        {['GeoLLM · ask and run', 'GeoHub · shared data', 'SpatialGit · versions'].map((t) => (
          <div key={t} className="rounded-lg border border-line bg-paper px-2 py-3 text-ink">
            {t}
          </div>
        ))}
      </div>
      <svg viewBox="0 0 320 90" className="mt-4 w-full" role="img" aria-label="A version history of a spatial dataset, with a branch and a merge.">
        <line x1="20" x2="300" y1="30" y2="30" stroke="#d6cfc2" strokeWidth="2" />
        <path d="M110 30 C130 30 130 65 150 65 L230 65 C250 65 250 30 270 30" fill="none" stroke="#d6cfc2" strokeWidth="2" />
        {[20, 70, 110, 190, 270, 300].map((x, i) => (
          <circle key={x} cx={x} cy={30} r="7" fill={i < n ? '#b8452a' : '#fff'} stroke="#b8452a" strokeWidth="2" />
        ))}
        {[150, 230].map((x, i) => (
          <circle key={x} cx={x} cy={65} r="7" fill={i + 3 < n ? '#347684' : '#fff'} stroke="#347684" strokeWidth="2" />
        ))}
        <text x="20" y="86" fontSize="10" fill="#7c8481" fontFamily="var(--font-mono)">
          every edit to the data is a traceable commit
        </text>
      </svg>
    </div>
  )
}

function Disagree({ p }: { p: number }) {
  const t = seg(p, 0.1, 0.7)
  return (
    <div className="grid grid-cols-3 gap-2">
      {[
        ['jfrel/lc_2018.webp', 'Map A'],
        ['jfrel/lc_2020.webp', 'Map B'],
        ['jfrel/change_raw.webp', 'Where they disagree'],
      ].map(([src, label], i) => (
        <figure key={src} className="rounded-lg border border-line bg-surface p-1 transition-opacity duration-500" style={{ opacity: i < 2 ? 1 : 0.15 + 0.85 * t }}>
          <div className="relative aspect-[883/1000] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={viz(src)} alt={label} className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <figcaption className="px-1 pt-1.5 font-mono text-[10.5px] text-ink-3">{label}</figcaption>
        </figure>
      ))}
      <p className="col-span-3 mt-2 text-[13px] leading-snug text-ink-2">
        Maps made on their own for 2018, 2020 and 2024 put <strong className="text-ink">45%</strong> of pixels in a different class at least
        once; only 12% looked like real change. Checking an answer a second way is how you find out.
      </p>
    </div>
  )
}
