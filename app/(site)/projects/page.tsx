import type { Metadata } from 'next'
import { ProjectList } from '@/components/ProjectList'
import { projects } from '@/lib/projects'
import { pageOpenGraph } from '@/lib/seo'
import { otherProjects } from '@/lib/site'

const description =
  'Projects by Shaf Haider: forest loss and degradation for a UN forest-carbon study, land degradation and drought for Pakistan’s UNCCD reporting, the National Forest Monitoring System, heat-aware routing (Move SMART) and GeoLLM.'

export const metadata: Metadata = {
  title: 'Projects',
  description,
  alternates: { canonical: '/projects/' },
  openGraph: pageOpenGraph('Projects', description, '/projects/'),
}

export default function ProjectsPage() {
  return (
    <>
      <header className="mesh border-b border-line">
        <div className="page pb-12 pt-10 md:pb-16 md:pt-14">
          <p className="kicker">Projects</p>
          <h1 className="mt-2 text-[36px] font-semibold leading-tight tracking-[-0.03em] text-ink md:text-[48px]">What I have built and measured</h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-ink-2">
            Two national projects, a national platform, a year-long research build and a GeoAI experiment. Each page explains the problem,
            what I did and how the workflow fits together.
          </p>
        </div>
      </header>
      <section className="page mt-10 pb-20 md:pb-28">
        <ProjectList items={projects} headingLevel={2} />
        <h2 className="mt-14 text-[20px] font-semibold text-ink">Other projects</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {otherProjects.map((o) => (
            <li key={o.title} className="card p-5">
              <h3 className="text-[16px] font-semibold leading-snug text-ink">{o.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-ink-2">{o.detail}</p>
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
    </>
  )
}
