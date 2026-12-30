import Image from 'next/image'
import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { allEventsQuery } from '@/sanity/lib/queries'
import { SurpriseButton } from '@/components/SurpriseButton'

export const revalidate = 60

export default async function EventsPage() {
  const events = await client.fetch(allEventsQuery).catch(() => [])
  const now = new Date()

  const upcoming = events
    .filter((e: any) => new Date(e.date) >= now)
    .sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime())

  const past = events.filter((e: any) => new Date(e.date) < now)

  const surpriseHrefs = events.map((e: any) => `/events/${e._id}`)

  const renderCard = (event: any, isUpcoming: boolean) => (
    <div
      key={event._id}
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition flex flex-col group"
    >
      {/* Clickable area linking to full event details */}
      <Link href={`/events/${event._id}`} className="flex flex-col flex-grow">
        {event.poster && (
          <div className="relative aspect-[16/9] bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <Image
              src={urlFor(event.poster).width(640).url()}
              alt={event.title}
              fill
              className="object-cover object-top group-hover:scale-105 transition duration-300"
            />
          </div>
        )}
        <div className="p-5 pb-3 flex flex-col flex-grow">
          <p className="text-xs font-semibold uppercase tracking-wider text-cosmo-teal">
            {new Date(event.date).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })}
            {event.location ? ` • ${event.location}` : ''}
          </p>
          <h3 className="mt-2 text-lg font-bold text-cosmo-navy dark:text-white group-hover:text-cosmo-teal transition">
            {event.title}
          </h3>
          {event.description && (
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 line-clamp-3">
              {event.description}
            </p>
          )}
        </div>
      </Link>

      {/* Card footer with actions kept outside the outer <Link> */}
      <div className="px-5 pb-5 mt-auto pt-2 space-y-2">
        <Link
          href={`/events/${event._id}`}
          className="inline-block text-xs font-semibold text-cosmo-teal hover:underline"
        >
          View Details →
        </Link>

        {isUpcoming && (
          <div className="pt-1">
            {event.registrationUrl ? (
              <a
                href={event.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-haptic inline-block w-full text-center bg-cosmo-navy dark:bg-cosmo-teal text-white text-sm font-semibold px-4 py-2.5 rounded-md hover:bg-cosmo-teal-dark dark:hover:opacity-90 transition"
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
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-cosmo-teal">
            Events & Initiatives
          </p>
          <h1 className="text-3xl font-extrabold text-cosmo-navy dark:text-white mt-1">
            Chapter Calendar
          </h1>
        </div>

        <SurpriseButton hrefs={surpriseHrefs} label="Surprise Me" />
      </div>

      {/* Upcoming */}
      <section className="mt-10">
        <h2 className="text-xl font-bold text-cosmo-navy dark:text-white mb-6">
          Upcoming & Ongoing
        </h2>
        {upcoming.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-3">
            {upcoming.map((e: any) => renderCard(e, true))}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-lg p-8 text-center text-slate-500 dark:text-slate-400 text-sm">
            No upcoming events right now. Add one in{' '}
            <Link href="/studio" className="text-cosmo-teal font-semibold underline">
              /studio
            </Link>
            .
          </div>
        )}
      </section>

      {/* Past */}
      {past.length > 0 && (
        <section className="mt-14">
          <h2 className="text-xl font-bold text-cosmo-navy dark:text-white mb-6">
            Past Events
          </h2>
          <div className="grid gap-6 md:grid-cols-3 opacity-90">
            {past.map((e: any) => renderCard(e, false))}
          </div>
        </section>
      )}
    </div>
  )
}
