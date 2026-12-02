'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { profile } from '@/lib/site'
import { cn } from '@/lib/utils'

const NAV = [
  { href: '/research/', label: 'Research' },
  { href: '/projects/', label: 'Projects' },
  { href: '/outputs/', label: 'Outputs' },
  { href: '/#contact', label: 'Contact' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const current = (href: string) => href !== '/#contact' && pathname.startsWith(href.replace(/\/$/, ''))
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-white/85 backdrop-blur-md">
      <div className="page flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-2.5 sm:py-3">
        <Link href="/" className="flex items-center gap-2 text-[16px] font-semibold tracking-[-0.01em] text-ink">
          <span aria-hidden className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-teal-600 to-sky-600 text-[11px] font-bold text-white">
            SH
          </span>
          {profile.name}
        </Link>
        <a href={profile.cvPdf} className="rounded-lg bg-ink px-3 py-1.5 text-[13.5px] font-medium text-white shadow-sm hover:bg-accent-ink sm:order-last" data-print-hide>
          CV (PDF)
        </a>
        <nav aria-label="Main" data-site-nav className="-mx-2.5 w-full sm:mx-0 sm:ml-auto sm:w-auto">
          <ul className="flex flex-wrap text-[14.5px]">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={current(n.href) ? 'page' : undefined}
                  className={cn('inline-block rounded-md px-2.5 py-1.5 text-ink-2 hover:bg-slate-100 hover:text-ink', current(n.href) && 'bg-slate-100 font-medium text-ink')}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
