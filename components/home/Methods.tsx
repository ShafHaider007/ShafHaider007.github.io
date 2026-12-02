import Link from 'next/link'
import { methodColumns, methods, tools } from '@/lib/site'

/** Skills as grouped tags, then methods by project (a table on wider screens, a list on phones). */
export function Methods() {
  return (
    <div className="grid gap-10">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((t) => (
          <div key={t.group} className="card p-5">
            <h3 className="text-[14px] font-semibold text-ink">{t.group}</h3>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {t.items.map((it) => (
                <li key={it} className="tag">
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <ul className="card divide-y divide-line px-5 sm:hidden">
        {methods.map((m) => (
          <li key={m.name} className="py-3">
            <p className="text-[15px] text-ink">{m.name}</p>
            <p className="mt-1 text-[14px] text-ink-2">
              Used in:{' '}
              {m.used.map((i, k) => (
                <span key={i}>
                  {k > 0 && ', '}
                  <Link href={`/projects/${methodColumns[i].slug}/`} className="link">
                    {methodColumns[i].short}
                  </Link>
                </span>
              ))}
            </p>
          </li>
        ))}
      </ul>

      <div className="card hidden overflow-hidden sm:block">
        <table className="w-full border-collapse text-left">
          <caption className="border-b border-line bg-slate-50/70 px-5 py-3 text-left text-[13px] text-ink-2">
            <span className="font-semibold text-ink">Methods by project.</span> A filled square means the method was part of my work on that
            project, as listed in my CV.
          </caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="w-[44%] px-5 py-2.5 text-[13px] font-medium text-ink-2">
                Method
              </th>
              {methodColumns.map((c) => (
                <th key={c.slug} scope="col" className="px-1 py-2.5 text-center align-bottom text-[12.5px] font-medium leading-tight text-ink-2">
                  <Link href={`/projects/${c.slug}/`} className="title-link">
                    {c.short}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {methods.map((m) => (
              <tr key={m.name} className="border-b border-line last:border-0 hover:bg-slate-50">
                <th scope="row" className="px-5 py-2.5 text-[14.5px] font-normal text-ink">
                  {m.name}
                </th>
                {methodColumns.map((c, i) => (
                  <td key={c.slug} className="px-1 py-2.5 text-center">
                    {m.used.includes(i) ? (
                      <>
                        <span aria-hidden className="inline-block h-2.5 w-2.5 rounded-[3px] bg-teal-600" />
                        <span className="sr-only">Used in {c.short}</span>
                      </>
                    ) : (
                      <span className="sr-only">Not used in {c.short}</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
