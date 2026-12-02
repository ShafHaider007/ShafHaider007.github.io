/*
 * Featured projects, from Shaf's December 2026 CV and statement of intent.
 * Explainer graphics are illustrations of each workflow; the scroll walk-throughs were computed for this site from
 * open data and are not project results. Each page says so.
 */
export type ExplainerKey = 'forest' | 'unccd' | 'nfms' | 'movesmart' | 'geollm'

export type Project = {
  slug: string
  /** Story-style title, phrased as the question the work answered. */
  title: string
  short: string
  client: string
  role: string
  period: string
  question: string
  why: string
  blurb: string
  did: string[]
  figures: { value: string; label: string }[]
  stack: string[]
  links?: { label: string; href: string }[]
  /** What the walk-through on the project page shows. */
  media: string
  badges: string[]
  explainer: ExplainerKey
}

import { projectData } from './projects-data'

/** Story-style titles: the question each project answered. */
const TITLES: Record<string, string> = {
  'forest-carbon-activity-data': 'How much forest did four landscapes lose or thin, and how sure can we be?',
  'unccd-2026-national-reporting': 'What does land degradation in Pakistan look like at 30 m instead of 300 m?',
  'national-forest-monitoring-system': 'How do national forest rasters become a map anyone can open in a browser?',
  'move-smart': 'Can we walk the city on cooler streets without walking much further?',
  geollm: 'Can a language model do GIS, and should we trust its answers?',
}

export const projects: Project[] = projectData.map((d) => ({
  slug: d.slug,
  title: TITLES[d.slug] ?? d.title,
  short: d.short,
  client: d.context,
  role: d.role,
  period: d.when,
  question: d.question,
  why: d.problem,
  blurb: d.summary,
  did: d.did,
  figures: d.facts.slice(0, 3).map((f) => ({ value: f.value, label: f.label })),
  stack: d.tools,
  links: d.links,
  media: d.walkthrough ? d.walkthrough.replace(/\.$/, '') : 'Step by step: from a plain-English request to code, a map and the question of trust',
  badges: d.badges,
  explainer: d.explainer,
}))

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}
