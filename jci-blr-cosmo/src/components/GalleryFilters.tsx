'use client'

import { useRouter } from 'next/navigation'

export function GalleryFilters({
  years,
  wings,
  selectedYear,
  selectedWing,
}: {
  years: string[]
  wings: string[]
  selectedYear: string
  selectedWing: string
}) {
  const router = useRouter()

  function updateFilters(nextYear: string, nextWing: string) {
    const params = new URLSearchParams()
    if (nextYear !== 'all') params.set('year', nextYear)
    if (nextWing !== 'all') params.set('wing', nextWing)
    const query = params.toString()
    router.push(query ? `/gallery?${query}` : '/gallery')
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      {years.length > 0 && (
        <div className="inline-flex items-center gap-2">
          <label
            htmlFor="gallery-year-select"
            className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
          >
            Year
          </label>
          <select
            id="gallery-year-select"
            value={selectedYear}
            onChange={(e) => updateFilters(e.target.value, selectedWing)}
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-medium text-cosmo-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-cosmo-teal"
          >
            <option value="all">All Years</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      )}

      {wings.length > 0 && (
        <div className="inline-flex items-center gap-2">
          <label
            htmlFor="gallery-wing-select"
            className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
          >
            Wing
          </label>
          <select
            id="gallery-wing-select"
            value={selectedWing}
            onChange={(e) => updateFilters(selectedYear, e.target.value)}
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-medium text-cosmo-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-cosmo-teal"
          >
            <option value="all">All Wings</option>
            {wings.map((wing) => (
              <option key={wing} value={wing}>
                {wing}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  )
}
