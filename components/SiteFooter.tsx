import { credits, profile } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-slate-50">
      <div className="page grid gap-8 py-12 text-[13px] leading-relaxed text-ink-2 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-14">
        <div>
          <p className="text-[15px] font-semibold text-ink">{profile.name}</p>
          <p>{profile.fullName}</p>
          <p className="mt-1">{profile.headline}</p>
          <p>{profile.location}</p>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1" data-print-hide>
            <li>
              <a className="link" href={`mailto:${profile.email}`}>
                Email
              </a>
            </li>
            {profile.links.map((l) => (
              <li key={l.label}>
                <a className="link" href={l.href} rel="noreferrer">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a className="link" href={profile.cvPdf}>
                CV (PDF)
              </a>
            </li>
          </ul>
          <p className="mt-3">© {new Date().getFullYear()} {profile.name}</p>
        </div>
        <div>
          <p className="font-semibold text-ink">Figures and credits</p>
          <p className="mt-1">
            Project graphics are illustrations of each workflow. Map images were made for this site from open data with the scripts in{' '}
            <a className="link" href="https://github.com/ShafHaider007/ShafHaider007.github.io/tree/main/scripts/viz" rel="noreferrer">
              scripts/viz
            </a>
            ; they show methods, not project results.
          </p>
          <ul className="mt-2 list-disc space-y-0.5 pl-4 marker:text-ink-3">
            {credits.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
