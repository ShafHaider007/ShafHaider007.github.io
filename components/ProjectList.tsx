import Link from 'next/link'
import { ExplainerPreview } from '@/components/explainers/Explainers'
import type { Project } from '@/lib/projects'
import { cn } from '@/lib/utils'

/** Featured projects as alternating rows: a preview of the project's graphic, then title, badges, summary and link. */
export function ProjectList({ items, headingLevel = 3 }: { items: Project[]; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <ol className="grid gap-6">
      {items.map((p, i) => (
        <li key={p.slug} className="group card grid gap-6 p-4 sm:p-6 lg:grid-cols-12 lg:items-center lg:gap-10">
          <Link href={`/projects/${p.slug}/`} tabIndex={-1} aria-hidden className={cn('block lg:col-span-6', i % 2 === 1 && 'lg:order-2')}>
            <ExplainerPreview kind={p.explainer} />
          </Link>
          <div className="lg:col-span-6">
            <ul className="flex flex-wrap gap-1.5">
              {p.badges.map((b) => (
                <li key={b} className="badge">
                  {b}
                </li>
              ))}
            </ul>
            <H className="mt-3 text-[21px] font-semibold leading-snug tracking-[-0.015em] text-ink md:text-[24px]">
              <Link href={`/projects/${p.slug}/`} className="hover:text-accent">
                {p.title}
              </Link>
            </H>
            <p className="mt-1.5 text-[13.5px] text-ink-3">{p.context}</p>
            <p className="mt-3 text-[15.5px] leading-relaxed text-ink-2">{p.tagline}</p>
            <p className="mt-4">
              <Link href={`/projects/${p.slug}/`} className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-accent hover:text-accent-ink">
                How it works<span className="sr-only">: {p.short}</span> <span aria-hidden>→</span>
              </Link>
            </p>
          </div>
        </li>
      ))}
    </ol>
  )
}
