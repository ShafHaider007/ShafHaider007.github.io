import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Mona_Sans } from 'next/font/google'
import { siteMetadata } from '@/lib/seo'
import '@/styles/globals.css'

const sans = Mona_Sans({ subsets: ['latin'], axes: ['wdth'], variable: '--font-sans', display: 'swap' })
export const metadata: Metadata = siteMetadata
export const viewport: Viewport = { themeColor: '#edf1ef' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <noscript>
          <style>{'.split-parent{visibility:visible!important}.cell{opacity:1!important}.draw{stroke-dashoffset:0!important}.story{height:auto!important}.stick{position:static!important;height:auto!important}.chapters{position:static!important;width:auto!important;gap:48px}.chapter{grid-area:auto!important;opacity:1!important}.rail,.tags,.stick canvas{display:none!important}'}</style>
        </noscript>
      </head>
      <body className={sans.variable}>{children}</body>
    </html>
  )
}
