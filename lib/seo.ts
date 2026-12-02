import type { Metadata } from 'next'
import { siteUrl } from '@/lib/paths'

const title = 'Shaf Haider · Remote sensing and GeoAI'
const description =
  'Shaf Haider is a geoinformatics engineer (NUST, 2025) using remote sensing and GeoAI to measure forest loss and degradation, land degradation, drought and urban heat. He leads national projects in Pakistan and is applying to M.S. programs in Geography.'
const url = new URL(siteUrl)

export const siteMetadata: Metadata = {
  title: { default: title, template: '%s · Shaf Haider' },
  description,
  metadataBase: url,
  applicationName: 'Shaf Haider',
  authors: [{ name: 'Shaf Haider', url: url.href }],
  creator: 'Shaf Haider',
  openGraph: {
    title,
    description,
    url: url.href,
    type: 'website',
    siteName: 'Shaf Haider',
    locale: 'en_GB',
    images: [{ url: `${siteUrl}/og.jpg`, width: 1200, height: 630, alt: 'Islamabad in Sentinel-2 true colour beside a land-cover map of the same area.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
}

/** Open Graph for a page. Next.js replaces the layout's openGraph object entirely, so the image is repeated here. */
export function pageOpenGraph(title: string, description: string, path: string): Metadata['openGraph'] {
  return {
    title: `${title} · Shaf Haider`,
    description,
    url: path,
    type: 'website',
    siteName: 'Shaf Haider',
    images: [{ url: `${siteUrl}/og.jpg`, width: 1200, height: 630, alt: 'Islamabad in Sentinel-2 true colour beside a land-cover map of the same area.' }],
  }
}
