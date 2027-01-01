import Image from 'next/image'
import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { allEventsQuery } from '@/sanity/lib/queries'
import {
  classifyEvent,
  formatEventDateIST,
  formatEventTimeIST,
  partitionEvents,
  type EventRecord,
} from '@/lib/events'

export const revalidate = 60

type SanityImageParam = Parameters<typeof urlFor>[0]
type EventWithWings = EventRecord & { wings?: string[] | null }

export default async function EventsPage() {
  const events = await client
    .fetch<EventWithWings[]>(allEventsQuery)
    .catch(() => [])
  const { upcomingAndOngoing, past } = partitionEvents(events || [])

  const gridClass = (count: number) =>
    count === 1
      ? 'grid gap-6 grid-cols-1 max-w-xl'
      : count === 2
        ? 'grid gap-6 grid-cols-1 md:grid-cols-2'
        : 'grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3'

  const renderCard = (event: EventWithWings, isActive: boolean) => {
    const status = classifyEvent(event)
    const formattedDate = formatEventDateIST(event.date)
    const formattedTime = formatEventTimeIST(event)
    const eventWings = (event.wings || []).filter(Boolean)

    return (
      <article
        key={event._id}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col group"
      >
        {/* Clickable area linking to full event details */}
        <Link href={`/events/${event._id}`} className="flex flex-col flex-grow">
          {!!event.poster && (
            <div className="relative aspect-[16/9] bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <Image
                src={urlFor(event.poster as SanityImageParam).width(640).url()}
                alt={event.title}
                fill
                className="object-cover object-top group-hover:scale-105 transition duration-300"
              />
              {status === 'ongoing' && (
                <span className="absolute top-3 left-3 bg-cosmo-navy text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                  Happening Today
                </span>
              )}
            </div>
          )}
          <div className="p-5 pb-3 flex flex-col flex-grow">
            {!event.poster && status === 'ongoing' && (
              <span className="inline-block self-start mb-2 bg-cosmo-navy text-white text-xs font-semibold px-3 py-1 rounded-full">
                Happening Today
              </span>
            )}
            <p className="text-xs font-semibold text-cosmo-teal-dark dark:text-cosmo-teal">
              {formattedDate}
              {formattedTime ? ` · ${formattedTime} IST` : ''}
              {event.location ? ` · ${event.location}` : ''}
            </p>
            <h3 className="mt-2 text-lg font-bold text-cosmo-navy dark:text-white group-hover:text-cosmo-teal-dark dark:group-hover:text-cosmo-teal transition">
              {event.title}
            </h3>
            {eventWings.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {eventWings.map((wing) => (
                  <span
                    key={wing}
                    className="inline-block bg-cosmo-teal/15 text-cosmo-navy dark:bg-cosmo-teal/20 dark:text-cosmo-teal text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                  >
                    {wing}
                  </span>
                ))}
              </div>
            )}
            {event.description && (
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 line-clamp-3">
                {event.description}
              </p>
            )}
          </div>
        </Link>

        {/* Card footer with actions kept outside the outer <Link> */}
        <div className="px-5 pb-5 mt-auto pt-2 space-y-2.5">
          <Link
            href={`/events/${event._id}`}
            className="inline-block text-sm font-semibold text-cosmo-teal-dark dark:text-cosmo-teal hover:underline"
          >
            View Details →
          </Link>

          {isActive && (
            <div className="pt-1">
              {event.registrationUrl ? (
                <a
                  href={event.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-haptic inline-block w-full text-center bg-cosmo-navy dark:bg-cosmo-teal text-white dark:text-cosmo-navy text-sm font-semibold px-4 py-2.5 rounded-lg hover:opacity-90 transition"
                >
                  Register via Google Form
                </a>
              ) : (
                <span className="inline-block text-xs font-medium text-slate-500 dark:text-slate-400">
                  Registration link coming soon
                </span>
              )}
            </div>
          )}
        </div>
      </article>
    )
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-cosmo-teal-dark dark:text-cosmo-teal">
          Events &amp; Initiatives
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-cosmo-navy dark:text-white mt-1">
          Chapter Calendar
        </h1>
      </div>

      {/* Upcoming & Ongoing */}
      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold text-cosmo-navy dark:text-white mb-6">
          Upcoming &amp; Ongoing
        </h2>
        {upcomingAndOngoing.length > 0 ? (
          <div className={gridClass(upcomingAndOngoing.length)}>
            {upcomingAndOngoing.map((e) => renderCard(e, true))}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 text-center text-slate-600 dark:text-slate-400 text-sm">
            No upcoming events right now. Add one in{' '}
            <Link
              href="/studio"
              className="text-cosmo-teal-dark dark:text-cosmo-teal font-semibold underline"
            >
              /studio
            </Link>
            .
          </div>
        )}
      </section>

      {/* Past */}
      {past.length > 0 && (
        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold text-cosmo-navy dark:text-white mb-6">
            Past Events
          </h2>
          <div className={`${gridClass(past.length)} opacity-90`}>
            {past.map((e) => renderCard(e, false))}
          </div>
        </section>
      )}
    </main>
  )
}
