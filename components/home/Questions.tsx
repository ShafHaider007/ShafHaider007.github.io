'use client'

import Link from 'next/link'
import { useRef } from 'react'
import { EASE, gsap, reducedMotion, useGSAP } from '@/components/motion/gsap'
import { Reveal, ScrubText } from '@/components/motion/Reveal'
import { outputs, questions, type Question } from '@/lib/site'
import { Text } from '@/components/Text'
import { viz } from '@/lib/viz'


export function Questions() {
  return (
    <div>
      <div className="divide-y divide-line border-y border-line">
        {questions.map((q, i) => (
          <QuestionRow key={q.id} q={q} n={i + 1} />
        ))}
      </div>
      <Outputs />
    </div>
  )
}

function QuestionRow({ q, n }: { q: Question; n: number }) {
  return (
    <article className="grid gap-8 py-14 md:py-20 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-7">
        <Reveal y={12}>
          <p className="font-mono text-[12px] text-accent">Question {String(n).padStart(2, '0')}</p>
        </Reveal>
        <ScrubText as="h3" className="mt-4 font-serif text-[1.9rem] leading-[1.15] tracking-tight text-ink md:text-[2.5rem]">
          {q.question}
        </ScrubText>
        <Reveal stagger="p" className="mt-6 max-w-[40rem] space-y-4 text-[1.03rem] leading-[1.75] text-ink-2">
          {q.body.map((b) => (
            <p key={b}>{b}</p>
          ))}
        </Reveal>
        <Reveal className="mt-6">
          <Link href={`/projects/${q.project}`} className="link inline-flex items-center gap-2 text-sm font-medium text-ink">
            {q.evidence} <span aria-hidden>→</span>
          </Link>
        </Reveal>
      </div>
      <div className="lg:col-span-5 lg:pt-10">
        {q.id === 'verify' && (
          <WipeFigure
            a="jfrel/lc_2020.webp"
            b="jfrel/change_raw.webp"
            label="One map → where three maps disagree"
            aspect="883 / 1000"
            alt="A land-cover map of hills near Murree, wiping to the pixels whose class changes between three independently made maps."
            caption="Three land-cover maps of the same hills, each classified on its own: 45% of pixels change class at least once, but only 12% survives plausibility rules. Most apparent change was map error. Open-data illustration made for this site."
          />
        )}
        {q.id === 'forest' && (
          <WipeFigure
            a="jfrel/canopy_2018.webp"
            b="jfrel/canopy_2024.webp"
            label="Canopy density 2018 → 2024"
            aspect="883 / 1000"
            alt="Canopy density near Murree in 2018 wiping to 2024; darker green is denser canopy."
            caption="Canopy density from spectral unmixing near Murree, 2018 to 2024. Thinning shows up as a fall in density inside forest that a forest or non-forest map does not record. Open-data illustration, not study results."
          />
        )}
        {q.id === 'people' && <DrylandFigure />}
      </div>
    </article>
  )
}

/* ---- drylands: new fields and the one-out-all-out result ---- */

function DrylandFigure() {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      const root = ref.current
      if (!root || reducedMotion()) return
      gsap.fromTo(
        root.querySelector('[data-wipe]'),
        { clipPath: 'inset(0 100% 0 0)' },
        { clipPath: 'inset(0 0% 0 0)', ease: 'none', scrollTrigger: { trigger: root, start: 'top 75%', end: 'center 45%', scrub: 0.6 } },
      )
      const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: 'center 70%', once: true } })
      tl.from(root.querySelectorAll('[data-chip]'), { x: -16, autoAlpha: 0, duration: 0.6, stagger: 0.25, ease: EASE }).from(
        root.querySelector('[data-result]'),
        { scale: 0.85, autoAlpha: 0, duration: 0.6, ease: 'back.out(2)' },
        '+=0.15',
      )
    },
    { scope: ref },
  )
  const chips = [
    { label: 'Plant growth (productivity)', v: 'Improved', up: true },
    { label: 'Land cover', v: 'Improved', up: true },
    { label: 'Soil organic carbon', v: 'Degraded', up: false },
  ]
  return (
    <figure ref={ref} className="border border-ink/80 bg-surface p-[5px]">
      <div className="relative aspect-[8/5] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={viz('unccd/rgb_2017.webp')} alt="Cholistan desert edge in 2017" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div data-wipe className="absolute inset-0" style={{ clipPath: 'inset(0 0% 0 0)' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={viz('unccd/rgb_2024.webp')} alt="The same area in 2024 with new irrigated fields" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        </div>
        <span className="absolute left-2 top-2 bg-surface/90 px-1.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink">2017 → 2024</span>
      </div>
      <div className="space-y-2 p-4">
        {chips.map((c) => (
          <div data-chip key={c.label} className="flex items-center justify-between gap-3 text-[13px]">
            <span className="text-ink-2">{c.label}</span>
            <span className={c.up ? 'font-mono text-[#347684]' : 'font-mono text-accent-ink'}>
              {c.up ? '↑' : '↓'} {c.v}
            </span>
          </div>
        ))}
        <div data-result className="mt-3 flex items-center justify-between border-t border-line pt-3">
          <span className="text-[13px] text-ink">SDG 15.3.1 result (one out, all out)</span>
          <span className="bg-accent px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-white">Degraded</span>
        </div>
      </div>
    </figure>
  )
}

/* ---- generic before/after wipe, scrubbed by scroll ---- */

function WipeFigure({ a, b, label, aspect, alt, caption }: { a: string; b: string; label: string; aspect: string; alt: string; caption: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      const root = ref.current
      if (!root || reducedMotion()) return
      gsap.fromTo(
        root.querySelector('[data-wipe]'),
        { clipPath: 'inset(0 100% 0 0)' },
        { clipPath: 'inset(0 0% 0 0)', ease: 'none', scrollTrigger: { trigger: root, start: 'top 75%', end: 'center 40%', scrub: 0.6 } },
      )
    },
    { scope: ref },
  )
  return (
    <figure ref={ref} className="mx-auto max-w-[24rem] border border-ink/80 bg-surface p-[5px]">
      <div className="relative overflow-hidden" style={{ aspectRatio: aspect }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={viz(a)} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div data-wipe className="absolute inset-0" style={{ clipPath: 'inset(0 0% 0 0)' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={viz(b)} alt={alt} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        </div>
        <span className="absolute left-2 top-2 bg-surface/90 px-1.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink">{label}</span>
      </div>
      <figcaption className="px-1 pb-1 pt-3 text-[12px] leading-snug text-ink-3">{caption}</figcaption>
    </figure>
  )
}

/* ---- outputs list ---- */

function Outputs() {
  return (
    <div className="mt-16 grid gap-6 md:grid-cols-[12rem_1fr] md:gap-8">
      <Reveal y={10}>
        <p className="eyebrow pt-1">Research outputs</p>
      </Reveal>
      <Reveal as="ol" stagger="li" className="divide-y divide-line border-y border-line">
        {outputs.map((o) => (
          <li key={o.kind + o.title} className="grid gap-1 py-4 sm:grid-cols-[4.5rem_1fr] sm:gap-6">
            <span className="font-mono text-[12.5px] text-ink-3">
              <Text>{o.year}</Text>
            </span>
            <span>
              <span className="block font-medium text-ink">
                <Text>{o.title}</Text>
              </span>
              <span className="mt-0.5 block text-[14px] text-ink-2">
                {o.detail} <Text>{o.status}</Text>
              </span>
            </span>
          </li>
        ))}
      </Reveal>
    </div>
  )
}
