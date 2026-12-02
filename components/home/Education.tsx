import Link from 'next/link'
import { education } from '@/lib/site'

/** Degree details from the CV and transcript. */
export function Education() {
  return (
    <div className="card grid gap-8 p-6 md:p-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-12">
      <div>
        <h3 className="text-[19px] font-semibold leading-snug text-ink">{education.degree}</h3>
        <p className="mt-1 text-[15px] text-ink-2">
          {education.school} · {education.dept}
        </p>
        <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-[14.5px]">
          <div>
            <dt className="text-[12.5px] text-ink-3">Studied</dt>
            <dd className="font-medium text-ink">{education.period}</dd>
          </div>
          <div>
            <dt className="text-[12.5px] text-ink-3">Degree awarded</dt>
            <dd className="font-medium text-ink">{education.awarded}</dd>
          </div>
          <div>
            <dt className="text-[12.5px] text-ink-3">CGPA</dt>
            <dd className="font-mono font-medium text-ink">{education.grade}</dd>
          </div>
        </dl>
        <div className="mt-6 rounded-xl border border-teal-200 bg-teal-50/60 p-4">
          <p className="text-[12.5px] font-semibold text-teal-800">Final-year design project · grade A in both semesters · selected for COP29</p>
          <p className="mt-1 text-[15px] leading-snug text-ink">{education.project}</p>
          <Link href="/projects/move-smart/" className="link mt-2 inline-block text-[14px]">
            Move SMART project page
          </Link>
        </div>
      </div>
      <div>
        <h3 className="text-[13px] font-semibold text-ink">Relevant coursework</h3>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {education.coursework.map((c) => (
            <li key={c} className="tag">
              {c}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
