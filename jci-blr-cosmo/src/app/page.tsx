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
import { FadeUp, StaggerGrid, StaggerItem } from '@/components/Motion'

export const revalidate = 60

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
  const [settings, activeTerm, featuredEvents, latestMagazine, latestAlbums] =
    await Promise.all([
      client.fetch(SITE_SETTINGS_QUERY),
      client.fetch(activeTermQuery).catch(() => null),
      client.fetch(featuredEventsQuery),
      client.fetch(latestMagazineQuery),
      client.fetch(latestGalleryQuery),
    ])

  const creed: string[] = settings?.creed?.length ? settings.creed : DEFAULT_CREED
  const stats = settings?.stats?.length ? settings.stats : DEFAULT_STATS
  const opportunities = settings?.opportunities || []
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
    .filter((h: any) => h?.image)
    .map((h: any) => ({
      imageUrl: urlFor(h.image).width(1400).url(),
      category: h.category,
      title: h.title,
      subtitle: h.subtitle,
    }))

  return (
    <main className="bg-white dark:bg-slate-950 text-cosmo-ink dark:text-slate-100 overflow-x-clip transition-colors">
      {/* 1. Hero Section with Blurred Background Fill & Sparkle Trail */}
      <section className="relative w-full bg-cosmo-navy overflow-hidden">
        <HeroSparkleTrail>
          {!!settings?.heroImage && (
            <>
              <img
                src={urlFor(settings.heroImage).width(1200).fit('crop').url()}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-60 pointer-events-none"
              />
              <img
                src={urlFor(settings.heroImage).width(1600).fit('crop').url()}
                alt="JCI Bangalore Cosmo Team"
                className="relative z-10 w-full h-auto max-h-[85vh] object-contain mx-auto block"
              />
            </>
          )}
          <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
          <Link
            href={
              activeTerm?.yearLabel
                ? `/team?term=${encodeURIComponent(activeTerm.yearLabel)}`
                : '/team'
            }
            className="btn-haptic absolute bottom-6 right-6 z-30 bg-cosmo-teal text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md hover:bg-cosmo-teal-dark transition"
          >
            {settings?.heroButtonText || 'Meet the Team'}
          </Link>
        </HeroSparkleTrail>
      </section>

      {/* Active Term Branding Strip (Mobile-Friendly) */}
      {(activeTerm || hasTermLogos) && (
        <section className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 transition-colors">
          <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <p className="text-[11px] font-bold uppercase tracking-widest text-cosmo-teal">
                {activeTerm?.yearLabel ? `Term ${activeTerm.yearLabel}` : 'Current Term'}
              </p>
              <p className="text-lg font-extrabold text-cosmo-navy dark:text-white">
                {activeTerm?.teamName || 'Executive Board'}
              </p>
              {activeTerm?.tagline && (
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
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

      {/* 2. Vision, Mission & Creed */}
      <section className="max-w-7xl mx-auto px-6 py-16 space-y-10">
        <FadeUp className="grid grid-cols-1 md:grid-cols-4 gap-4 items-baseline border-b border-slate-100 dark:border-slate-800 pb-6">
          <div className="text-cosmo-teal text-2xl font-bold tracking-wide">
            <span className="text-xs font-semibold text-cosmo-navy dark:text-slate-300 mr-2 uppercase">
              JCI
            </span>
            VISION
          </div>
          <p className="md:col-span-3 text-lg">
            {settings?.vision || 'To be the foremost global network of young leaders.'}
          </p>
        </FadeUp>

        <FadeUp
          delay={0.08}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 items-baseline border-b border-slate-100 dark:border-slate-800 pb-6"
        >
          <div className="text-cosmo-teal text-2xl font-bold tracking-wide">
            <span className="text-xs font-semibold text-cosmo-navy dark:text-slate-300 mr-2 uppercase">
              JCI
            </span>
            MISSION
          </div>
          <p className="md:col-span-3 text-lg">
            {settings?.mission ||
              'To provide leadership development opportunities that empower young people to create positive change.'}
          </p>
        </FadeUp>

        <FadeUp delay={0.16} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
          <div className="text-cosmo-teal text-2xl font-bold tracking-wide">
            <span className="text-xs font-semibold text-cosmo-navy dark:text-slate-300 mr-2 uppercase">
              JCI
            </span>
            CREED
          </div>
          <ul className="md:col-span-3 space-y-1.5 text-base list-disc list-inside">
            {creed.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </FadeUp>
      </section>

      {/* 3. Impact Stats Strip with Animated Milestone Counters */}
      <section>
        <div className="max-w-7xl mx-auto px-6 pb-3">
          <p className="text-sm sm:text-base">
            Welcome to{' '}
            <span className="text-cosmo-teal font-bold tracking-wide uppercase">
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

      {/* 4. President's Message */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <FadeUp>
          <h2 className="text-cosmo-teal text-xl sm:text-2xl font-bold tracking-wide uppercase mb-6">
            President&apos;s Message
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
            <div className="md:col-span-2 space-y-4 text-sm sm:text-base leading-relaxed">
              {presidentParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="flex flex-col items-center text-center">
              {!!settings?.presidentPhoto && (
                <img
                  src={urlFor(settings.presidentPhoto).width(500).height(500).fit('crop').url()}
                  alt={settings.presidentName || 'President'}
                  className="w-56 h-56 rounded-full object-cover shadow-md border-4 border-cosmo-teal/30"
                />
              )}
              <h3 className="mt-4 text-cosmo-navy dark:text-white font-bold tracking-wide uppercase">
                {settings?.presidentName || 'President Name'}
              </h3>
              <p className="text-cosmo-teal text-xs tracking-widest uppercase">
                {settings?.presidentTitle || 'President 2027'}
              </p>
            </div>
          </div>
        </FadeUp>
      </section>

      {/* 5. Opportunities Grid with Interactive Hover Lift & Teal Glow */}
      {opportunities.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-12">
          <h2 className="text-center text-cosmo-teal text-xl sm:text-2xl font-bold tracking-wide uppercase mb-10">
            {settings?.opportunitiesHeading ||
              'Opportunities Awaiting You at JCI Bangalore Cosmo'}
          </h2>
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {opportunities.map((item: { title: string; description: string }, i: number) => (
              <StaggerItem
                key={i}
                className="opportunity-card bg-cosmo-teal dark:bg-cosmo-teal-dark rounded-xl p-6 text-center shadow-sm"
              >
                <h3 className="text-white text-sm font-bold tracking-wider uppercase mb-3">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-cosmo-ink dark:text-slate-950">
                  {item.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>
      )}

      {/* 6. Upcoming Events */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-cosmo-teal text-xl font-bold tracking-wide uppercase">
            Upcoming Events
          </h2>
          <Link href="/events" className="text-cosmo-teal text-xs hover:underline">
            View All →
          </Link>
        </div>

        {featuredEvents?.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredEvents.map(
              (
                ev: {
                  _id: string
                  title: string
                  date: string
                  location?: string
                  poster?: unknown
                  registrationUrl?: string
                },
                idx: number
              ) => (
                <div
                  key={ev._id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
                >
                  {!!ev.poster && (
                    <div className="relative aspect-[16/10] bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <img
                        src={urlFor(ev.poster).width(700).url()}
                        alt={ev.title}
                        className="w-full h-full object-cover object-top"
                      />
                      {idx === 0 && (
                        <div className="absolute top-3 left-3">
                          <EventCountdown date={ev.date} />
                        </div>
                      )}
                    </div>
                  )}
                  <div className="p-5 flex-1 flex flex-col">
                    {!ev.poster && idx === 0 && (
                      <div className="mb-2">
                        <EventCountdown date={ev.date} />
                      </div>
                    )}
                    <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      {new Date(ev.date).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                      {ev.location ? ` · ${ev.location}` : ''}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-cosmo-navy dark:text-white">
                      {ev.title}
                    </h3>
                    <div className="mt-auto pt-4 flex items-center gap-4">
                      {ev.registrationUrl ? (
                        <ConfettiLink
                          href={ev.registrationUrl}
                          external
                          className="inline-block text-xs font-semibold text-cosmo-teal hover:underline"
                        >
                          Register Now →
                        </ConfettiLink>
                      ) : (
                        <Link
                          href={`/events/${ev._id}`}
                          className="inline-block text-xs font-semibold text-cosmo-teal hover:underline"
                        >
                          View Details →
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        ) : (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No upcoming events scheduled right now. Check back soon!
          </p>
        )}
      </section>

      {/* 7. Featured Publication */}
      <section className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        <div className="md:col-span-2 space-y-4">
          <h2 className="text-cosmo-teal text-xl font-bold tracking-wide uppercase">
            Featured Publication
          </h2>
          {latestMagazine?.title && (
            <p className="text-lg font-bold text-cosmo-navy dark:text-white">
              {latestMagazine.title}
              {latestMagazine.issueNumber ? ` · Issue ${latestMagazine.issueNumber}` : ''}
            </p>
          )}
          <p className="text-sm sm:text-base max-w-xl">
            {latestMagazine?.editorsNote ||
              settings?.publicationIntro ||
              'Explore leadership perspectives, event highlights, and member stories from JCI Bangalore Cosmo.'}
          </p>
          <div className="flex flex-wrap gap-3">
            {(latestMagazine?.pdfUrl || latestMagazine?.externalLink) && (
              <ConfettiLink
                href={latestMagazine.pdfUrl || latestMagazine.externalLink}
                external
                className="inline-block bg-cosmo-navy dark:bg-cosmo-teal text-white rounded-full px-5 py-2 text-xs font-semibold hover:opacity-90 transition"
              >
                Read Latest Issue
              </ConfettiLink>
            )}
            <Link
              href="/magazine"
              className="btn-haptic inline-block border border-slate-300 dark:border-slate-700 rounded-full px-5 py-2 text-xs font-semibold hover:bg-cosmo-teal hover:text-white hover:border-cosmo-teal transition"
            >
              Magazine Archive
            </Link>
          </div>
        </div>

        <div className="aspect-[4/3] bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden flex items-center justify-center">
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

      {/* Press & Flagship Events Carousel */}
      {highlightSlides.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-12">
          <div className="mb-6">
            <h2 className="text-cosmo-teal text-xl font-bold tracking-wide uppercase">
              In The Spotlight
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Press clippings and moments from our flagship events
            </p>
          </div>
          <HighlightsCarousel slides={highlightSlides} />
        </section>
      )}

      {/* 8. Photo Gallery Preview */}
      <section className="max-w-7xl mx-auto px-6 py-12 pb-20">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-cosmo-teal text-xl font-bold tracking-wide uppercase">
              Photo Gallery
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              {settings?.gallerySubtitle || 'View highlights from latest events'}
            </p>
          </div>
          <Link href="/gallery" className="text-cosmo-teal text-xs hover:underline">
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
                coverPhoto?: unknown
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
                  <p className="mt-2 text-sm font-semibold text-cosmo-navy dark:text-white group-hover:text-cosmo-teal transition">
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

      {/* 9. Follow Our Journey Strip */}
      {settings?.socialLinks?.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 pb-16">
          <div className="bg-cosmo-navy dark:bg-slate-900 border border-transparent dark:border-slate-800 text-white rounded-2xl px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h2 className="text-xl sm:text-2xl font-bold tracking-wide">
                Follow Our Journey
              </h2>
              <p className="mt-1 text-sm text-white/80">
                Stay updated with event recaps, leadership stories, and community projects.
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
                      className="btn-haptic inline-flex items-center gap-2 bg-white/10 hover:bg-cosmo-teal text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition"
                    >
                      <span className="capitalize">{social.platform || 'Link'}</span>
                      {social.handle && (
                        <span className="font-normal opacity-80">{social.handle}</span>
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
