import type { Metadata } from 'next'
import { siteUrl } from '@/lib/paths'

const title = 'Shaf Haider, GIS Expert'
const description =
  'Shaf Haider is a GIS Expert in remote sensing, GeoAI and web mapping. National projects at GISPLUS and freelance work through Upwork.'

export const siteMetadata: Metadata = {
  title,
  description,
  metadataBase: new URL(siteUrl),
  alternates: { canonical: `${siteUrl}/` },
  applicationName: 'Shaf Haider',
  keywords: ['GIS Expert', 'GeoAI', 'Remote sensing', 'Web GIS', 'Machine learning', 'Spatial analysis', 'PostGIS', 'ArcGIS', 'Freelance GIS', 'Pakistan'],
  authors: [{ name: 'Shaf Haider' }],
  openGraph: { title, description, url: `${siteUrl}/`, type: 'website', siteName: 'Shaf Haider', locale: 'en_US', images: [{ url: `${siteUrl}/og.jpg`, width: 1200, height: 630, alt: 'Shaf Haider, GIS Expert in remote sensing, GeoAI and web mapping' }] },
  twitter: { card: 'summary_large_image', title, description, images: [`${siteUrl}/og.jpg`] },
}
