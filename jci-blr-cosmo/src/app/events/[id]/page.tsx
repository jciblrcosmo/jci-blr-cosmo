import Link from 'next/link'
import { notFound } from 'next/navigation'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { eventByIdQuery, SITE_SETTINGS_QUERY } from '@/sanity/lib/queries'
import ShareEventButtons from '@/components/ShareEventButtons'
import { ConfettiLink } from '@/components/ConfettiLink'

export const revalidate = 60

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const [event, settings] = await Promise.all([
    client.fetch(eventByIdQuery, { id }),
    client.fetch(SITE_SETTINGS_QUERY).catch(() => null),
  ])

  if (!event) {
    notFound()
  }

  const formattedDate = new Date(event.date).toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  const instagram = settings?.socialLinks?.find(
    (s: { platform?: string; handle?: string; url?: string }) =>
      s.platform?.toLowerCase() === 'instagram'
  )

  return (
    <main className="bg-white dark:bg-slate-950 text-cosmo-ink dark:text-slate-100 min-h-screen transition-colors">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <Link
          href="/events"
          className="inline-block text-xs font-semibold text-cosmo-teal hover:underline mb-8"
        >
          ← Back to Events
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Full Poster (no head cropping) */}
          <div className="rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shadow-sm">
            {!!event.poster && (
              <img
                src={urlFor(event.poster).width(1000).url()}
                alt={event.title}
                className="w-full h-auto object-contain block"
              />
            )}
          </div>

          {/* Full Event Details */}
          <div className="space-y-5">
            <p className="text-xs font-semibold text-cosmo-teal uppercase tracking-widest">
              {formattedDate}
              {event.location ? ` · ${event.location}` : ''}
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold text-cosmo-navy dark:text-white">
              {event.title}
            </h1>

            {/* Optional Venue / Google Maps block */}
            {(event.location || event.googleMapsUrl) && (
              <div className="flex flex-wrap items-center gap-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm">
                <span aria-hidden="true">📍</span>
                {event.location && (
                  <span className="font-medium text-cosmo-navy dark:text-white">
                    {event.location}
                  </span>
                )}
                {event.googleMapsUrl && (
                  <a
                    href={event.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-haptic ml-auto inline-flex items-center gap-1 rounded-full bg-cosmo-teal/15 hover:bg-cosmo-teal text-cosmo-navy dark:text-cosmo-teal hover:text-white dark:hover:text-white px-3 py-1 text-xs font-semibold transition"
                  >
                    Open in Google Maps ↗
                  </a>
                )}
              </div>
            )}

            {event.description && (
              <p className="text-sm sm:text-base leading-relaxed whitespace-pre-line text-slate-700 dark:text-slate-300">
                {event.description}
              </p>
            )}

            {event.registrationUrl && (
              <div className="pt-2">
                <ConfettiLink
                  href={event.registrationUrl}
                  external
                  className="inline-block bg-cosmo-teal text-white text-sm font-semibold px-6 py-3 rounded-full shadow-md hover:bg-cosmo-teal-dark transition"
                >
                  Register for this Event →
                </ConfettiLink>
              </div>
            )}

            {/* Share Buttons */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Invite Your Friends
              </p>
              <ShareEventButtons title={event.title} eventId={event._id} />
            </div>

            {/* Social Tag Callout */}
            {instagram?.handle && (
              <div className="bg-cosmo-teal/10 dark:bg-cosmo-teal/15 border border-cosmo-teal/20 dark:border-cosmo-teal/30 rounded-lg p-4 text-xs sm:text-sm text-cosmo-ink dark:text-slate-200">
                Attending this event? Tag us{' '}
                {instagram.url ? (
                  <a
                    href={instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-cosmo-navy dark:text-white hover:text-cosmo-teal underline"
                  >
                    {instagram.handle}
                  </a>
                ) : (
                  <span className="font-semibold text-cosmo-navy dark:text-white">
                    {instagram.handle}
                  </span>
                )}{' '}
                in your photos and stories!
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
