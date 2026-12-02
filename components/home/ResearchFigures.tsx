'use client'

import type { ReactNode } from 'react'
import { useReveal } from '@/lib/hooks'
import { viz } from '@/lib/viz'

function Frame({ children, n, caption }: { children: ReactNode; n: number; caption: ReactNode }) {
  return (
    <figure>
      <div className="card overflow-hidden p-1.5">{children}</div>
      <figcaption className="figure-caption">
        <span className="font-semibold text-ink">Figure {n}.</span> {caption}
      </figcaption>
    </figure>
  )
}

/** Two images of the same place; the later one wipes across the earlier one when the figure comes into view. */
function YearWipe({ a, b, labelA, labelB, alts, aspect }: { a: string; b: string; labelA: string; labelB: string; alts: [string, string]; aspect: string }) {
  const [ref, on] = useReveal<HTMLDivElement>(0.5)
  return (
    <div ref={ref} className="relative overflow-hidden bg-plate" style={{ aspectRatio: aspect }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={viz(a)} alt={alts[0]} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      <div data-animate className="absolute inset-0 transition-[clip-path] duration-[1800ms] ease-[cubic-bezier(.65,0,.35,1)]" style={{ clipPath: on ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={viz(b)} alt={alts[1]} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      </div>
      <span className="absolute left-2 top-2 rounded-[2px] bg-surface/90 px-1.5 py-0.5 font-mono text-[11px] text-ink">
        {labelA} → {labelB}
      </span>
    </div>
  )
}

export function VerifyFigure({ n }: { n: number }) {
  return (
    <Frame
      n={n}
      caption={
        <>
          Three land-cover maps of the same hills near Murree, each classified on its own (2018, 2020, 2024), then the pixels whose class
          changes at least once: 45% of the area. After plausibility rules only 12% remains, so most of the apparent change was map
          error. Made for this site from open data.
        </>
      }
    >
      <YearWipe
        a="jfrel/lc_2020.webp"
        b="jfrel/change_raw.webp"
        labelA="one map"
        labelB="where maps disagree"
        aspect="883 / 1000"
        alts={[
          'Land-cover map of the hills near Murree for 2020.',
          'Map of pixels whose land-cover class changes at least once between three independently made maps.',
        ]}
      />
    </Frame>
  )
}

export function ForestFigure({ n }: { n: number }) {
  return (
    <Frame
      n={n}
      caption={
        <>
          Canopy density from spectral unmixing, open-data test area near Murree: September 2018, wiping to September 2024.
          Darker green means denser canopy; degradation shows up as a fall in density inside the forest. Made for this site, not
          results from the forest-carbon study.
        </>
      }
    >
      <YearWipe
        a="jfrel/canopy_2018.webp"
        b="jfrel/canopy_2024.webp"
        labelA="2018"
        labelB="2024"
        aspect="883 / 1000"
        alts={[
          'Canopy density map for 2018: dense forest in dark green along the ridges, open land in off-white.',
          'Canopy density map for 2024 of the same hills.',
        ]}
      />
    </Frame>
  )
}

export function DrylandFigure({ n }: { n: number }) {
  const [ref, on] = useReveal<HTMLDivElement>(0.4)
  const chips = [
    { label: 'Plant growth (productivity)', v: 'Improved', up: true },
    { label: 'Land cover', v: 'Improved', up: true },
    { label: 'Soil organic carbon', v: 'Degraded', up: false },
  ]
  return (
    <Frame
      n={n}
      caption={
        <>
          Edge of the Cholistan desert in Sentinel-2 images from autumn 2017 and 2024, with how a new irrigated field scores under
          this site’s walk-through settings: productivity and land cover improve, soil carbon falls by the default factor, so the
          “one out, all out” rule counts it as degraded. Made for this site.
        </>
      }
    >
      <YearWipe
        a="unccd/rgb_2017.webp"
        b="unccd/rgb_2024.webp"
        labelA="2017"
        labelB="2024"
        aspect="8 / 5"
        alts={[
          'Satellite image from 2017: irrigated farmland in the upper left and open sand across the lower right.',
          'The same area in 2024, with new dark green rectangular fields scattered across the sand.',
        ]}
      />
      <div ref={ref} className="space-y-2 px-3 pb-3 pt-3.5">
        {chips.map((c, i) => (
          <div
            key={c.label}
            data-animate
            className="flex items-center justify-between gap-3 text-[13.5px] transition-[opacity,transform] duration-500"
            style={{ opacity: on ? 1 : 0, transform: on ? 'none' : 'translateX(-12px)', transitionDelay: `${900 + i * 250}ms` }}
          >
            <span className="text-ink-2">{c.label}</span>
            <span className={c.up ? 'font-mono text-gain' : 'font-mono text-loss'}>
              {c.up ? '↑' : '↓'} {c.v}
            </span>
          </div>
        ))}
        <div
          data-animate
          className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-3 transition-[opacity,transform] duration-500"
          style={{ opacity: on ? 1 : 0, transform: on ? 'none' : 'scale(0.96)', transitionDelay: '1800ms' }}
        >
          <span className="text-[13.5px] text-ink">SDG 15.3.1 result (one out, all out)</span>
          <span className="bg-loss px-2 py-1 font-mono text-[11.5px] text-white">Degraded</span>
        </div>
      </div>
    </Frame>
  )
}
