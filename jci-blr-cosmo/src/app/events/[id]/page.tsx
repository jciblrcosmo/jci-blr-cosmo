import Link from 'next/link'
import { notFound } from 'next/navigation'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { eventByIdQuery } from '@/sanity/lib/queries'

export const revalidate = 60

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const event = await client.fetch(eventByIdQuery, { id })

  if (!event) {
    notFound()
  }

  const formattedDate = new Date(event.date).toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <main className="bg-white text-cosmo-ink min-h-screen">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <Link
          href="/events"
          className="inline-block text-xs font-semibold text-cosmo-teal hover:underline mb-8"
        >
          ← Back to Events
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Full Poster (no head cropping) */}
          <div className="rounded-xl overflow-hidden bg-slate-100 shadow-sm">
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

            <h1 className="text-3xl sm:text-4xl font-bold text-cosmo-navy">
              {event.title}
            </h1>

            {event.description && (
              <p className="text-sm sm:text-base leading-relaxed whitespace-pre-line text-slate-700">
                {event.description}
              </p>
            )}

            {event.registrationUrl && (
              <div className="pt-4">
                <a
                  href={event.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-cosmo-teal text-white text-sm font-semibold px-6 py-3 rounded-full shadow-md hover:bg-cosmo-teal-dark transition"
                >
                  Register for this Event →
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
