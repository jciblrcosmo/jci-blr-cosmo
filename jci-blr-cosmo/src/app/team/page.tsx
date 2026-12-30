import Image from 'next/image'
import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import {
  allTermsQuery,
  teamMembersByTermQuery,
} from '@/sanity/lib/queries'

export const revalidate = 60

export default async function TeamPage({
  searchParams,
}: {
  searchParams: Promise<{ term?: string }>
}) {
  const { term: selectedYear } = await searchParams
  const terms = await client.fetch(allTermsQuery).catch(() => [])

  const activeTerm =
    terms.find((t: any) => t.yearLabel === selectedYear) ||
    terms.find((t: any) => t.isCurrent) ||
    terms[0]

  const members = activeTerm
    ? await client
        .fetch(teamMembersByTermQuery, { termId: activeTerm._id })
        .catch(() => [])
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
      members: members.filter((m: any) => m.category === 'pst'),
      headerClass: 'bg-cosmo-navy text-white',
      borderClass: 'border-cosmo-navy/20',
    },
    {
      key: 'executives',
      title: 'Executives',
      subtitle: 'Executive Committee',
      members: members.filter((m: any) => m.category === 'executives'),
      headerClass: 'bg-cosmo-teal text-white',
      borderClass: 'border-cosmo-teal/30',
    },
    {
      key: 'directors',
      title: 'Directors',
      subtitle: 'Board of Directors',
      members: members.filter((m: any) => !m.category || m.category === 'directors'),
      headerClass: 'bg-cosmo-ink text-white',
      borderClass: 'border-slate-200',
    },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      {/* Header + Logos + Term Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          {hasAnyLogo && (
            <div className="flex items-center gap-3">
              {teamLogoUrl && (
                <Image
                  src={teamLogoUrl}
                  alt={activeTerm?.teamName || 'Team Logo'}
                  width={80}
                  height={80}
                  className="h-16 sm:h-20 w-auto object-contain rounded-lg bg-white p-1.5 border border-slate-200 shadow-sm"
                />
              )}
              {teamLogoUrl && (jciIndiaLogoUrl || jciZoneLogoUrl) && (
                <div className="h-12 w-px bg-slate-200" />
              )}
              {jciIndiaLogoUrl && (
                <Image
                  src={jciIndiaLogoUrl}
                  alt="JCI India Logo"
                  width={80}
                  height={80}
                  className="h-16 sm:h-20 w-auto object-contain rounded-lg bg-white p-1.5 border border-slate-200 shadow-sm"
                />
              )}
              {jciZoneLogoUrl && (
                <Image
                  src={jciZoneLogoUrl}
                  alt="JCI Zone Logo"
                  width={80}
                  height={80}
                  className="h-16 sm:h-20 w-auto object-contain rounded-lg bg-white p-1.5 border border-slate-200 shadow-sm"
                />
              )}
            </div>
          )}

          <div>
            <p className="text-xs font-bold uppercase tracking-widest
