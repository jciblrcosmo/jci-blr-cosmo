import Image from 'next/image'
import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { allTermsQuery, teamMembersByTermQuery } from '@/sanity/lib/queries'

export const revalidate = 60

type SanityImageParam = Parameters<typeof urlFor>[0]

type Term = {
  _id: string
  yearLabel: string
  teamName?: string | null
  tagline?: string | null
  teamLogo?: SanityImageParam | null
  jciIndiaLogo?: SanityImageParam | null
  jciZoneLogo?: SanityImageParam | null
  isCurrent?: boolean | null
}

type TeamMember = {
  _id: string
  name: string
  role: string
  category?: 'pst' | 'executives' | 'directors' | string | null
  photo?: SanityImageParam | null
  linkedin?: string | null
}

export default async function TeamPage({
  searchParams,
}: {
  searchParams: Promise<{ term?: string }>
}) {
  const { term: selectedYear } = await searchParams
  const terms = (await client.fetch<Term[]>(allTermsQuery).catch(() => [])) || []

  const activeTerm =
    terms.find((t) => t.yearLabel === selectedYear) ||
    terms.find((t) => t.isCurrent) ||
    terms[0]

  const members = activeTerm
    ? (await client
        .fetch<TeamMember[]>(teamMembersByTermQuery, { termId: activeTerm._id })
        .catch(() => [])) || []
    : []

  const teamLogoUrl: string | undefined = activeTerm?.teamLogo
    ? urlFor(activeTerm.teamLogo).width(240).url()
    : undefined
  const jciIndiaLogoUrl: string | undefined = activeTerm?.jciIndiaLogo
    ? urlFor(activeTerm.jciIndiaLogo).width(240).url()
    : undefined
  const jciZoneLogoUrl: string | undefined = activeTerm?.jciZoneLogo
    ? urlFor(activeTerm.jciZoneLogo).width(240).url()
    : undefined

  const hasAnyLogo = Boolean(teamLogoUrl || jciIndiaLogoUrl || jciZoneLogoUrl)

  const teamBlocks = [
    {
      key: 'pst',
      title: 'PST',
      subtitle: 'President, Secretary & Treasurer',
      members: members.filter((m) => m.category === 'pst'),
      headerClass: 'bg-cosmo-navy text-white',
      badgeClass: 'bg-white/20 text-white',
      borderClass: 'border-cosmo-navy/20 dark:border-slate-800',
    },
    {
      key: 'executives',
      title: 'Executives',
      subtitle: 'Executive Committee',
      members: members.filter((m) => m.category === 'executives'),
      headerClass: 'bg-cosmo-teal dark:bg-cosmo-teal-dark text-cosmo-navy dark:text-white',
      badgeClass: 'bg-cosmo-navy/10 dark:bg-white/20 text-cosmo-navy dark:text-white',
      borderClass: 'border-cosmo-teal/40 dark:border-slate-800',
    },
    {
      key: 'directors',
      title: 'Directors',
      subtitle: 'Board of Directors',
      members: members.filter((m) => !m.category || m.category === 'directors'),
      headerClass: 'bg-cosmo-ink dark:bg-slate-800 text-white',
      badgeClass: 'bg-white/20 text-white',
      borderClass: 'border-slate-200 dark:border-slate-800',
    },
  ]

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      {/* Header + Logos + Term Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          {hasAnyLogo && (
            <div className="flex items-center gap-3">
              {teamLogoUrl && (
                <Image
                  src={teamLogoUrl}
                  alt={activeTerm?.teamName || 'Team Logo'}
                  width={80}
                  height={80}
                  className="h-16 sm:h-20 w-auto object-contain rounded-lg bg-white p-1.5 border border-slate-200 dark:border-slate-700 shadow-sm"
                />
              )}
              {teamLogoUrl && (jciIndiaLogoUrl || jciZoneLogoUrl) && (
                <div className="h-12 w-px bg-slate-200 dark:bg-slate-700" />
              )}
              {jciIndiaLogoUrl && (
                <Image
                  src={jciIndiaLogoUrl}
                  alt="JCI India Logo"
                  width={80}
                  height={80}
                  className="h-16 sm:h-20 w-auto object-contain rounded-lg bg-white p-1.5 border border-slate-200 dark:border-slate-700 shadow-sm"
                />
              )}
              {jciZoneLogoUrl && (
                <Image
                  src={jciZoneLogoUrl}
                  alt="JCI Zone Logo"
                  width={80}
                  height={80}
                  className="h-16 sm:h-20 w-auto object-contain rounded-lg bg-white p-1.5 border border-slate-200 dark:border-slate-700 shadow-sm"
                />
              )}
            </div>
          )}

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-cosmo-teal-dark dark:text-cosmo-teal">
              {activeTerm?.yearLabel ? `Term ${activeTerm.yearLabel}` : 'Our Leadership'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-cosmo-navy dark:text-white mt-0.5">
              {activeTerm?.teamName || 'Executive Board'}
            </h1>
            {activeTerm?.tagline && (
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                {activeTerm.tagline}
              </p>
            )}
          </div>
        </div>

        {/* Year Switcher Pills */}
        {terms.length > 1 && (
          <nav aria-label="Select leadership term" className="flex flex-wrap gap-2">
            {terms.map((t) => {
              const isSelected = activeTerm?._id === t._id
              return (
                <Link
                  key={t._id}
                  href={`/team?term=${encodeURIComponent(t.yearLabel)}`}
                  aria-current={isSelected ? 'page' : undefined}
                  className={`px-3.5 py-1.5 rounded-md text-sm font-semibold transition border ${
                    isSelected
                      ? 'bg-cosmo-navy dark:bg-cosmo-teal text-white dark:text-cosmo-navy border-cosmo-navy dark:border-cosmo-teal'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:border-cosmo-teal hover:text-cosmo-teal-dark dark:hover:text-cosmo-teal'
                  }`}
                >
                  {t.yearLabel}
                </Link>
              )
            })}
          </nav>
        )}
      </div>

      {/* Categorized Team Blocks */}
      {members.length > 0 ? (
        <div className="mt-10 space-y-10">
          {teamBlocks.map((block) => (
            <section
              key={block.key}
              className={`rounded-2xl border ${block.borderClass} bg-white dark:bg-slate-900 shadow-sm overflow-hidden`}
            >
              {/* Block Header */}
              <div
                className={`${block.headerClass} px-6 py-4 flex items-center justify-between gap-4`}
              >
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold tracking-wide">
                    {block.title}
                  </h2>
                  <p className="text-xs opacity-90">{block.subtitle}</p>
                </div>
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full shrink-0 ${block.badgeClass}`}
                >
                  {block.members.length}{' '}
                  {block.members.length === 1 ? 'Member' : 'Members'}
                </span>
              </div>

              {/* Block Content */}
              <div className="p-6">
                {block.members.length === 0 ? (
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    No members added in this section yet.
                  </p>
                ) : (
                  <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {block.members.map((member) => (
                      <article
                        key={member._id}
                        className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm text-center"
                      >
                        <div className="relative aspect-square bg-slate-100 dark:bg-slate-800">
                          {member.photo ? (
                            <Image
                              src={urlFor(member.photo).width(500).url()}
                              alt={member.name}
                              fill
                              className="object-cover object-top"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-400 text-3xl font-bold bg-slate-100 dark:bg-slate-800">
                              {member.name?.charAt(0)}
                            </div>
                          )}
                        </div>
                        <div className="p-4">
                          <h3 className="font-bold text-cosmo-navy dark:text-white text-base">
                            {member.name}
                          </h3>
                          <p className="text-xs font-semibold uppercase tracking-wider text-cosmo-teal-dark dark:text-cosmo-teal mt-1">
                            {member.role}
                          </p>
                          {member.linkedin && (
                            <a
                              href={member.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-block mt-3 text-xs font-semibold text-cosmo-navy dark:text-slate-200 hover:underline"
                            >
                              LinkedIn Profile &rarr;
                            </a>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="mt-10 bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-10 text-center text-slate-600 dark:text-slate-400 text-sm">
          No team members added for this term yet. Add them in{' '}
          <Link
            href="/studio"
            className="text-cosmo-teal-dark dark:text-cosmo-teal font-semibold underline"
          >
            /studio
          </Link>{' '}
          under <strong>2. Team Members</strong>.
        </div>
      )}
    </main>
  )
}
