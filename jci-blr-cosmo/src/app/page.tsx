import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import {
  SITE_SETTINGS_QUERY,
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
  const [settings, featuredEvents, latestMagazine, latestAlbums] =
    await Promise.all([
      client.fetch(SITE_SETTINGS_QUERY),
      client.fetch(featuredEventsQuery),
      client.fetch(latestMagazineQuery),
      client.fetch(latestGalleryQuery),
    ])

  const creed: string[] = settings?.creed?.length ? settings.creed : DEFAULT_CREED
  const stats = settings?.stats?.length ? settings.stats : DEFAULT_STATS
  const opportunities = settings?.opportunities || []
  const presidentParagraphs: string[] = settings?.presidentMessage || []

  return (
    <main className="bg-white text-cosmo-ink overflow-x-clip">
      {/* 1. Hero Section with Blurred Background Fill */}
      <section className="relative w-full bg-cosmo-navy overflow-hidden">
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
          href="/team"
          className="absolute bottom-6 right-6 z-30 bg-cosmo-teal text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md hover:bg-cosmo-teal-dark transition"
        >
          {settings?.heroButtonText || 'Meet the Team'}
        </Link>
      </section>

      {/* 2. Vision, Mission & Creed */}
      <section className="max-w-7xl mx-auto px-6 py-16 space-y-10">
        <FadeUp className="grid grid-cols-1 md:grid-cols-4 gap-4 items-baseline border-b border-slate-100 pb-6">
          <div className="text-cosmo-teal text-2xl font-bold tracking-wide">
            <span className="text-xs font-semibold text-cosmo-navy mr-2 uppercase">JCI</span>
            VISION
          </div>
          <p className="md:col-span-3 text-lg">
            {settings?.vision || 'To be the foremost global network of young leaders.'}
          </p>
        </FadeUp>

        <FadeUp delay={0.08} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-baseline border-b border-slate-100 pb-6">
          <div className="text-cosmo-teal text-2xl font-bold tracking-wide">
            <span className="text-xs font-semibold text-cosmo-navy mr-2 uppercase">JCI</span>
            MISSION
          </div>
          <p className="md:col-span-3 text-lg">
            {settings?.mission ||
              'To provide leadership development opportunities that empower young people to create positive change.'}
          </p>
        </FadeUp>

        <FadeUp delay={0.16} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
          <div className="text-cosmo-teal text-2xl font-bold tracking-wide">
            <span className="text-xs font-semibold text-cosmo-navy mr-2 uppercase">JCI</span>
            CREED
          </div>
          <ul className="md:col-span-3 space-y-1.5 text-base list-disc list-inside">
            {creed.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </FadeUp>
      </section>

      {/* 3. Impact Stats Strip */}
      <section>
        <div className="max-w-7xl mx-auto px-6 pb-3">
          <p className="text-sm sm:text-base">
            Welcome to{' '}
            <span className="text-cosmo-teal font-bold tracking-wide uppercase">
              JCI {settings?.chapterName || 'Bangalore Cosmo'}
            </span>
          </p>
        </div>
        <div className="bg-cosmo-teal py-10">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {stats.map((stat: { value: string; label: string }, i: number) => (
              <div key={i}>
                <p className="text-4xl sm:text-5xl font-bold text-cosmo-navy">{stat.value}</p>
                <p className="mt-2 text-xs tracking-widest uppercase">{stat.label}</p>
              </div>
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
              <h3 className="mt-4 text-cosmo-navy font-bold tracking-wide uppercase">
                {settings?.presidentName || 'President Name'}
              </h3>
              <p className="text-cosmo-teal text-xs tracking-widest uppercase">
                {settings?.presidentTitle || 'President 2027'}
              </p>
            </div>
          </div>
        </FadeUp>
      </section>

      {/* 5. Opportunities Grid */}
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
                className="bg-cosmo-teal rounded-xl p-6 text-center shadow-sm hover:-translate-y-1 hover:shadow-md transition"
              >
                <h3 className="text-white text-sm font-bold tracking-wider uppercase mb-3">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-cosmo-ink">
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
              (ev: {
                _id: string
                title: string
                date: string
                location?: string
                poster?: unknown
                registrationUrl?: string
              }) => (
                <div
                  key={ev._id}
                  className="border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
                >
                  {!!ev.poster && (
                    <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                      <img
                        src={urlFor(ev.poster).width(700).url()}
                        alt={ev.title}
                        className="w-full h-full object-
