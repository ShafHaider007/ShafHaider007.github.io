'use client'

import type { ReactNode } from 'react'
import { useCycle } from '@/lib/hooks'
import { cn } from '@/lib/utils'

export type Step = { title: string; text: string; visual: (active: boolean) => ReactNode }

/** Frame shared by every explainer: title, "Illustration" label, and a note on what the graphic is. */
export function ExplainerFrame({ title, note, children, className }: { title: string; note?: string; children: ReactNode; className?: string }) {
  return (
    <figure className={cn('card overflow-hidden', className)}>
      <div className="flex items-center justify-between gap-4 border-b border-line bg-slate-50/70 px-4 py-2.5 sm:px-5">
        <figcaption className="text-[13.5px] font-semibold text-ink">{title}</figcaption>
        <span className="shrink-0 rounded-full border border-line bg-white px-2 py-0.5 font-mono text-[11px] text-ink-3">Illustration</span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
      {note && <p className="border-t border-line px-4 py-2.5 text-[12.5px] leading-snug text-ink-3 sm:px-5">{note}</p>}
    </figure>
  )
}

/**
 * Numbered workflow steps. A highlight moves from step to step while the figure is on screen; readers who prefer
 * reduced motion see every step at full strength. Clicking a step selects it.
 */
export function StepFlow({ steps, cols = 'lg:grid-cols-4' }: { steps: Step[]; cols?: string }) {
  const [ref, active, setActive] = useCycle<HTMLOListElement>(steps.length, 2600)
  return (
    <ol ref={ref} className={cn('grid gap-3 sm:grid-cols-2', cols)}>
      {steps.map((s, i) => {
        const on = active === -1 || active === i
        return (
          <li key={s.title}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              className={cn(
                'group flex h-full w-full flex-col rounded-xl border bg-white p-3 text-left transition-[border-color,box-shadow,background-color] duration-500',
                active === i ? 'border-teal-500 shadow-[0_0_0_3px_rgba(20,184,166,0.15)]' : 'border-line hover:border-slate-300',
              )}
            >
              <span className="relative flex h-[112px] items-center justify-center overflow-hidden rounded-lg bg-slate-50">{s.visual(on)}</span>
              <span className="mt-3 flex items-center gap-2">
                <span className={cn('grid h-5 w-5 shrink-0 place-items-center rounded-full font-mono text-[11px] transition-colors', active === i ? 'bg-teal-600 text-white' : 'bg-slate-100 text-ink-2')}>
                  {i + 1}
                </span>
                <span className="text-[14px] font-semibold leading-snug text-ink">{s.title}</span>
              </span>
              <span className="mt-1 text-[13px] leading-snug text-ink-2">{s.text}</span>
            </button>
          </li>
        )
      })}
    </ol>
  )
}

/** Small rounded label used inside visuals. */
export function Pill({ children, tone = 'slate', className }: { children: ReactNode; tone?: 'slate' | 'teal' | 'red'; className?: string }) {
  const tones = { slate: 'bg-white text-ink-2 border-line', teal: 'bg-teal-50 text-teal-800 border-teal-200', red: 'bg-red-50 text-red-800 border-red-200' }
  return <span className={cn('inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[10.5px]', tones[tone], className)}>{children}</span>
}
