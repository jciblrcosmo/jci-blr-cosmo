'use client'

import { useRouter } from 'next/navigation'

type TermOption = {
  _id: string
  yearLabel: string
  teamName?: string | null
  isCurrent?: boolean | null
}

export function TeamTermSelect({
  terms,
  selectedYear,
}: {
  terms: TermOption[]
  selectedYear: string
}) {
  const router = useRouter()

  return (
    <div className="inline-flex items-center gap-2">
      <label
        htmlFor="team-term-select"
        className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
      >
        Term
      </label>
      <select
        id="team-term-select"
        value={selectedYear}
        onChange={(e) => {
          const year = e.target.value
          router.push(`/team?term=${encodeURIComponent(year)}`)
        }}
        className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-medium text-cosmo-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-cosmo-teal"
      >
        {terms.map((term) => (
          <option key={term._id} value={term.yearLabel}>
            {term.yearLabel}
            {term.teamName ? ` — ${term.teamName}` : ''}
            {term.isCurrent ? ' (Current)' : ''}
          </option>
        ))}
      </select>
    </div>
  )
}
