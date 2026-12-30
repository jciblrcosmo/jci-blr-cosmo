import Image from 'next/image'
import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { allMagazinesQuery } from '@/sanity/lib/queries'

export const revalidate = 60

export default async function MagazinePage() {
  const issues = await client.fetch(allMagazinesQuery).catch(() => [])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <p className="text-xs font-bold uppercase tracking-widest text-cosmo-teal">
          Publications
        </p>
        <h1 className="text-3xl font-extrabold text-cosmo-navy dark:text-white mt-1">
          Chapter Magazine Archive
        </h1>
      </div>

      {issues.length > 0 ? (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {issues.map((issue: any) => (
            <div
              key={issue._id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden shadow-sm flex flex-col"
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
                <p className="text-xs font-semibold uppercase tracking-wider text-cosmo-teal">
                  {issue.issueNumber || 'Edition'} •{' '}
                  {new Date(issue.releaseDate).toLocaleDateString('en-IN', {
                    month: 'short',
                    year: 'numeric',
                  })}
                </p>
                <h2 className="mt-1 text-lg font-bold text-cosmo-navy dark:text-white">
                  {issue.title}
                </h2>
                {issue.editorsNote && (
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 line-clamp-3">
                    {issue.editorsNote}
                  </p>
                )}
                <div className="mt-auto pt-5">
                  {issue.pdfUrl || issue.externalLink ? (
                    <a
                      href={issue.pdfUrl || issue.externalLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block w-full text-center bg-cosmo-navy dark:bg-cosmo-teal text-white text-sm font-semibold px-4 py-2.5 rounded-md hover:bg-cosmo-teal-dark dark:hover:opacity-90 transition"
                    >
                      Read Issue (PDF)
                    </a>
                  ) : (
                    <span className="text-xs text-slate-400">PDF link not added yet</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-10 bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-lg p-10 text-center text-slate-500 dark:text-slate-400 text-sm">
          No magazine issues published yet. Upload one in{' '}
          <Link href="/studio" className="text-cosmo-teal font-semibold underline">
            /studio
          </Link>{' '}
          under <strong>4. Magazine Issues</strong>.
        </div>
      )}
    </div>
  )
}
