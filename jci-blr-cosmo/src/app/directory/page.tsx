import * as XLSX from 'xlsx'
import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { memberDirectoryQuery } from '@/sanity/lib/queries'
import DirectoryTable from '@/components/DirectoryTable'

export const revalidate = 60

export default async function DirectoryPage() {
  const data = await client.fetch(memberDirectoryQuery).catch(() => null)

  let headers: string[] = []
  let rows: Record<string, string>[] = []

  if (data?.fileUrl) {
    try {
      const res = await fetch(data.fileUrl, { next: { revalidate: 60 } })
      const buffer = await res.arrayBuffer()
      const workbook = XLSX.read(buffer, { type: 'array' })
      const firstSheet = workbook.SheetNames[0]
      const sheet = workbook.Sheets[firstSheet]
      const rawRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, {
        defval: '',
      })

      if (rawRows.length > 0) {
        headers = Object.keys(rawRows[0]).filter(
          (k) => !k.startsWith('__EMPTY')
        )
        rows = rawRows.map((r) => {
          const clean: Record<string, string> = {}
          headers.forEach((h) => {
            clean[h] = String(r[h] ?? '').trim()
          })
          return clean
        })
      }
    } catch (err) {
      console.error('Failed to parse directory Excel file:', err)
    }
  }

  return (
    <main className="bg-white dark:bg-slate-950 text-cosmo-ink dark:text-slate-100 min-h-[70vh] py-14 px-6 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-6 mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-cosmo-teal">
              Chapter Network
            </p>
            <h1 className="text-3xl font-bold text-cosmo-navy dark:text-white mt-1">
              {data?.title || 'Members Directory'}
            </h1>
            {data?.subtitle && (
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                {data.subtitle}
              </p>
            )}
          </div>
          {data?.lastUpdated && (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Updated:{' '}
              {new Date(data.lastUpdated).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </p>
          )}
        </div>

        {rows.length > 0 ? (
          <DirectoryTable headers={headers} rows={rows} />
        ) : (
          <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            No directory sheet uploaded yet. Upload your Excel file in{' '}
            <Link href="/studio" className="text-cosmo-teal font-semibold underline">
              /studio
            </Link>
            .
          </div>
        )}
      </div>
    </main>
  )
}
