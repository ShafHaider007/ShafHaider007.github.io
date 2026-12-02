import type { ReactNode } from 'react'

/** Section heading: small teal kicker, large title, optional intro. */
export function SectionHead({ id, kicker, title, children }: { id?: string; kicker?: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-8 max-w-3xl md:mb-10">
      {kicker && <p className="kicker">{kicker}</p>}
      <h2 id={id} className="mt-2 text-[28px] font-semibold leading-tight tracking-[-0.025em] text-ink md:text-[36px]">
        {title}
      </h2>
      {children && <div className="mt-3 text-[16px] leading-relaxed text-ink-2">{children}</div>}
    </div>
  )
}
