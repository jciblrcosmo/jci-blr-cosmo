import Image from 'next/image'
import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { allMagazinesQuery } from '@/sanity/lib/queries'

export const revalidate = 60

type SanityImageParam = Parameters<typeof urlFor>[0]

type MagazineIssue = {
  _id: string
  title: string
  issueNumber?: string | null
  releaseDate?: string | null
  coverImage?: SanityImageParam | null
  pdfUrl?: string | null
  externalLink?: string | null
  editorsNote?: string | null
}

function formatIssueDateIST(dateStr?: string | null): string {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return ''
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    month: 'short',
    year: 'numeric',
  }).format(d)
}

export default async function MagazinePage() {
  const issues = (await client
    .fetch<MagazineIssue[]>(allMagazinesQuery)
    .catch(() => [])) || []

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-cosmo-teal-dark dark:text-cosmo-teal">
          Publications
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-cosmo-navy dark:text-white mt-1">
          Chapter Magazine Archive
        </h1>
      </div>

      {issues.length > 0 ? (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {issues.map((issue) => {
            const formattedDate = formatIssueDateIST(issue.releaseDate)
            const readUrl = issue.externalLink || issue.pdfUrl
            const hasBothLinks = Boolean(issue.externalLink && issue.pdfUrl)

            return (
              <article
                key={issue._id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
              >
                {issue.coverImage && (
                  <div className="relative aspect-[3/4] bg-slate-100 dark:bg-slate-800">
                    <Image
                      src={urlFor(issue.coverImage).width(600).url()}
                      alt={issue.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-5 flex flex-col flex-grow">
                  <p className="text-xs font-semibold uppercase tracking-wider text-cosmo-teal-dark dark:text-cosmo-teal">
                    {issue.issueNumber || 'Edition'}
                    {formattedDate ? ` · ${formattedDate}` : ''}
                  </p>
                  <h2 className="font-display mt-1 text-xl font-bold text-cosmo-navy dark:text-white">
                    {issue.title}
                  </h2>
                  {issue.editorsNote && (
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 line-clamp-3">
                      {issue.editorsNote}
                    </p>
                  )}

                  <div className="mt-auto pt-5 flex flex-col gap-2">
                    {readUrl ? (
                      <a
                        href={readUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-haptic inline-block w-full text-center bg-cosmo-navy dark:bg-cosmo-teal text-white dark:text-cosmo-navy text-sm font-semibold px-4 py-2.5 rounded-lg hover:opacity-90 transition"
                      >
                        {issue.externalLink ? 'Read Issue' : 'Read Issue (PDF)'}
                      </a>
                    ) : (
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        Issue link not added yet
                      </span>
                    )}

                    {hasBothLinks && issue.pdfUrl && (
                      <a
                        href={issue.pdfUrl}
                        download
                        className="btn-haptic inline-block w-full text-center border border-cosmo-navy/25 dark:border-slate-700 text-cosmo-navy dark:text-slate-200 text-sm font-semibold px-4 py-2 rounded-lg hover:bg-cosmo-teal/15 hover:border-cosmo-teal transition"
                      >
                        Download PDF
                      </a>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <div className="mt-10 bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-10 text-center text-slate-600 dark:text-slate-400 text-sm">
          No magazine issues published yet. Upload one in{' '}
          <Link
            href="/studio"
            className="text-cosmo-teal-dark dark:text-cosmo-teal font-semibold underline"
          >
            /studio
          </Link>{' '}
          under <strong>4. Magazine Issues</strong>.
        </div>
      )}
    </main>
  )
}
