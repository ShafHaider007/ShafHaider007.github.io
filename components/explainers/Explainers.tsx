'use client'

import { type CSSProperties, useEffect, useState } from 'react'
import type { ExplainerKey } from '@/lib/projects'
import { useCycle, usePrefersReducedMotion } from '@/lib/hooks'
import { cn } from '@/lib/utils'
import { viz } from '@/lib/viz'
import { ExplainerFrame, Pill, StepFlow, type Step } from './Flow'

/* ---------- small building blocks (spans and SVG only: they sit inside buttons) ---------- */

function Img({ src, className, style }: { src: string; className?: string; style?: CSSProperties }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={viz(src)} alt="" loading="lazy" decoding="async" className={cn('absolute inset-0 h-full w-full object-cover', className)} style={style} />
}

const T = 'transition-all duration-700 ease-out'

function Bars({ rows, active }: { rows: { label: string; w: number; color: string }[]; active: boolean }) {
  return (
    <span className="flex w-[82%] flex-col gap-1.5">
      {rows.map((r, i) => (
        <span key={r.label} className="flex items-center gap-2">
          <span className="w-12 shrink-0 text-right font-mono text-[10px] text-ink-3">{r.label}</span>
          <span className="h-2.5 flex-1 rounded-full bg-slate-200">
            <span className={cn('block h-full rounded-full', T)} style={{ width: active ? `${r.w}%` : '8%', background: r.color, transitionDelay: `${i * 120}ms` }} />
          </span>
        </span>
      ))}
    </span>
  )
}

/* ---------- forest carbon ---------- */

const forestSteps: Step[] = [
  {
    title: 'Three dates of imagery',
    text: '2016, 2020 and 2024, prepared to the same standard so change can be compared.',
    visual: (a) => (
      <span className="relative h-[84px] w-[120px]">
        {['jfrel/rgb_2018.webp', 'jfrel/rgb_2020.webp', 'jfrel/rgb_2024.webp'].map((s, i) => (
          <span
            key={s}
            className={cn('absolute h-[64px] w-[84px] overflow-hidden rounded-md border-2 border-white shadow', T)}
            style={{ left: a ? i * 18 : 18, top: a ? i * 10 : 10, transitionDelay: `${i * 80}ms` }}
          >
            <Img src={s} />
          </span>
        ))}
      </span>
    ),
  },
  {
    title: 'Radar fills cloud gaps',
    text: 'SAR sees through cloud, so fusing it with optical data fills the gaps.',
    visual: (a) => (
      <span className="relative h-[84px] w-[132px] overflow-hidden rounded-md">
        <Img src="jfrel/rgb_2024.webp" />
        {[
          [10, 8, 46],
          [60, 30, 54],
          [30, 52, 40],
        ].map(([l, t, w], i) => (
          <span key={i} className={cn('absolute rounded-full bg-white blur-[6px]', T)} style={{ left: l, top: t, width: w, height: w * 0.6, opacity: a ? 0 : 0.95, transitionDelay: `${i * 150}ms` }} />
        ))}
        <Pill tone="teal" className="absolute bottom-1 left-1">
          SAR + optical
        </Pill>
      </span>
    ),
  },
  {
    title: 'Deep learning classifies land cover',
    text: 'TempCNN and L-TAE read each pixel’s time series, trained on Collect Earth and field samples.',
    visual: (a) => (
      <svg viewBox="0 0 140 84" className="h-[84px] w-[140px]" aria-hidden>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const y = [50, 44, 30, 22, 26, 38, 46, 52][i]
          return <circle key={i} cx={10 + i * 9} cy={y} r={3} className={cn('transition-colors duration-300')} fill={a ? '#0d9488' : '#cbd5e1'} style={{ transitionDelay: `${i * 90}ms` }} />
        })}
        <path d="M84 42 H96" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#ah)" />
        <defs>
          <marker id="ah" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 z" fill="#94a3b8" />
          </marker>
        </defs>
        <rect x="98" y="24" width="38" height="36" rx="6" fill={a ? '#0f766e' : '#e2e8f0'} className="transition-colors duration-500" />
        <text x="117" y="40" textAnchor="middle" fontSize="7.5" fill={a ? '#fff' : '#475569'} fontFamily="var(--font-mono)">
          TempCNN
        </text>
        <text x="117" y="51" textAnchor="middle" fontSize="7.5" fill={a ? '#fff' : '#475569'} fontFamily="var(--font-mono)">
          L-TAE
        </text>
        <text x="40" y="74" textAnchor="middle" fontSize="7" fill="#64748b" fontFamily="var(--font-mono)">
          one pixel over time
        </text>
      </svg>
    ),
  },
  {
    title: 'Land-cover maps in IPCC classes',
    text: 'One consistent map per date, ready for comparison.',
    visual: (a) => (
      <span className="relative h-[84px] w-[132px] overflow-hidden rounded-md">
        <Img src="jfrel/rgb_2024.webp" />
        <span className={cn('absolute inset-0', T)} style={{ clipPath: a ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)' }}>
          <Img src="jfrel/lc_2024.webp" />
        </span>
      </span>
    ),
  },
  {
    title: 'Transitions show where forest went',
    text: 'Transition analysis in Python and ArcGIS Pro maps deforestation between dates.',
    visual: (a) => (
      <Bars
        active={a}
        rows={[
          { label: 'forest', w: 78, color: '#265c3a' },
          { label: '→ crop', w: 34, color: '#e2be5c' },
          { label: '→ built', w: 22, color: '#b8452a' },
        ]}
      />
    ),
  },
  {
    title: 'Canopy model catches thinning',
    text: 'A Random Forest canopy-cover model counts a drop between density classes only above set change and patch-size thresholds.',
    visual: (a) => (
      <svg viewBox="0 0 140 84" className="h-[84px] w-[140px]" aria-hidden>
        {[
          ['Dense', 18, '#1f5136'],
          ['Medium', 42, '#4d8a54'],
          ['Open', 66, '#a7c58a'],
        ].map(([l, x, c], i) => (
          <g key={l as string}>
            <rect x={(x as number) + 6} y={a ? 18 + i * 14 : 18} width="22" height={a ? 52 - i * 14 : 52} rx="3" fill={c as string} className="transition-all duration-700" />
            <text x={(x as number) + 17} y="80" textAnchor="middle" fontSize="7" fill="#64748b" fontFamily="var(--font-mono)">
              {l}
            </text>
          </g>
        ))}
        <line x1="10" x2="132" y1="36" y2="36" stroke="#b8452a" strokeDasharray="3 3" />
        <text x="132" y="31" textAnchor="end" fontSize="7" fill="#b8452a" fontFamily="var(--font-mono)">
          threshold
        </text>
      </svg>
    ),
  },
  {
    title: 'Checked against high-res imagery',
    text: 'A random sample of high-resolution images validates the degradation map.',
    visual: (a) => (
      <span className="relative h-[84px] w-[132px] overflow-hidden rounded-md">
        <Img src="jfrel/canopy_2024.webp" />
        <svg viewBox="0 0 132 84" className="absolute inset-0" aria-hidden>
          {Array.from({ length: 15 }, (_, i) => {
            const x = 14 + (i % 5) * 26
            const y = 14 + Math.floor(i / 5) * 26
            return <circle key={i} cx={x} cy={y} r={5} fill={a ? '#0d9488' : '#fff'} stroke="#0f172a" strokeWidth="1" className="transition-colors" style={{ transitionDelay: `${i * 50}ms` }} />
          })}
        </svg>
      </span>
    ),
  },
  {
    title: 'Into carbon accounting',
    text: 'The datasets were combined with field inventories for IPCC-aligned carbon accounting.',
    visual: (a) => (
      <span className="flex flex-col items-center gap-1 font-mono text-[12px] text-ink">
        <span className={cn('rounded-md border px-2 py-1', T, a ? 'border-teal-300 bg-teal-50' : 'border-line bg-white')}>area of change</span>
        <span className="text-ink-3">×</span>
        <span className={cn('rounded-md border px-2 py-1', T, a ? 'border-teal-300 bg-teal-50' : 'border-line bg-white')} style={{ transitionDelay: '200ms' }}>
          field emission factor
        </span>
      </span>
    ),
  },
]

/* ---------- UNCCD ---------- */

function ResolutionCompare() {
  const reduced = usePrefersReducedMotion()
  const [x, setX] = useState(50)
  const [touched, setTouched] = useState(false)
  useEffect(() => {
    if (reduced || touched) return
    let t = 0
    const id = window.setInterval(() => {
      t += 1
      setX(50 + 38 * Math.sin(t / 22))
    }, 50)
    return () => window.clearInterval(id)
  }, [reduced, touched])
  return (
    <div className="mb-4">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-slate-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={viz('unccd/rgb_2024_300m.png')} alt="The test area resampled to 300 m pixels: fields blur into blocks." className="absolute inset-0 h-full w-full object-cover [image-rendering:pixelated]" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${x}%)` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={viz('unccd/rgb_2024.webp')} alt="The same area at 30 m: individual fields are visible." className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(15,23,42,0.3)]" style={{ left: `${x}%` }} />
        <span className="absolute left-2 top-2 rounded-md bg-white/90 px-2 py-0.5 font-mono text-[11px] text-ink">~300 m default</span>
        <span className="absolute right-2 top-2 rounded-md bg-white/90 px-2 py-0.5 font-mono text-[11px] text-ink">30 m</span>
      </div>
      <label className="mt-2 flex items-center gap-3 text-[12.5px] text-ink-2">
        <span className="shrink-0">Compare</span>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(x)}
          onChange={(e) => {
            setTouched(true)
            setX(Number(e.target.value))
          }}
          className="w-full accent-teal-700"
          aria-label="Move the divider between the 300 m and 30 m views"
        />
      </label>
      <p className="mt-1 text-[12.5px] leading-snug text-ink-3">
        One Sentinel-2 image of the Cholistan desert edge, shown at 30 m and resampled to 300 m. At the default resolution, new fields
        and the land between them merge into single pixels.
      </p>
    </div>
  )
}

const unccdSteps: Step[] = [
  {
    title: 'Plant productivity',
    text: 'Is the land growing more or less over time?',
    visual: (a) => (
      <span className="relative h-[84px] w-[132px] overflow-hidden rounded-md">
        <Img src="unccd/prod.webp" className={T} style={{ filter: a ? 'none' : 'grayscale(1)' }} />
      </span>
    ),
  },
  {
    title: 'Land cover',
    text: 'Has the land cover changed for better or worse?',
    visual: (a) => (
      <span className="relative h-[84px] w-[132px] overflow-hidden rounded-md">
        <Img src="unccd/lc.webp" className={T} style={{ filter: a ? 'none' : 'grayscale(1)' }} />
      </span>
    ),
  },
  {
    title: 'Soil organic carbon',
    text: 'Is carbon in the soil going up or down?',
    visual: (a) => (
      <span className="relative h-[84px] w-[132px] overflow-hidden rounded-md">
        <Img src="unccd/soc.webp" className={T} style={{ filter: a ? 'none' : 'grayscale(1)' }} />
      </span>
    ),
  },
  {
    title: '“One out, all out”',
    text: 'Land counts as degraded if any one measure declines: SDG Indicator 15.3.1.',
    visual: (a) => (
      <span className="flex items-center gap-2">
        <span className="flex flex-col gap-1">
          <Pill tone="teal">↑ growth</Pill>
          <Pill tone="teal">↑ cover</Pill>
          <Pill tone={a ? 'red' : 'slate'}>↓ carbon</Pill>
        </span>
        <span className="text-ink-3">→</span>
        <span className={cn('rounded-md px-2 py-1 font-mono text-[11px] text-white', T)} style={{ background: a ? '#b8452a' : '#64748b' }}>
          degraded
        </span>
      </span>
    ),
  },
  {
    title: 'National picture, and who is exposed',
    text: 'Degradation and drought mapped across Pakistan, with the people exposed to both.',
    visual: (a) => (
      <span className="relative h-[84px] w-[132px] overflow-hidden rounded-md">
        <Img src="unccd/combined.webp" />
        <span className={cn('absolute bottom-1 right-1 flex gap-0.5 rounded bg-white/90 px-1 py-0.5', T)} style={{ opacity: a ? 1 : 0 }}>
          {[0, 1, 2, 3].map((i) => (
            <svg key={i} viewBox="0 0 10 14" className="h-3 w-2.5" aria-hidden>
              <circle cx="5" cy="3" r="2.5" fill="#0f172a" />
              <path d="M1 14 V8 a4 4 0 0 1 8 0 V14z" fill="#0f172a" />
            </svg>
          ))}
        </span>
      </span>
    ),
  },
  {
    title: 'Run on a supercomputer node',
    text: '30 m for a whole country is heavy; the analysis ran on a NUST supercomputer node.',
    visual: (a) => (
      <svg viewBox="0 0 120 84" className="h-[84px] w-[120px]" aria-hidden>
        {[0, 1, 2, 3].map((r) => (
          <g key={r}>
            <rect x="30" y={10 + r * 17} width="60" height="13" rx="2" fill="#1e293b" />
            {[0, 1, 2, 3, 4].map((c) => (
              <circle key={c} cx={38 + c * 6} cy={16.5 + r * 17} r="1.6" fill={a && (r + c) % 2 === 0 ? '#2dd4bf' : '#475569'} className="transition-colors duration-300" style={{ transitionDelay: `${(r * 5 + c) * 40}ms` }} />
            ))}
          </g>
        ))}
      </svg>
    ),
  },
  {
    title: 'Quality control and documentation',
    text: 'The team prepares, reviews and documents every dataset and Trends.Earth output.',
    visual: (a) => (
      <span className="flex flex-col gap-1 font-mono text-[11px] text-ink-2">
        {['consistent methods', 'quality checks', 'documentation'].map((t, i) => (
          <span key={t} className="flex items-center gap-1.5">
            <span className={cn('grid h-3.5 w-3.5 place-items-center rounded-sm text-[9px] text-white', T)} style={{ background: a ? '#0d9488' : '#cbd5e1', transitionDelay: `${i * 150}ms` }}>
              ✓
            </span>
            {t}
          </span>
        ))}
      </span>
    ),
  },
  {
    title: 'Provincial workshops',
    text: 'Government and technical staff learn how the evidence is made and how to review it.',
    visual: (a) => (
      <svg viewBox="0 0 120 84" className="h-[84px] w-[120px]" aria-hidden>
        <rect x="22" y="8" width="76" height="44" rx="3" fill="#fff" stroke="#cbd5e1" />
        <polyline points="30,44 44,34 58,38 72,22 90,26" fill="none" stroke={a ? '#0f766e' : '#94a3b8'} strokeWidth="2" className="transition-colors duration-500" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <circle cx={26 + i * 17} cy="64" r="4" fill="#475569" />
            <path d={`M${20 + i * 17} 80 a6 6 0 0 1 12 0z`} fill="#475569" />
          </g>
        ))}
      </svg>
    ),
  },
]

/* ---------- NFMS ---------- */

const nfmsSteps: Step[] = [
  {
    title: 'Layers arrive on different grids',
    text: 'Different formats, cell sizes and projections.',
    visual: (a) => (
      <svg viewBox="0 0 120 84" className="h-[84px] w-[120px]" aria-hidden>
        {[
          ['#0f766e', -12, -10, -8],
          ['#0ea5e9', 10, 6, 6],
          ['#b8452a', 2, -4, 14],
        ].map(([c, r, dx, dy], i) => (
          <g key={i} style={{ transform: a ? `translate(${dx}px,${dy}px) rotate(${r}deg)` : 'none', transformOrigin: '60px 42px', transition: 'transform 700ms ease-out' }}>
            <rect x="35" y="17" width="50" height="50" fill="none" stroke={c as string} strokeWidth="1.5" />
            <path d="M52 17 V67 M68 17 V67 M35 34 H85 M35 50 H85" stroke={c as string} strokeWidth="0.6" />
          </g>
        ))}
      </svg>
    ),
  },
  {
    title: 'Harmonised with Python and GDAL',
    text: 'Every raster is brought onto one grid and one projection.',
    visual: (a) => (
      <svg viewBox="0 0 120 84" className="h-[84px] w-[120px]" aria-hidden>
        {[0, 1, 2].map((i) => (
          <g key={i} style={{ transform: a ? `translate(${(i - 1) * 3}px,${(i - 1) * -3}px)` : `translate(${(i - 1) * 14}px,${(i - 1) * 8}px) rotate(${(i - 1) * 10}deg)`, transformOrigin: '60px 42px', transition: 'transform 700ms ease-out' }}>
            <rect x="35" y="17" width="50" height="50" fill={['#ccfbf1', '#e0f2fe', '#fee2e2'][i]} fillOpacity="0.6" stroke="#0f172a" strokeWidth="0.8" />
          </g>
        ))}
      </svg>
    ),
  },
  {
    title: 'Automatic QA/QC',
    text: 'Systematic checks before anything is published.',
    visual: (a) => (
      <span className="flex flex-col gap-1 font-mono text-[11px] text-ink-2">
        {['coverage', 'value ranges', 'class codes', 'projection'].map((t, i) => (
          <span key={t} className="flex items-center gap-1.5">
            <span className={cn('grid h-3.5 w-3.5 place-items-center rounded-sm text-[9px] text-white', T)} style={{ background: a ? '#0d9488' : '#cbd5e1', transitionDelay: `${i * 140}ms` }}>
              ✓
            </span>
            {t}
          </span>
        ))}
      </span>
    ),
  },
  {
    title: 'Cut into MBTiles',
    text: 'Small tiles for every zoom level, so a browser loads only what is on screen.',
    visual: (a) => (
      <svg viewBox="0 0 120 84" className="h-[84px] w-[120px]" aria-hidden>
        {[1, 2, 4].map((n, lvl) => {
          const size = 22
          const x0 = 10 + lvl * 37
          return (
            <g key={n}>
              {Array.from({ length: n * n }, (_, k) => (
                <rect key={k} x={x0 + (k % n) * (size / n)} y={30 + Math.floor(k / n) * (size / n)} width={size / n} height={size / n} fill={a ? '#99f6e4' : '#e2e8f0'} stroke="#0f766e" strokeWidth="0.5" className="transition-colors" style={{ transitionDelay: `${lvl * 200 + k * 15}ms` }} />
              ))}
              <text x={x0 + 11} y="66" textAnchor="middle" fontSize="7" fill="#64748b" fontFamily="var(--font-mono)">
                z{5 + lvl}
              </text>
            </g>
          )
        })}
      </svg>
    ),
  },
  {
    title: 'Published through a tile server',
    text: 'Validated layers become map services for the platform.',
    visual: (a) => (
      <svg viewBox="0 0 120 84" className="h-[84px] w-[120px]" aria-hidden>
        <rect x="14" y="22" width="30" height="40" rx="3" fill="#1e293b" />
        <circle cx="22" cy="30" r="1.8" fill={a ? '#2dd4bf' : '#475569'} />
        <circle cx="22" cy="38" r="1.8" fill={a ? '#2dd4bf' : '#475569'} />
        <path d="M48 42 H96" stroke="#0f766e" strokeWidth="1.5" strokeDasharray="4 4" className={a ? 'anim-dash' : ''} />
        <rect x="96" y="34" width="14" height="14" fill="#99f6e4" stroke="#0f766e" />
      </svg>
    ),
  },
  {
    title: 'Fast layers in the web map',
    text: 'Large Earth-observation outputs become responsive layers in the Next.js platform.',
    visual: (a) => (
      <span className="relative h-[84px] w-[132px] overflow-hidden rounded-md border border-line bg-white">
        <span className="absolute inset-x-0 top-0 flex h-3 items-center gap-0.5 bg-slate-100 px-1">
          <span className="h-1 w-1 rounded-full bg-red-400" />
          <span className="h-1 w-1 rounded-full bg-amber-400" />
          <span className="h-1 w-1 rounded-full bg-green-400" />
        </span>
        <span className="absolute inset-x-0 bottom-0 top-3 overflow-hidden">
          <Img src="posters/nfms_b.webp" className={T} style={{ transform: a ? 'scale(1.12)' : 'scale(1)' }} />
        </span>
      </span>
    ),
  },
]

/* ---------- Move SMART ---------- */

const moveSteps: Step[] = [
  {
    title: 'Surface heat from satellites',
    text: 'Landsat, Sentinel-2 and MODIS in Google Earth Engine: up to 12 °C urban heat island.',
    visual: () => (
      <span className="relative h-[84px] w-[132px] overflow-hidden rounded-md">
        <Img src="movesmart/lst.webp" />
      </span>
    ),
  },
  {
    title: 'Vegetation and shade',
    text: 'Greener areas were cooler: r = −0.72 between vegetation and surface temperature.',
    visual: () => (
      <span className="relative h-[84px] w-[132px] overflow-hidden rounded-md">
        <Img src="movesmart/ndvi.webp" />
      </span>
    ),
  },
  {
    title: 'Trees found in street photos',
    text: 'A fine-tuned trunk detector (about 75% mAP) found more than 1,200 trees.',
    visual: (a) => (
      <svg viewBox="0 0 132 84" className="h-[84px] w-[132px]" aria-hidden>
        <rect width="132" height="84" fill="#e0f2fe" />
        <rect y="58" width="132" height="26" fill="#cbd5e1" />
        {[20, 62, 104].map((x, i) => (
          <g key={x}>
            <circle cx={x} cy="26" r="15" fill="#4d8a54" />
            <rect x={x - 3} y="34" width="6" height="26" fill="#7c5a3a" />
            <rect x={x - 8} y="30" width="16" height="32" fill="none" stroke="#0d9488" strokeWidth="1.5" style={{ opacity: a ? 1 : 0, transition: 'opacity 300ms', transitionDelay: `${i * 200}ms` }} />
          </g>
        ))}
      </svg>
    ),
  },
  {
    title: 'Home-built sensors',
    text: 'ESP32 and Raspberry Pi units recorded temperature and humidity on the ground.',
    visual: (a) => (
      <svg viewBox="0 0 132 84" className="h-[84px] w-[132px]" aria-hidden>
        <rect x="30" y="20" width="56" height="40" rx="4" fill="#0f5132" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={34 + i * 8} y="56" width="3" height="8" fill="#cbd5e1" />
        ))}
        <rect x="44" y="30" width="20" height="16" rx="1" fill="#1e293b" />
        <circle cx="78" cy="28" r="2" fill={a ? '#22c55e' : '#334155'} className="transition-colors" />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M92 ${30 - i * 6} a${8 + i * 6} ${8 + i * 6} 0 0 1 0 ${20 + i * 12}`} fill="none" stroke="#0f766e" strokeWidth="1.2" style={{ opacity: a ? 1 : 0.15, transition: 'opacity 400ms', transitionDelay: `${i * 150}ms` }} />
        ))}
        <text x="58" y="78" textAnchor="middle" fontSize="7.5" fill="#64748b" fontFamily="var(--font-mono)">
          °C · humidity
        </text>
      </svg>
    ),
  },
  {
    title: 'A comfort score per street',
    text: 'AHP weights heat, shade and street type; PostGIS scores every road segment.',
    visual: (a) => (
      <Bars
        active={a}
        rows={[
          { label: 'heat', w: 70, color: '#ea580c' },
          { label: 'shade', w: 52, color: '#16a34a' },
          { label: 'street', w: 34, color: '#64748b' },
        ]}
      />
    ),
  },
  {
    title: 'Cooler routes, minutes away',
    text: 'Customised GraphHopper routing and 5–30 minute walking areas.',
    visual: () => (
      <span className="relative h-[84px] w-[132px] overflow-hidden rounded-md">
        <Img src="posters/movesmart_b.webp" />
      </span>
    ),
  },
  {
    title: 'Plan with your hands',
    text: 'Tangible Landscape and VR let planners add trees to a hotspot and see the effect at once.',
    visual: (a) => (
      <svg viewBox="0 0 132 84" className="h-[84px] w-[132px]" aria-hidden>
        <path d="M14 62 L66 44 L118 62 L66 80 Z" fill="#e7d3a8" stroke="#a16207" strokeWidth="0.8" />
        {[
          [52, 58],
          [70, 62],
          [84, 56],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="5" fill="#16a34a" style={{ opacity: a ? 1 : 0, transition: 'opacity 300ms', transitionDelay: `${i * 200}ms` }} />
        ))}
        <rect x="46" y="10" width="40" height="18" rx="9" fill="#1e293b" />
        <rect x="52" y="15" width="11" height="8" rx="3" fill="#2dd4bf" />
        <rect x="69" y="15" width="11" height="8" rx="3" fill="#2dd4bf" />
      </svg>
    ),
  },
  {
    title: 'A working platform',
    text: 'Next.js, Mapbox GL, FastAPI and PostGIS. Selected from across NUST for COP29.',
    visual: (a) => (
      <span className="flex flex-col items-center gap-1.5">
        <span className={cn('rounded-full px-3 py-1 text-[12px] font-semibold text-white', T)} style={{ background: a ? 'linear-gradient(90deg,#0f766e,#0369a1)' : '#64748b' }}>
          COP29 · Baku
        </span>
        <span className="font-mono text-[10.5px] text-ink-3">Grade A · both semesters</span>
      </span>
    ),
  },
]

/* ---------- GeoLLM ---------- */

const CODE = [
  "import geopandas as gpd, rasterio",
  "aoi = gpd.read_file('islamabad.geojson')",
  "lst = surface_temperature('landsat8', aoi)",
  "uhi = lst - lst[rural_mask].mean()",
  "save_map(uhi, cmap='inferno')",
  "report(uhi.describe())",
]

function GeoLlmPanel() {
  const [ref, step] = useCycle<HTMLDivElement>(CODE.length + 3, 900)
  const shown = step === -1 ? CODE.length + 3 : step
  const lines = Math.min(CODE.length, shown)
  const ran = shown > CODE.length
  const done = shown > CODE.length + 1
  return (
    <div ref={ref} className="grid gap-3 lg:grid-cols-[1fr_1.25fr_1fr]">
      <div className="rounded-xl border border-line bg-white p-3">
        <p className="font-mono text-[11px] text-ink-3">1 · You ask</p>
        <p className="mt-2 rounded-lg rounded-tl-sm bg-slate-100 px-3 py-2 text-[13.5px] text-ink">Map the urban heat island in Islamabad from Landsat.</p>
        <p className="mt-3 font-mono text-[11px] text-ink-3">The model plans the analysis and writes Python.</p>
        <p className="mt-4 font-mono text-[11px] text-ink-3">Tested on</p>
        <ul className="mt-1.5 flex flex-wrap gap-1.5">
          {['Urban heat island', 'Land-cover classification', 'Voronoi allocation', 'Feature extraction', 'Accident hotspots'].map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
        <p className="font-mono text-[11px] text-slate-400">2 · It writes and runs code</p>
        <pre className="mt-2 min-h-[132px] overflow-hidden font-mono text-[11.5px] leading-[1.6] text-slate-100">
          {CODE.map((l, i) => (
            <span key={l} className="block">
              {i < lines ? l : '\u00a0'}
            </span>
          ))}
        </pre>
        <p className={cn('mt-1 font-mono text-[11px] transition-colors', ran ? 'text-teal-300' : 'text-slate-400')}>{ran ? '✓ ran in a restricted sandbox' : '… waiting'}</p>
      </div>
      <div className="rounded-xl border border-line bg-white p-3">
        <p className="font-mono text-[11px] text-ink-3">3 · Map and statistics</p>
        <div className="relative mt-2 aspect-[4/3] overflow-hidden rounded-lg bg-slate-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={viz('movesmart/lst.webp')} alt="" className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500" style={{ opacity: done ? 1 : 0.15 }} />
        </div>
        <p className="mt-2 rounded-lg border border-dashed border-teal-400 bg-teal-50 px-2 py-1.5 text-[12px] leading-snug text-teal-900">
          Next question: was this the right method? Run it a second way and flag where the results disagree.
        </p>
      </div>
    </div>
  )
}

/* ---------- public component ---------- */

const META: Record<ExplainerKey, { title: string; note: string }> = {
  forest: {
    title: 'From three dates of imagery to carbon accounting',
    note: 'An illustration of the study’s workflow. Thumbnails are open Sentinel-2 images of a test area near Murree, not the study’s data or results.',
  },
  unccd: {
    title: 'Why 30 m matters, and how the indicator is built',
    note: 'An illustration of the national workflow. Map thumbnails come from an open-data test area in Cholistan, not Pakistan’s reported figures.',
  },
  nfms: { title: 'From raw national rasters to a fast web map', note: 'An illustration of the raster and map-delivery workflow.' },
  movesmart: {
    title: 'How Move SMART turns heat and shade into routes',
    note: 'An illustration of the system. Map thumbnails were recomputed for this site from open data.',
  },
  geollm: {
    title: 'Plain English in, analysis out',
    note: 'An illustration of how GeoLLM works. The prompt and code are examples, not a recorded session; the map is an open-data surface-temperature image of Islamabad.',
  },
}

export function Explainer({ kind }: { kind: ExplainerKey }) {
  const m = META[kind]
  return (
    <ExplainerFrame title={m.title} note={m.note}>
      {kind === 'forest' && <StepFlow steps={forestSteps} />}
      {kind === 'unccd' && (
        <>
          <ResolutionCompare />
          <StepFlow steps={unccdSteps} />
        </>
      )}
      {kind === 'nfms' && <StepFlow steps={nfmsSteps} cols="lg:grid-cols-3" />}
      {kind === 'movesmart' && <StepFlow steps={moveSteps} />}
      {kind === 'geollm' && <GeoLlmPanel />}
    </ExplainerFrame>
  )
}

/** Compact visual for project lists: the first panel of each explainer, without interaction. */
export function ExplainerPreview({ kind }: { kind: ExplainerKey }) {
  if (kind === 'geollm') {
    return (
      <div className="relative grid aspect-[16/10] grid-cols-2 gap-2 overflow-hidden rounded-xl bg-slate-900 p-3">
        <div className="flex flex-col gap-2">
          <p className="rounded-lg rounded-tl-sm bg-slate-700 px-2.5 py-1.5 text-[12px] text-white">Map the urban heat island in Islamabad.</p>
          <pre className="overflow-hidden font-mono text-[10.5px] leading-[1.6] text-teal-200">{CODE.slice(0, 4).join('\n')}</pre>
        </div>
        <div className="relative overflow-hidden rounded-lg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={viz('movesmart/lst.webp')} alt="" className="absolute inset-0 h-full w-full object-cover" />
        </div>
      </div>
    )
  }
  const src = { forest: 'posters/jfrel_b.webp', unccd: 'posters/unccd_b.webp', nfms: 'posters/nfms_b.webp', movesmart: 'posters/movesmart_b.webp' }[kind]
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-slate-100">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={viz(src)} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
    </div>
  )
}
