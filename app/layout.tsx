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
          <style>{'.split-parent{visibility:visible!important}.tale{height:auto!important}.tale-stage{position:relative!important;height:auto!important;padding:60svh 0 0}.tale-art{bottom:auto!important;height:60svh}.tale-art>:not(.world),.ticks{display:none!important}.panel{position:static!important;width:auto!important}.lines{gap:40px}.line{grid-area:auto!important;opacity:1!important;transform:none!important}'}</style>
        </noscript>
      </head>
      <body className={sans.variable}>{children}</body>
    </html>
  )
}
