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

type OpportunityItem = {
  title?: string
  description?: string
  tier?: 'core' | 'additional'
}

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
  const opportunities: OpportunityItem[] = settings?.opportunities || []

  // Controlled directly by the "Display Group" radio toggle in Sanity Studio
  const corePortfolios = opportunities.filter((item) => item.tier !== 'additional')
  const additionalWings = opportunities.filter((item) => item.tier === 'additional')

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
      {/* 1. Hero Section */}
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
                {settings?.heroHeadline || 'Inspiring Leaders. Empowering Communities.'}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                {settings?.heroSubtitle ||
                  'Building leaders, fostering connections and creating lasting positive change.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/events"
                className="btn-haptic inline-flex items-center justify-center bg-cosmo-teal text-cosmo-navy text-sm font-semibold px-6 py-2.5 rounded-full shadow-sm hover:bg-white transition"
              >
                {settings?.heroPrimaryCtaText || 'Explore Our Events'}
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
                {settings?.heroTertiaryCtaText || 'Become a Cosmate'}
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
            {settings?.welcomePrefix || 'Welcome to'}{' '}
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

      {/* 3. Upcoming Events */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-cosmo-teal-dark dark:text-cosmo-teal">
              {settings?.upcomingEyebrow || "What's Next"}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-cosmo-navy dark:text-white mt-1">
              {settings?.upcomingHeading || 'Upcoming Events'}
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
              {settings?.upcomingEmptyText ||
                'No upcoming events scheduled right now. Check back soon or explore our past initiatives.'}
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
        <div className="max-w-7xl mx-auto px-6 py-16 space-y-10">
          <FadeUp className="grid grid-cols-1 md:grid-cols-4 gap-4 items-baseline border-b border-slate-200/80 dark:border-slate-800 pb-6">
            <h2 className="font-display text-cosmo-navy dark:text-cosmo-teal text-2xl font-bold">
              <span className="text-xs font-sans font-semibold text-cosmo-teal-dark dark:text-slate-300 mr-2 uppercase tracking-wider">
                JCI
              </span>
              Vision
            </h2>
            <p className="md:col-span-3 text-base sm:text-lg leading-relaxed">
              {settings?.vision || 'To be the foremost global network of young leaders.'}
            </p>
          </FadeUp>

          <FadeUp
            delay={0.08}
            className="grid grid-cols-1 md:grid-cols-4 gap-4 items-baseline border-b border-slate-200/80 dark:border-slate-800 pb-6"
          >
            <h2 className="font-display text-cosmo-navy dark:text-cosmo-teal text-2xl font-bold">
              <span className="text-xs font-sans font-semibold text-cosmo-teal-dark dark:text-slate-300 mr-2 uppercase tracking-wider">
                JCI
              </span>
              Mission
            </h2>
            <p className="md:col-span-3 text-base sm:text-lg leading-relaxed">
              {settings?.mission ||
                'To provide leadership development opportunities that empower young people to create positive change.'}
            </p>
          </FadeUp>

          <FadeUp delay={0.16} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
            <h2 className="font-display text-cosmo-navy dark:text-cosmo-teal text-2xl font-bold">
              <span className="text-xs font-sans font-semibold text-cosmo-teal-dark dark:text-slate-300 mr-2 uppercase tracking-wider">
                JCI
              </span>
              Creed
            </h2>
            <ul className="md:col-span-3 space-y-2 text-sm sm:text-base leading-relaxed list-disc list-inside">
              {creed.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </FadeUp>
        </div>
      </section>

      {/* 5. President's Message */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <FadeUp>
          <p className="text-xs font-semibold uppercase tracking-widest text-cosmo-teal-dark dark:text-cosmo-teal">
            {settings?.presidentEyebrow || 'Leadership Note'}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-cosmo-navy dark:text-white mt-1 mb-8">
            {settings?.presidentHeading || "President's Message"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
            <div className="md:col-span-2 max-w-prose space-y-4 text-base leading-relaxed text-slate-800 dark:text-slate-200">
              {presidentParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="flex flex-col items-center text-center md:sticky md:top-24">
              {!!settings?.presidentPhoto && (
                <img
                  src={urlFor(settings.presidentPhoto).width(500).height(500).fit('crop').url()}
                  alt={settings.presidentName || 'Chapter President'}
                  className="w-56 h-56 rounded-full object-cover object-top shadow-md border-4 border-cosmo-teal/40"
                />
              )}
              <h3 className="mt-4 text-lg font-bold text-cosmo-navy dark:text-white">
                {settings?.presidentName || 'President Name'}
              </h3>
              <p className="text-cosmo-teal-dark dark:text-cosmo-teal text-sm font-medium">
                {settings?.presidentTitle || 'President 2027'}
              </p>
            </div>
          </div>
        </FadeUp>
      </section>

      {/* 6. Opportunities & Portfolios (Grouped via Sanity 'tier' toggle) */}
      {opportunities.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-14">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-cosmo-teal-dark dark:text-cosmo-teal">
              {settings?.opportunitiesEyebrow || 'Areas of Opportunity'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-cosmo-navy dark:text-white mt-1">
              {settings?.opportunitiesHeading ||
                'Opportunities Awaiting You at JCI Bangalore Cosmo'}
            </h2>
          </div>

          <div className="space-y-10">
            {corePortfolios.length > 0 && (
              <div>
                {additionalWings.length > 0 && (
                  <h3 className="text-sm font-bold uppercase tracking-wider text-cosmo-navy dark:text-slate-200 mb-4 text-center sm:text-left">
                    {settings?.corePortfoliosHeading || 'Core Portfolios'}
                  </h3>
                )}
                <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {corePortfolios.map((item, i) => (
                    <StaggerItem
                      key={i}
                      className="opportunity-card bg-cosmo-navy text-white rounded-xl p-6 shadow-sm"
                    >
                      <h4 className="text-base font-bold text-cosmo-teal mb-2">
                        {item.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-slate-100">
                        {item.description}
                      </p>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </div>
            )}

            {additionalWings.length > 0 && (
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-cosmo-navy dark:text-slate-200 mb-4 text-center sm:text-left">
                  {settings?.additionalWingsHeading || 'Wings & Additional Opportunities'}
                </h3>
                <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {additionalWings.map((item, i) => (
                    <StaggerItem
                      key={i}
                      className="opportunity-card bg-cosmo-teal/20 dark:bg-slate-900 border border-cosmo-teal/40 dark:border-slate-700 rounded-xl p-5"
                    >
                      <h4 className="text-sm font-bold text-cosmo-navy dark:text-cosmo-teal mb-2">
                        {item.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {item.description}
                      </p>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 7. Chapter Achievements & Press Coverage */}
      {highlightSlides.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-14">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-cosmo-teal-dark dark:text-cosmo-teal">
              {settings?.spotlightEyebrow || 'Recognition & Press'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-cosmo-navy dark:text-white mt-1">
              {settings?.spotlightHeading || 'In The Spotlight'}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {settings?.spotlightSubtitle ||
                'Press clippings and moments from our flagship events'}
            </p>
          </div>
          <HighlightsCarousel slides={highlightSlides} />
        </section>
      )}

      {/* 8. Featured Publication */}
      <section className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        <div className="md:col-span-2 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-cosmo-teal-dark dark:text-cosmo-teal">
            {settings?.publicationEyebrow || 'Chapter Publication'}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-cosmo-navy dark:text-white">
            {settings?.publicationHeading || 'Featured Publication'}
          </h2>
          {latestMagazine?.title && (
            <p className="text-lg font-bold text-cosmo-navy dark:text-white">
              {latestMagazine.title}
              {latestMagazine.issueNumber ? ` · Issue ${latestMagazine.issueNumber}` : ''}
            </p>
          )}
          <p className="text-sm sm:text-base max-w-prose leading-relaxed text-slate-700 dark:text-slate-300">
            {latestMagazine?.editorsNote ||
              settings?.publicationIntro ||
              'Explore leadership perspectives, event highlights, and member stories from JCI Bangalore Cosmo.'}
          </p>
          <div className="flex flex-wrap gap-3">
            {magazineReadUrl && (
              <ConfettiLink
                href={magazineReadUrl}
                external
                className="inline-block bg-cosmo-navy dark:bg-cosmo-teal text-white dark:text-cosmo-navy rounded-full px-5 py-2.5 text-sm font-semibold hover:opacity-90 transition"
              >
                Read Issue
              </ConfettiLink>
            )}
            {magazineHasPdf && latestMagazine?.externalLink && (
              <a
                href={latestMagazine.pdfUrl}
                download
                className="btn-haptic inline-block border border-cosmo-navy dark:border-cosmo-teal text-cosmo-navy dark:text-cosmo-teal rounded-full px-5 py-2.5 text-sm font-semibold hover:bg-cosmo-navy hover:text-white transition"
              >
                Download PDF
              </a>
            )}
            <Link
              href="/magazine"
              className="btn-haptic inline-block border border-slate-300 dark:border-slate-700 rounded-full px-5 py-2.5 text-sm font-semibold hover:bg-cosmo-teal hover:text-cosmo-navy hover:border-cosmo-teal transition"
            >
              Magazine Archive
            </Link>
          </div>
        </div>

        <div className="aspect-[4/3] bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden flex items-center justify-center shadow-sm">
          {latestMagazine?.coverImage ? (
            <img
              src={urlFor(latestMagazine.coverImage).width(800).url()}
              alt={latestMagazine.title || 'Latest Magazine Cover'}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-sm text-slate-500 dark:text-slate-400">
              Latest Magazine Cover
            </span>
          )}
        </div>
      </section>

      {/* 9. Photo Gallery Preview */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-cosmo-teal-dark dark:text-cosmo-teal">
              {settings?.galleryEyebrow || 'Moments & Memories'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-cosmo-navy dark:text-white mt-1">
              {settings?.galleryHeading || 'Photo Gallery'}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {settings?.gallerySubtitle || 'View highlights from latest events'}
            </p>
          </div>
          <Link
            href="/gallery"
            className="text-sm font-semibold text-cosmo-teal-dark dark:text-cosmo-teal hover:underline shrink-0"
          >
            View All →
          </Link>
        </div>

        {latestAlbums?.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {latestAlbums.map(
              (album: {
                _id: string
                title: string
                eventDate?: string
                coverPhoto?: SanityImageParam
                photoCount?: number
              }) => (
                <Link key={album._id} href="/gallery" className="group block">
                  <div className="aspect-video rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800">
                    {!!album.coverPhoto && (
                      <img
                        src={urlFor(album.coverPhoto).width(600).url()}
                        alt={album.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                    )}
                  </div>
                  <p className="mt-2.5 text-sm font-bold text-cosmo-navy dark:text-white group-hover:text-cosmo-teal-dark dark:group-hover:text-cosmo-teal transition">
                    {album.title}
                  </p>
                  {typeof album.photoCount === 'number' && (
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {album.photoCount} {album.photoCount === 1 ? 'photo' : 'photos'}
                    </p>
                  )}
                </Link>
              )
            )}
          </div>
        ) : (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No photo albums uploaded yet.
          </p>
        )}
      </section>

      {/* 10. Membership Invitation */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-cosmo-teal-dark dark:text-cosmo-teal">
              {settings?.membershipEyebrow || 'Join Our Chapter'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-cosmo-navy dark:text-white mt-1">
              {settings?.membershipHeading || 'Ready to Become a Cosmate?'}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              {settings?.membershipDescription ||
                'Connect with driven young professionals, build leadership skills, and contribute to meaningful community initiatives in Bengaluru.'}
            </p>
          </div>
          <Link
            href="/contact"
            className="btn-haptic shrink-0 inline-flex items-center justify-center bg-cosmo-navy dark:bg-cosmo-teal text-white dark:text-cosmo-navy text-sm font-semibold px-6 py-3 rounded-full hover:opacity-90 transition"
          >
            {settings?.membershipButtonText || 'Enquire About Membership'}
          </Link>
        </div>
      </section>

      {/* 11. Follow Our Journey Strip */}
      {settings?.socialLinks?.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 pt-6 pb-16">
          <div className="bg-cosmo-navy dark:bg-slate-900 border border-transparent dark:border-slate-800 text-white rounded-2xl px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                {settings?.socialHeading || 'Follow Our Journey'}
              </h2>
              <p className="mt-1 text-sm text-slate-200">
                {settings?.socialSubtitle ||
                  'Stay updated with event recaps, leadership stories, and community projects.'}
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {settings.socialLinks.map(
                (
                  social: { platform?: string; handle?: string; url?: string },
                  i: number
                ) =>
                  social.url ? (
                    <a
                      key={i}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-haptic inline-flex items-center gap-2 bg-white/10 hover:bg-cosmo-teal hover:text-cosmo-navy text-white text-sm font-semibold px-5 py-2.5 rounded-full transition"
                    >
                      <span className="capitalize">{social.platform || 'Link'}</span>
                      {social.handle && (
                        <span className="font-normal opacity-85">{social.handle}</span>
                      )}
                    </a>
                  ) : null
              )}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
