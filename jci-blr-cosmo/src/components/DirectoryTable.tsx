'use client'

import { useMemo, useState } from 'react'

type Row = Record<string, string>

function isNameOrPhoneHeader(header: string) {
  const h = header.toLowerCase()
  return (
    h.includes('name') ||
    h.includes('phone') ||
    h.includes('mobile') ||
    h.includes('contact') ||
    h.includes('ph') ||
    h.includes('tel')
  )
}

export default function DirectoryTable({
  headers,
  rows,
}: {
  headers: string[]
  rows: Row[]
}) {
  const [search, setSearch] = useState('')

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return rows
    return rows.filter((row) =>
      headers.some((h) => String(row[h] ?? '').toLowerCase().includes(q))
    )
  }, [rows, headers, search])

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, role, business..."
          className="w-full sm:w-80 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-full px-4 py-2 text-sm text-cosmo-ink dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-cosmo-teal"
        />
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Showing {filteredRows.length} of {rows.length} members
        </p>
      </div>

      {filteredRows.length > 0 ? (
        <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm bg-white dark:bg-slate-900">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800 text-sm text-left">
            <thead className="bg-cosmo-navy text-white">
              <tr>
                {headers.map((header) => (
                  <th
                    key={header}
                    className="px-4 py-3 font-semibold uppercase tracking-wider text-xs whitespace-nowrap"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredRows.map((row, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-cosmo-teal/5 dark:hover:bg-cosmo-teal/10 transition"
                >
                  {headers.map((header) => {
                    const bold = isNameOrPhoneHeader(header)
                    return (
                      <td
                        key={header}
                        className={`px-4 py-3 whitespace-nowrap ${
                          bold
                            ? 'font-bold text-cosmo-navy dark:text-white'
                            : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {row[header] || '—'}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="border border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-10 text-center text-sm text-slate-500 dark:text-slate-400">
          No members match &ldquo;{search}&rdquo;.
        </div>
      )}
    </div>
  )
}
