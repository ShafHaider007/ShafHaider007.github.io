import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { DrylandFigure, ForestFigure, VerifyFigure } from '@/components/home/ResearchFigures'
import { pageOpenGraph } from '@/lib/seo'
import { interests, profile, type Interest } from '@/lib/site'

const description =
  'Shaf Haider’s research interests: GeoAI that checks its own results, why forests thin or recover at different rates, and whether satellite measures of land change match what happens on the ground and to people.'

export const metadata: Metadata = {
  title: 'Research interests',
  description,
  alternates: { canonical: '/research/' },
  openGraph: pageOpenGraph('Research interests', description, '/research/'),
}

const FIG: Record<Interest['id'], ReactNode> = {
  verify: <VerifyFigure n={1} />,
  forest: <ForestFigure n={2} />,
  people: <DrylandFigure n={3} />,
}

export default function ResearchPage() {
  return (
    <article className="pb-20 md:pb-28">
      <header className="mesh border-b border-line">
        <div className="page pb-12 pt-10 md:pb-16 md:pt-14">
          <p className="kicker">Research interests</p>
          <h1 className="mt-2 max-w-3xl text-[36px] font-semibold leading-tight tracking-[-0.03em] text-ink md:text-[48px]">
            Becoming a researcher whose work others can trust
          </h1>
          <div className="mt-5 max-w-2xl space-y-4 text-[17px] leading-relaxed text-ink-2">
            <p>
              On national projects I have seen convincing maps that were not always correct: a model that chose a method without saying
              why, a threshold that moved thousands of hectares from intact to degraded. I want to learn how to test geospatial analyses
              before anyone relies on them, and to understand the changes on the ground that they try to measure.
            </p>
            <p>
              I am applying to M.S. programs in Geography to build the research training I still lack, especially in explaining what drives
              environmental change and how people and policies shape it. My long-term goal is a Ph.D.
            </p>
          </div>
          <p className="mt-5 text-[13.5px] text-ink-3">The approaches below are plans, not results. Figures were made for this site from open data.</p>
          <nav aria-label="Questions on this page" className="mt-6" data-print-hide>
            <ol className="flex flex-wrap gap-2">
              {interests.map((q, i) => (
                <li key={q.id}>
                  <a href={`#${q.id}`} className="inline-flex rounded-full border border-line bg-white px-3 py-1.5 text-[14px] text-ink-2 hover:border-teal-300 hover:text-ink">
                    0{i + 1} · {q.question}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </header>

      {interests.map((q, i) => (
        <section key={q.id} aria-labelledby={q.id} className="page mt-16 md:mt-20">
          <p className="font-mono text-[12px] text-accent">Question 0{i + 1}</p>
          <h2 id={q.id} className="mt-2 max-w-[46rem] text-[26px] font-semibold leading-tight tracking-[-0.025em] text-ink md:text-[32px]">
            {q.question}
          </h2>
          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-14">
            <div className="grid gap-4 sm:grid-cols-2">
              <Part title="What I have done">
                {q.background}{' '}
                <Link href={`/projects/${q.project}/`} className="link">
                  {q.projectLabel}
                </Link>
              </Part>
              <Part title="Why it is still open">{q.gap}</Part>
              <Part title="What I want to find out">{q.aim}</Part>
              <Part title="Possible first step" highlight>
                {q.approach}
              </Part>
            </div>
            <div>{FIG[q.id]}</div>
          </div>
        </section>
      ))}

      <section className="page mt-20">
        <div className="card flex flex-wrap items-center justify-between gap-4 p-6">
          <p className="text-[16px] text-ink">Interested in any of these questions?</p>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="button">
              Email me
            </a>
            <a href={profile.cvPdf} className="button-secondary">
              Download CV (PDF)
            </a>
          </div>
        </div>
      </section>
    </article>
  )
}

function Part({ title, children, highlight }: { title: string; children: ReactNode; highlight?: boolean }) {
  return (
    <div className={highlight ? 'rounded-2xl border border-teal-200 bg-teal-50/60 p-5' : 'card p-5'}>
      <h3 className="text-[14px] font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{children}</p>
    </div>
  )
}
