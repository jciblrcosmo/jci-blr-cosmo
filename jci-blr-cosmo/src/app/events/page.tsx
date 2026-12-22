import Image from 'next/image'
import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { allEventsQuery } from '@/sanity/lib/queries'

export const revalidate = 60

export default async function EventsPage() {
  const events = await client.fetch(allEventsQuery).catch(() => [])
  const now = new Date()

  const upcoming = events
    .filter((e: any) => new Date(e.date) >= now)
    .sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime())

  const past = events.filter((e: any) => new Date(e.date) < now)

  const renderCard = (event: any, isUpcoming: boolean) => (
    <div
      key={event._id}
      className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition flex flex-col group"
    >
      {/* Clickable area linking to full event details */}
      <Link href={`/events/${event._id}`} className="flex flex-col flex-grow">
        {event.poster && (
          <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
            <Image
              src={urlFor(event.poster).width(640).url()}
              alt={event.title}
              fill
              className="object-cover object-top group-hover:scale-105 transition duration-300"
            />
          </div>
        )}
        <div className="p-5 pb-3 flex flex-col flex-grow">
          <p className="text-xs font-semibold uppercase tracking-wider text-jci-blue">
            {new Date(event.date).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })}
            {event.location ? ` • ${event.location}` : ''}
          </p>
          <h3 className="mt-2 text-lg font-bold text-jci-dark group-hover:text-jci-blue transition">
            {event.title}
          </h3>
          {event.description && (
            <p className="mt-2 text-sm text-slate-600 line-clamp-3">
              {event.description}
            </p>
          )}
        </div>
      </Link>

      {/* Card footer with actions kept outside the outer <Link> */}
      <div className="px-5 pb-5 mt-auto pt-2 space-y-2">
        <Link
          href={`/events/${event._id}`}
          className="inline-block text-xs font-semibold text-jci-blue hover:underline"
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
                className="inline-block w-full text-center bg-jci-navy text-white text-sm font-semibold px-4 py-2.5 rounded-md hover:bg-jci-blue transition"
              >
                Register via Google Form
              </a>
            ) : (
              <span className="inline-block text-xs font-medium text-slate-500">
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
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-bold uppercase tracking-widest text-jci-blue">
          Events & Initiatives
        </p>
        <h1 className="text-3xl font-extrabold text-jci-dark mt-1">
          Chapter Calendar
        </h1>
      </div>

      {/* Upcoming */}
      <section className="mt-10">
        <h2 className="text-xl font-bold text-jci-dark mb-6">Upcoming & Ongoing</h2>
        {upcoming.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-3">
            {upcoming.map((e: any) => renderCard(e, true))}
          </div>
        ) : (
          <div className="bg-white border border-dashed border-slate-300 rounded-lg p-8 text-center text-slate-500 text-sm">
            No upcoming events right now. Add one in{' '}
            <Link href="/studio" className="text-jci-blue font-semibold underline">/studio</Link>.
          </div>
        )}
      </section>

      {/* Past */}
      {past.length > 0 && (
        <section className="mt-14">
          <h2 className="text-xl font-bold text-jci-dark mb-6">Past Events</h2>
          <div className="grid gap-6 md:grid-cols-3 opacity-90">
            {past.map((e: any) => renderCard(e, false))}
          </div>
        </section>
      )}
    </div>
  )
}
