import Link from 'next/link'
import { notFound } from 'next/navigation'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { pastPresidentBySlugQuery } from '@/sanity/lib/queries'

export const revalidate = 60

type SanityImageParam = Parameters<typeof urlFor>[0]

type PastPresidentDetail = {
  _id: string
  name: string
  termYear: string
  teamName?: string | null
  photo?: SanityImageParam | null
  shortPreview?: string | null
  message?: string[] | null
}

export default async function PastPresidentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const president = await client
    .fetch<PastPresidentDetail | null>(pastPresidentBySlugQuery, { slug })
    .catch(() => null)

  if (!president) {
    notFound()
  }

  const paragraphs = president.message?.length
    ? president.message
    : president.shortPreview
      ? [president.shortPreview]
      : []

  const hasPhoto = Boolean(president.photo)

  return (
    <main className="bg-white dark:bg-slate-950 text-cosmo-ink dark:text-slate-100 min-h-screen transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          href="/past-presidents"
          className="inline-block text-sm font-semibold text-cosmo-teal-dark dark:text-cosmo-teal hover:underline mb-8"
        >
          ← Back to Past Presidents
        </Link>

        <div
          className={
            hasPhoto
              ? 'grid grid-cols-1 md:grid-cols-3 gap-10 items-start'
              : 'max-w-2xl mx-auto'
          }
        >
          {hasPhoto && (
            <div className="md:sticky md:top-24">
              <div className="rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shadow-sm">
                <img
                  src={urlFor(president.photo as SanityImageParam).width(800).url()}
                  alt={president.name}
                  className="w-full h-auto object-cover block"
                />
              </div>
              <div className="mt-4 text-center md:text-left">
                <p className="text-xs font-semibold uppercase tracking-widest text-cosmo-teal-dark dark:text-cosmo-teal">
                  President {president.termYear}
                </p>
                {president.teamName && (
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                    {president.teamName}
                  </p>
                )}
              </div>
            </div>
          )}

          <article className={hasPhoto ? 'md:col-span-2 space-y-5' : 'space-y-5'}>
            {!hasPhoto && (
              <p className="text-xs font-semibold uppercase tracking-widest text-cosmo-teal-dark dark:text-cosmo-teal">
                President {president.termYear}
                {president.teamName ? ` · ${president.teamName}` : ''}
              </p>
            )}

            <h1 className="font-display text-3xl sm:text-4xl font-bold text-cosmo-navy dark:text-white leading-tight">
              {president.name}
            </h1>

            {paragraphs.length > 0 ? (
              <div className="space-y-4 text-base leading-relaxed text-slate-700 dark:text-slate-300 max-w-prose">
                {paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Message coming soon.
              </p>
            )}
          </article>
        </div>
      </div>
    </main>
  )
}
