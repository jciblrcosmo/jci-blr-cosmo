import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import HighlightsCarousel, { type HighlightSlide } from '@/components/HighlightsCarousel'
import { HeroSparkleTrail } from '@/components/HeroSparkleTrail'
import { MilestoneCounter } from '@/components/MilestoneCounter'
import { EventCountdown } from '@/components/EventCountdown'
import { ConfettiLink } from '@/components/ConfettiLink'
import {
  SITE_SETTINGS_QUERY,
  activeTermQuery,
  featuredEventsQuery,
  latestMagazineQuery,
  latestGalleryQuery,
} from '@/sanity/lib/queries'
import {
  classifyEvent,
  formatEventDateIST,
  formatEventTimeIST,
  partitionEvents,
  type EventRecord,
} from '@/lib/events'
import { FadeUp, StaggerGrid, StaggerItem } from '@/components/Motion'

export const revalidate = 60

type SanityImageParam = Parameters<typeof urlFor>[0]

const DEFAULT_CREED = [
  'Faith in God gives life meaning and purpose.',
  'Brotherhood crosses national barriers.',
  'Free people achieve economic fairness through free enterprise.',
  'Laws, not individuals, should govern.',
  'Human personality is the world’s greatest treasure.',
  'Serving humanity is life’s highest calling.',
]

const DEFAULT_STATS = [
  { value: '25+', label: 'Events Last Year' },
  { value: '1', label: 'One JCI Family' },
  { value: '75+', label: 'Members Joined' },
]

const CORE_PORTFOLIO_KEYWORDS = [
  'local organisation',
  'local organization',
  'business development',
  'individual development',
  'growth & development',
  'growth and development',
  'community development',
]

function isCorePortfolio(title: string): boolean {
  const lower = title.toLowerCase().trim()
  return CORE_PORTFOLIO_KEYWORDS.some((kw) => lower.includes(kw))
}

export default async function HomePage() {
  const [settings, activeTerm, allEvents, latestMagazine, latestAlbums] =
    await Promise.all([
      client.fetch(SITE_SETTINGS_QUERY).catch(() => null),
      client.fetch(activeTermQuery).catch(() => null),
      client.fetch<EventRecord[]>(featuredEventsQuery).catch(() => []),
      client.fetch(latestMagazineQuery).catch(() => null),
      client.fetch(latestGalleryQuery).catch(() => []),
    ])

  const { upcomingAndOngoing } = partitionEvents(allEvents || [])
  const visibleUpcoming = upcomingAndOngoing.slice(0, 3)

  const creed: string[] = settings?.creed?.length ? settings.creed : DEFAULT_CREED
  const stats = settings?.stats?.length ? settings.stats : DEFAULT_STATS
  const opportunities: { title: string; description: string }[] =
    settings?.opportunities || []

  const corePortfolios = opportunities.filter((item) => isCorePortfolio(item.title || ''))
  const otherWings = opportunities.filter((item) => !isCorePortfolio(item.title || ''))

  const presidentParagraphs: string[] = settings?.presidentMessage || []

  const teamLogoUrl: string | undefined = activeTerm?.teamLogo
    ? urlFor(activeTerm.teamLogo).width(240).url()
    : undefined
  const jciIndiaLogoUrl: string | undefined = activeTerm?.jciIndiaLogo
    ? urlFor(activeTerm.jciIndiaLogo).width(240).url()
    : undefined
  const jciZoneLogoUrl: string | undefined = activeTerm?.jciZoneLogo
    ? urlFor(activeTerm.jciZoneLogo).width(240).url()
    : undefined
  const hasTermLogos = Boolean(teamLogoUrl || jciIndiaLogoUrl || jciZoneLogoUrl)

  const highlightSlides: HighlightSlide[] = (settings?.highlights || [])
    .filter((h: { image?: SanityImageParam }) => Boolean(h?.image))
    .map(
      (h: {
        image: SanityImageParam
        category?: string
        title?: string
        subtitle?: string
      }) => ({
        imageUrl: urlFor(h.image).width(1400).url(),
        category: h.category,
        title: h.title,
        subtitle: h.subtitle,
      })
    )

  const teamHref = activeTerm?.yearLabel
    ? `/team?term=${encodeURIComponent(activeTerm.yearLabel)}`
    : '/team'

  const magazineReadUrl = latestMagazine?.externalLink || latestMagazine?.pdfUrl
  const magazineHasPdf = Boolean(latestMagazine?.pdfUrl)

  return (
    <main className="bg-white dark:bg-slate-950 text-cosmo-ink dark:text-slate-100 overflow-x-clip transition-colors">
      {/* 1. Hero Section — Unobstructed Team Photo + Clear Editorial Hierarchy */}
      <section className="w-full bg-cosmo-navy overflow-hidden">
        <div className="relative w-full">
          <HeroSparkleTrail>
            {!!settings?.heroImage && (
              <>
                <img
                  src={urlFor(settings.heroImage).width(1200).fit('crop').url()}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-50 pointer-events-none"
                />
                <img
                  src={urlFor(settings.heroImage).width(1600).fit('crop').url()}
                  alt="JCI Bangalore Cosmo team members"
                  className="relative z-10 w-full h-auto max-h-[68vh] object-contain mx-auto block"
                />
              </>
            )}
          </HeroSparkleTrail>
        </div>

        <div className="bg-cosmo-navy border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-8 md:py-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                Inspiring Leaders. Empowering Communities.
              </h1>
              <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                Building leaders, fostering connections and creating lasting positive change.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/events"
                className="btn-haptic inline-flex items-center justify-center bg-cosmo-teal text-cosmo-navy text-sm font-semibold px-6 py-2.5 rounded-full shadow-sm hover:bg-white transition"
              >
                Explore Our Events
              </Link>
              <Link
                href={teamHref}
                className="btn-haptic inline-flex items-center justify-center border border-white/40 text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-white/10 transition"
              >
                {settings?.heroButtonText || 'Meet Our Team'}
              </Link>
              <Link
                href="/contact"
                className="text-sm font-medium text-cosmo-teal hover:text-white underline underline-offset-4 px-2 py-1 transition"
              >
                Become a Cosmate
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Active Term Strip */}
      {(activeTerm || hasTermLogos) && (
        <section className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 transition-colors">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <p className="text-xs font-semibold tracking-wider uppercase text-cosmo-ink/70 dark:text-cosmo-teal">
                {activeTerm?.yearLabel ? `Term ${activeTerm.yearLabel}` : 'Current Term'}
              </p>
              <p className="text-base sm:text-lg font-bold text-cosmo-navy dark:text-white">
                {activeTerm?.teamName || 'Executive Board'}
              </p>
              {activeTerm?.tagline && (
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  {activeTerm.tagline}
                </p>
              )}
            </div>

            {hasTermLogos && (
              <div className="flex items-center justify-center gap-3">
                {teamLogoUrl && (
                  <img
                    src={teamLogoUrl}
                    alt={activeTerm?.teamName || 'Team Logo'}
                    className="h-12 sm:h-14 w-auto object-contain rounded-lg bg-white p-1.5 border border-slate-200 dark:border-slate-700 shadow-sm"
                  />
                )}
                {teamLogoUrl && (jciIndiaLogoUrl || jciZoneLogoUrl) && (
                  <div className="h-9 w-px bg-slate-200 dark:bg-slate-700" />
                )}
                {jciIndiaLogoUrl && (
                  <img
                    src={jciIndiaLogoUrl}
                    alt="JCI India Logo"
                    className="h-12 sm:h-14 w-auto object-contain rounded-lg bg-white p-1.5 border border-slate-200 dark:border-slate-700 shadow-sm"
                  />
                )}
                {jciZoneLogoUrl && (
                  <img
                    src={jciZoneLogoUrl}
                    alt="JCI Zone Logo"
                    className="h-12 sm:h-14 w-auto object-contain rounded-lg bg-white p-1.5 border border-slate-200 dark:border-slate-700 shadow-sm"
                  />
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 2. Chapter Impact Statistics */}
      <section className="pt-12">
        <div className="max-w-7xl mx-auto px-6 pb-4">
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300">
            Welcome to{' '}
            <span className="text-cosmo-navy dark:text-cosmo-teal font-bold tracking-wide">
              JCI {settings?.chapterName || 'Bangalore Cosmo'}
            </span>
          </p>
        </div>
        <div className="bg-cosmo-teal dark:bg-cosmo-teal-dark py-10 transition-colors">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {stats.map((stat: { value: string; label: string }, i: number) => (
              <MilestoneCounter key={i} value={stat.value} label={stat.label} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Upcoming Events (Using Shared Asia/Kolkata Logic) */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-cosmo-teal-dark dark:text-cosmo-teal">
              What&apos;s Next
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-cosmo-navy dark:text-white mt-1">
              Upcoming Events
            </h2>
          </div>
          <Link
            href="/events"
            className="text-sm font-semibold text-cosmo-teal-dark dark:text-cosmo-teal hover:underline shrink-0"
          >
            View All →
          </Link>
        </div>

        {visibleUpcoming.length > 0 ? (
          <div
            className={`grid gap-6 ${
              visibleUpcoming.length === 1
                ? 'grid-cols-1 max-w-xl'
                : visibleUpcoming.length === 2
                  ? 'grid-cols-1 md:grid-cols-2'
                  : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {visibleUpcoming.map((ev, idx) => {
              const status = classifyEvent(ev)
              const formattedDate = formatEventDateIST(ev.date)
              const formattedTime = formatEventTimeIST(ev)

              return (
                <article
                  key={ev._id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
                >
                  {!!ev.poster && (
                    <div className="relative aspect-[16/10] bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <img
                        src={urlFor(ev.poster as SanityImageParam).width(700).url()}
                        alt={ev.title}
                        className="w-full h-full object-cover object-top"
                      />
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        {status === 'ongoing' ? (
                          <span className="inline-block bg-cosmo-navy text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                            Happening Today
                          </span>
                        ) : idx === 0 ? (
                          <EventCountdown date={ev.date} />
                        ) : null}
                      </div>
                    </div>
                  )}

                  <div className="p-5 flex-1 flex flex-col">
                    {!ev.poster && (
                      <div className="mb-2">
                        {status === 'ongoing' ? (
                          <span className="inline-block bg-cosmo-navy text-white text-xs font-semibold px-3 py-1 rounded-full">
                            Happening Today
                          </span>
                        ) : idx === 0 ? (
                          <EventCountdown date={ev.date} />
                        ) : null}
                      </div>
                    )}

                    <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                      {formattedDate}
                      {formattedTime ? ` · ${formattedTime} IST` : ''}
                      {ev.location ? ` · ${ev.location}` : ''}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-cosmo-navy dark:text-white">
                      {ev.title}
                    </h3>
                    {ev.description && (
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 line-clamp-2">
                        {ev.description}
                      </p>
                    )}

                    <div className="mt-auto pt-4 flex flex-wrap items-center gap-4">
                      <Link
                        href={`/events/${ev._id}`}
                        className="text-sm font-semibold text-cosmo-teal-dark dark:text-cosmo-teal hover:underline"
                      >
                        View Details →
                      </Link>
                      {ev.registrationUrl && (
                        <ConfettiLink
                          href={ev.registrationUrl}
                          external
                          className="text-sm font-semibold text-cosmo-navy dark:text-white hover:underline"
                        >
                          Register Now
                        </ConfettiLink>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="bg-slate-50 dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 text-center">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              No upcoming events scheduled right now. Check back soon or explore our past initiatives.
            </p>
            <Link
              href="/events"
              className="mt-3 inline-block text-sm font-semibold text-cosmo-teal-dark dark:text-cosmo-teal hover:underline"
            >
              Browse Events Calendar →
            </Link>
          </div>
        )}
      </section>

      {/* 4. JCI Vision, Mission & Creed */}
      <section className="bg-slate-50/70 dark:bg-slate-900/50 border-y border-slate-100 dark:border-slate-800">
