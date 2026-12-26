import type { Metadata } from 'next'
import { asset } from '@/lib/paths'

/** Addresses from the previous site. They forward to the project on the homepage, so shared links keep working. */
const moved: Record<string, string> = {
  'forest-carbon-activity-data': 'forest',
  'unccd-2026-national-reporting': 'unccd',
  'national-forest-monitoring-system': 'nfms',
  'move-smart': 'move',
  geollm: 'geollm',
}
export const metadata: Metadata = { title: 'Projects, Shaf Haider', robots: { index: false } }
export const dynamicParams = false
export const generateStaticParams = () => [{ slug: [] as string[] }, ...Object.keys(moved).map((s) => ({ slug: [s] }))]

export default async function Moved({ params }: { params: Promise<{ slug?: string[] }> }) {
  const id = moved[(await params).slug?.[0] ?? '']
  const to = asset(`/#${id ? `project-${id}` : 'projects'}`)
  return (
    <main className="wrap missing">
      <meta httpEquiv="refresh" content={`0;url=${to}`} />
      <h1>This project has moved</h1>
      <a className="btn" href={to}>Open the project</a>
    </main>
  )
}
