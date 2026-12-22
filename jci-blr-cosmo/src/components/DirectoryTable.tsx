'use client'

import { useMemo, useState } from 'react'

type Row = Record<string, string>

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
          className="w-full sm:w-80 border border-slate-300 rounded-full px-4 py-2 text-sm text-cosmo-ink focus:outline-none focus:border-cosmo-teal"
        />
        <p className="text-xs text-slate-500">
          Showing {filteredRows.length} of {rows.length} members
        </p>
      </div>

      {filteredRows.length > 0 ? (
        <div className="overflow-x-auto border border-slate-200 rounded-xl shadow-sm bg-white">
          <table className="min-w-full divide-y divide-slate-200 text-sm text-left">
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
            <tbody className="divide-y divide-slate-100">
              {filteredRows.map((row, idx) => (
                <tr key={idx} className="hover:bg-cosmo-teal/5 transition">
                  {headers.map((header) => (
                    <td
                      key={header}
                      className="px-4 py-3 text-slate-700 whitespace-nowrap"
                    >
                      {row[header] || '—'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="border border-dashed border-slate-300 rounded-xl p-10 text-center text-sm text-slate-500">
          No members match &ldquo;{search}&rdquo;.
        </div>
      )}
    </div>
  )
}