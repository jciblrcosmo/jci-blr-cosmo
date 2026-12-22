import Link from 'next/link'
import Image from 'next/image'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import {
  activeTermQuery,
  featuredEventsQuery,
  latestMagazineQuery,
  latestGalleryQuery,
} from '@/sanity/lib/queries'

export const revalidate = 60

export default async function HomePage() {
  const [term, events, magazine, albums] = await Promise.all([
    client.fetch(activeTermQuery).catch(() => null),
    client.fetch(featuredEventsQuery).catch(() => []),
    client.fetch(latestMagazineQuery).catch(() => null),
    client.fetch(latestGalleryQuery).catch(() => []),
  ])

  return (
    <div>
      {/* Corporate Hero */}
      <section className="bg-gradient-to-br from-jci-dark via-jci-navy to-jci-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <span className="inline-block bg-jci-gold text-jci-dark text-xs font-bold uppercase tracking-widest px-3 py-1 rounded">
            {term?.yearLabel ? `Term ${term.yearLabel}` : 'JCI Bangalore Cosmo'}
          </span>
          <h1 className="mt-5 text-4xl md:text-5xl font-extrabold tracking-tight max-w-3xl leading-tight">
            {term?.teamName
              ? `${term.teamName}: ${term.tagline || 'Leading Positive Change Together'}`
              : 'Developing Leaders for a Changing World'}
          </h1>
          <p className="mt-5 text-base md:text-lg text-slate-200 max-w-2xl">
            Official digital home of JCI Bangalore Cosmo. Discover upcoming initiatives, register for events, read our latest magazine, and explore moments from our community.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/events"
              className="bg-white text-jci-navy font-semibold px-6 py-3 rounded-md hover:bg-slate-100 transition"
            >
              Upcoming Events
            </Link>
            <Link
              href="/team"
              className="border border-white/40 text-white font-semibold px-6 py-3 rounded-md hover:bg-white/10 transition"
            >
              Meet the Team
            </Link>
          </div>
        </div>
      </section>

      {/* Ongoing Events */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-jci-dark">Ongoing & Upcoming Events</h2>
            <p className="text-slate-600 text-sm mt-1">Register directly through our Google Forms.</p>
          </div>
          <Link href="/events" className="text-sm font-semibold text-jci-blue hover:underline">
            View all &rarr;
          </Link>
        </div>

        {events.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-3">
            {events.map((event: any) => (
              <div
                key={event._id}
                className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm flex flex-col"
              >
                {event.poster && (
                  <div className="relative aspect-[16/9] bg-slate-100">
                    <Image
                      src={urlFor(event.poster).width(640).url()}
                      alt={event.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-5 flex flex-col flex-grow">
                  <p className="text-xs font-semibold uppercase tracking-wider text-jci-blue">
                    {new Date(event.date).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                    {event.location ? ` • ${event.location}` : ''}
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-jci-dark">{event.title}</h3>
                  {event.description && (
                    <p className="mt-2 text-sm text-slate-600 line-clamp-2">{event.description}</p>
                  )}
                  <div className="mt-auto pt-5">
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
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-dashed border-slate-300 rounded-lg p-8 text-center text-slate-500 text-sm">
            No upcoming events yet. Add one in{' '}
            <Link href="/studio" className="text-jci-blue font-semibold underline">/studio</Link>{' '}
            to see it appear here automatically.
          </div>
        )}
      </section>

      {/* Latest Magazine Spotlight */}
      <section className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-jci-blue font-bold text-xs uppercase tracking-widest">
              Featured Publication
            </p>
            <h2 className="mt-2 text-3xl font-bold text-jci-dark">
              {magazine?.title || 'Official Chapter Magazine'}
            </h2>
            {magazine?.issueNumber && (
              <p className="text-sm font-semibold text-slate-500 mt-1">{magazine.issueNumber}</p>
            )}
            <p className="mt-4 text-slate-600">
              {magazine?.editorsNote ||
                'Explore leadership perspectives, event highlights, and member stories from JCI Bangalore Cosmo.'}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {(magazine?.pdfUrl || magazine?.externalLink) && (
                <a
                  href={magazine.pdfUrl || magazine.externalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-jci-blue text-white font-semibold px-5 py-2.5 rounded-md hover:bg-jci-navy transition text-sm"
                >
                  Read Latest Issue
                </a>
              )}
              <Link
                href="/magazine"
                className="border border-slate-300 text-slate-800 font-semibold px-5 py-2.5 rounded-md hover:bg-slate-50 transition text-sm"
              >
                Magazine Archive
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center">
            {magazine?.coverImage ? (
              <Image
                src={urlFor(magazine.coverImage).width(800).url()}
                alt={magazine.title}
                fill
                className="object-cover"
              />
            ) : (
              <span className="text-sm text-slate-400">Upload a magazine cover in /studio</span>
            )}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-jci-dark">Photo Gallery</h2>
            <p className="text-slate-600 text-sm mt-1">Highlights from our latest events and initiatives.</p>
          </div>
          <Link href="/gallery" className="text-sm font-semibold text-jci-blue hover:underline">
            All albums &rarr;
          </Link>
        </div>

        {albums.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {albums.map((album: any) => (
              <Link
                key={album._id}
                href="/gallery"
                className="group relative aspect-square rounded-lg overflow-hidden bg-slate-200 border border-slate-200"
              >
                {album.coverPhoto && (
                  <Image
                    src={urlFor(album.coverPhoto).width(500).url()}
                    alt={album.title}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-300"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-jci-dark/80 via-transparent to-transparent flex items-end p-3">
                  <div>
                    <p className="text-white text-sm font-semibold leading-tight">{album.title}</p>
                    <p className="text-slate-300 text-xs">{album.photoCount || 0} photos</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-dashed border-slate-300 rounded-lg p-8 text-center text-slate-500 text-sm">
            No albums yet. Create your first photo album in{' '}
            <Link href="/studio" className="text-jci-blue font-semibold underline">/studio</Link>.
          </div>
        )}
      </section>
    </div>
  )
}