'use client'

import { useRouter } from 'next/navigation'

export function GalleryYearSelect({
  years,
  selectedYear,
}: {
  years: string[]
  selectedYear: string
}) {
  const router = useRouter()

  return (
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
        onChange={(e) => {
          const year = e.target.value
          if (year === 'all') {
            router.push('/gallery')
          } else {
            router.push(`/gallery?year=${encodeURIComponent(year)}`)
          }
        }}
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
  )
}
