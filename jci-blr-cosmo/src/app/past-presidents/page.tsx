import Image from 'next/image'
import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { allPastPresidentsQuery } from '@/sanity/lib/queries'

export const revalidate = 60

type SanityImageParam = Parameters<typeof urlFor>[0]

type PastPresident = {
  _id: string
  name: string
  slug?: string | null
  termYear: string
  teamName?: string | null
  photo?: SanityImageParam | null
  shortPreview?: string | null
}

export default async function PastPresidentsPage() {
  const presidents = (await client
    .fetch<PastPresident[]>(allPastPresidentsQuery)
    .catch(() => [])) || []

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-cosmo-teal-dark dark:text-cosmo-teal">
          Legacy &amp; Leadership
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-cosmo-navy dark:text-white mt-1">
          Past Presidents
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
          Honouring the leaders who shaped JCI Bangalore Cosmo over the years. Select any portrait to read their full message.
        </p>
      </div>

      {presidents.length > 0 ? (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {presidents.map((president) => {
            const href = president.slug ? `/past-presidents/${president.slug}` : '#'

            return (
              <Link
                key={president._id}
                href={href}
                className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
              >
                <div className="relative aspect-[4/5] bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  {president.photo ? (
                    <Image
                      src={urlFor(president.photo).width(600).height(750).fit('crop').url()}
                      alt={president.name}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400 text-5xl font-bold">
                      {president.name?.charAt(0)}
                    </div>
                  )}
                </div>

                <div className="p-5 flex flex-col flex-grow">
                  <p className="text-xs font-semibold uppercase tracking-wider text-cosmo-teal-dark dark:text-cosmo-teal">
                    President {president.termYear}
                    {president.teamName ? ` · ${president.teamName}` : ''}
                  </p>
                  <h2 className="font-display mt-1 text-xl font-bold text-cosmo-navy dark:text-white group-hover:text-cosmo-teal-dark dark:group-hover:text-cosmo-teal transition">
                    {president.name}
                  </h2>
                  {president.shortPreview && (
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                      {president.shortPreview}
                    </p>
                  )}
                  <span className="mt-auto pt-4 inline-block text-sm font-semibold text-cosmo-teal-dark dark:text-cosmo-teal group-hover:underline">
                    Read Full Message →
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      ) : (
        <div className="mt-10 bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-10 text-center text-slate-600 dark:text-slate-400 text-sm">
          No past presidents added yet. Add them in{' '}
          <Link
            href="/studio"
            className="text-cosmo-teal-dark dark:text-cosmo-teal font-semibold underline"
          >
            /studio
          </Link>{' '}
          under <strong>Past Presidents</strong>.
        </div>
      )}
    </main>
  )
}
