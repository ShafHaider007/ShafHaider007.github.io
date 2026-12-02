import { experience } from '@/lib/site'

/** Roles, most recent first. */
export function Experience() {
  return (
    <ol className="grid gap-4">
      {experience.map((r) => (
        <li key={r.org + r.title} className="card grid gap-2 p-5 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-8 md:p-6">
          <p className="font-mono text-[13px] text-ink-3 md:pt-0.5">{r.period}</p>
          <div>
            <h3 className="text-[17px] font-semibold leading-snug text-ink">{r.title}</h3>
            <p className="mt-0.5 text-[14.5px] text-ink-2">
              {r.orgHref ? (
                <a href={r.orgHref} className="link" rel="noreferrer">
                  {r.org}
                </a>
              ) : (
                r.org
              )}
              , {r.place}
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink-2 marker:text-teal-600">
              {r.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  )
}
