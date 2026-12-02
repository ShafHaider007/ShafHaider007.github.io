import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { Explainer } from '@/components/explainers/Explainers'
import { SectionHead } from '@/components/SectionHead'
import { Story } from '@/components/stories/Story'
import { siteUrl } from '@/lib/paths'
import { getProject, projects } from '@/lib/projects'

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const p = getProject(slug)
  if (!p) return { title: 'Project not found' }
  return {
    title: p.short,
    description: `${p.tagline} ${p.role.replace(/\.$/, '')}.`,
    alternates: { canonical: `/projects/${slug}/` },
    openGraph: {
      title: `${p.title} · Shaf Haider`,
      description: p.tagline,
      url: `/projects/${slug}/`,
      type: 'article',
      siteName: 'Shaf Haider',
      images: [{ url: `${siteUrl}/og.jpg`, width: 1200, height: 630 }],
    },
  }
}

export default async function ProjectDetail({ params }: ProjectPageProps) {
  const { slug } = await params
  const p = getProject(slug)
  if (!p) notFound()

  const index = projects.indexOf(p)
  const prev = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="pb-20 md:pb-28">
      <header className="mesh border-b border-line">
        <div className="page pb-10 pt-8 md:pb-14 md:pt-12">
          <nav aria-label="Breadcrumb" className="text-[14px] text-ink-3" data-print-hide>
            <Link href="/projects/" className="link">
              Projects
            </Link>
            <span aria-hidden> / </span>
            <span aria-current="page">{p.short}</span>
          </nav>
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {p.badges.map((b) => (
              <li key={b} className="badge">
                {b}
              </li>
            ))}
          </ul>
          <h1 className="mt-4 max-w-[52rem] text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-ink md:text-[46px]">{p.title}</h1>
          <p className="mt-4 max-w-[46rem] text-[17px] leading-relaxed text-ink-2 md:text-[19px]">{p.summary}</p>
          <p className="mt-5 max-w-[46rem] rounded-xl border border-line bg-white/80 px-4 py-3 text-[15.5px] leading-relaxed text-ink">
            <span className="font-semibold">The question: </span>
            {p.question}
          </p>
        </div>
      </header>

      <section className="page mt-10 md:mt-14" aria-label="How it works">
        <Explainer kind={p.explainer} />
      </section>

      <div className="page mt-12 grid gap-10 md:mt-16 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-14">
        <div className="max-w-prose">
          <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-ink">The problem</h2>
          <p className="prose-text mt-3 text-ink-2">{p.problem}</p>
          <h2 className="mt-10 text-[22px] font-semibold tracking-[-0.02em] text-ink">What I did</h2>
          <ul className="mt-3 grid gap-3">
            {p.did.map((x) => (
              <li key={x} className="flex gap-3 text-[16px] leading-relaxed text-ink-2">
                <span aria-hidden className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside aria-label="Project details" className="card h-fit p-5">
          <dl className="grid gap-4 text-[14.5px] leading-relaxed">
            <Item label="Role">{p.role}</Item>
            <Item label="Setting">{p.context}</Item>
            <Item label="When">{p.when}</Item>
            {p.facts.map((f) => (
              <Item key={f.label} label={f.label}>
                {f.value}
              </Item>
            ))}
            <Item label="Methods and tools">
              <ul className="mt-1 flex flex-wrap gap-1.5">
                {p.tools.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
            </Item>
            {p.links && (
              <Item label="Links">
                <ul className="space-y-1">
                  {p.links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} className="link" rel="noreferrer">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </Item>
            )}
          </dl>
        </aside>
      </div>

      {p.walkthrough && (
        <section className="page mt-20 md:mt-28" aria-labelledby="method">
          <SectionHead id="method" kicker="Supporting figures" title="An open-data illustration of the method">
            {p.walkthrough} These figures were computed for this site from open data to show the steps; they are not results from the project.
          </SectionHead>
          <Story slug={p.slug} />
        </section>
      )}

      <nav aria-label="More projects" className="page mt-16 grid gap-4 sm:grid-cols-2" data-print-hide>
        <Link href={`/projects/${prev.slug}/`} className="card block p-5 hover:border-slate-300">
          <span className="text-[13px] text-ink-3">← Previous project</span>
          <span className="mt-1 block text-[16px] font-semibold leading-snug text-ink">{prev.title}</span>
        </Link>
        <Link href={`/projects/${next.slug}/`} className="card block p-5 hover:border-slate-300 sm:text-right">
          <span className="text-[13px] text-ink-3">Next project →</span>
          <span className="mt-1 block text-[16px] font-semibold leading-snug text-ink">{next.title}</span>
        </Link>
      </nav>
    </article>
  )
}

function Item({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-[12.5px] font-medium text-ink-3">{label}</dt>
      <dd className="mt-0.5 text-ink">{children}</dd>
    </div>
  )
}
