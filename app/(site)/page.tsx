import type { Metadata } from 'next'
import Link from 'next/link'
import { Education } from '@/components/home/Education'
import { Experience } from '@/components/home/Experience'
import { Methods } from '@/components/home/Methods'
import { DrylandFigure, ForestFigure, VerifyFigure } from '@/components/home/ResearchFigures'
import { PersonJsonLd } from '@/components/JsonLd'
import { ProjectList } from '@/components/ProjectList'
import { SectionHead } from '@/components/SectionHead'
import { HeroStack } from '@/components/viz/HeroStack'
import { projects } from '@/lib/projects'
import { highlights, interests, otherProjects, profile, statement } from '@/lib/site'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default function HomePage() {
  return (
    <>
      <PersonJsonLd />

      {/* Hero */}
      <section className="mesh border-b border-line">
        <div className="page grid items-center gap-10 pb-14 pt-10 md:pb-20 md:pt-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-3 py-1 text-[13px] font-medium text-teal-800 shadow-sm">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-teal-500" />
              {profile.status}
            </p>
            <h1 className="mt-5 text-[40px] font-semibold leading-[1.05] tracking-[-0.035em] text-ink md:text-[56px]">{profile.name}</h1>
            <p className="mt-3 text-[17px] font-medium text-ink-2 md:text-[19px]">Remote sensing and GeoAI for environmental monitoring</p>
            <div className="mt-6 max-w-[36rem] space-y-4 text-[16.5px] leading-relaxed text-ink-2">
              {statement.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="mt-8 flex flex-wrap items-center gap-3" data-print-hide>
              <li>
                <Link href="/research/" className="button">
                  Research interests <span aria-hidden>→</span>
                </Link>
              </li>
              <li>
                <a href={profile.cvPdf} className="button-secondary">
                  Download CV (PDF)
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} className="button-secondary">
                  Email me
                </a>
              </li>
            </ul>
            <p className="mt-6 text-[13.5px] text-ink-3">
              {profile.role} at{' '}
              <a href={profile.employerHref} className="link" rel="noreferrer">
                {profile.employerShort}
              </a>{' '}
              · BE Geoinformatics Engineering, NUST (2025) · {profile.location}
            </p>
          </div>
          <figure className="lg:col-span-6">
            <div className="card bg-white/70 p-3 backdrop-blur">
              <HeroStack />
            </div>
            <figcaption className="mx-auto mt-3 max-w-[640px] text-[12.5px] leading-snug text-ink-3">
              Islamabad, 16 × 12 km, Sentinel-2, 1 October 2024: six spectral bands combine into true colour, NDVI and a land-cover map.
              Computed for this site from open data.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Highlights */}
      <section className="page mt-14 md:mt-20" aria-label="Highlights">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((h) => (
            <li key={h.value} className="card p-5">
              <p className="bg-gradient-to-r from-teal-700 to-sky-700 bg-clip-text text-[30px] font-semibold tracking-[-0.03em] text-transparent">{h.value}</p>
              <p className="mt-1 text-[14.5px] leading-snug text-ink-2">{h.label}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Research interests */}
      <section className="page mt-24 md:mt-32" aria-labelledby="research">
        <SectionHead id="research" kicker="Research interests" title="Questions my work keeps raising">
          Each comes from something I ran into on a real project. The{' '}
          <Link href="/research/" className="link">
            research page
          </Link>{' '}
          sets out how I would study them.
        </SectionHead>
        <ol className="grid gap-6">
          {interests.map((q, i) => (
            <li key={q.id} className="card grid gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-[12px] text-accent">0{i + 1}</p>
                <h3 className="mt-2 max-w-[34rem] text-[22px] font-semibold leading-snug tracking-[-0.02em] text-ink md:text-[26px]">{q.question}</h3>
                <p className="mt-4 max-w-prose text-[16px] leading-relaxed text-ink">{q.summary}</p>
                <p className="mt-3 max-w-prose text-[14.5px] leading-relaxed text-ink-2">{q.background}</p>
                <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[14.5px]">
                  <Link href={`/research/#${q.id}`} className="font-medium text-accent hover:text-accent-ink">
                    How I would study it →
                  </Link>
                  <Link href={`/projects/${q.project}/`} className="link">
                    From: {q.projectLabel}
                  </Link>
                </p>
              </div>
              <div className={q.id === 'people' ? 'lg:col-span-5' : 'mx-auto w-full max-w-[22rem] lg:col-span-5'}>
                {q.id === 'verify' && <VerifyFigure n={1} />}
                {q.id === 'forest' && <ForestFigure n={2} />}
                {q.id === 'people' && <DrylandFigure n={3} />}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Projects */}
      <section className="page mt-24 md:mt-32" aria-labelledby="projects">
        <span id="work" />
        <SectionHead id="projects" kicker="Featured projects" title="National projects, research builds and GeoAI">
          Each project page explains the problem, what I did, and how the workflow fits together in an illustrated diagram.
        </SectionHead>
        <ProjectList items={projects} />

        <h3 className="mt-14 text-[18px] font-semibold text-ink">Other projects</h3>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {otherProjects.map((o) => (
            <li key={o.title} className="card flex flex-col p-5">
              <h4 className="text-[16px] font-semibold leading-snug text-ink">{o.title}</h4>
              <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-ink-2">{o.detail}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {o.tags.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
              {o.links && (
                <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[14px]">
                  {o.links.map((l) => (
                    <a key={l.href} href={l.href} className="link" rel="noreferrer">
                      {l.label}
                    </a>
                  ))}
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="page mt-24 md:mt-32" aria-labelledby="experience">
        <SectionHead id="experience" kicker="Experience" title="Where I have done the work" />
        <Experience />
      </section>

      <section className="page mt-24 md:mt-32" aria-labelledby="skills">
        <SectionHead id="skills" kicker="Skills" title="Methods and tools" />
        <Methods />
      </section>

      <section className="page mt-24 md:mt-32" aria-labelledby="education">
        <SectionHead id="education" kicker="Education" title="Geoinformatics engineering at NUST" />
        <Education />
      </section>

      <section className="page mb-24 mt-24 md:mb-32 md:mt-32" aria-labelledby="contact">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-10 text-white sm:px-10 md:py-14">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-teal-500/30 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-sky-500/20 blur-3xl" />
          <p className="kicker relative !text-teal-300">Contact</p>
          <h2 id="contact" className="relative mt-2 max-w-2xl text-[28px] font-semibold leading-tight tracking-[-0.025em] md:text-[36px]">
            Working on land change, forests, drylands or GeoAI? I would be glad to hear from you.
          </h2>
          <p className="relative mt-4 max-w-2xl text-[16px] leading-relaxed text-slate-300">
            My long-term goal is a Ph.D. I am applying to M.S. programs in Geography for Fall 2027 to build the research training to get there.
          </p>
          <ul className="relative mt-8 flex flex-wrap gap-3">
            <li>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center rounded-lg bg-white px-4 py-2.5 text-[15px] font-medium text-ink hover:bg-teal-50">
                {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.cvPdf} className="inline-flex items-center rounded-lg border border-white/25 px-4 py-2.5 text-[15px] font-medium text-white hover:bg-white/10">
                Download CV (PDF)
              </a>
            </li>
            {profile.links.map((l) => (
              <li key={l.label}>
                <a href={l.href} rel="noreferrer" className="inline-flex items-center rounded-lg border border-white/25 px-4 py-2.5 text-[15px] font-medium text-white hover:bg-white/10">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
