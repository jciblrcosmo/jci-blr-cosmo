import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { allGalleryAlbumsQuery } from '@/sanity/lib/queries'
import { SurpriseButton } from '@/components/SurpriseButton'
import { GalleryFilters } from '@/components/GalleryFilters'

export const revalidate = 60

type SanityImageParam = Parameters<typeof urlFor>[0]

type GalleryAlbumSummary = {
  _id: string
  title: string
  description?: string | null
  eventDate?: string | null
  wings?: string[] | null
  coverPhoto?: SanityImageParam | null
  photoCount?: number | null
}

function getAlbumYearIST(dateStr?: string | null): string | null {
  if (!dateStr) return null
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return null
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
  }).format(d)
}

function formatAlbumDateIST(dateStr: string): string {
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return ''
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(d)
}

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ year?: string; wing?: string }>
}) {
  const { year: yearParam, wing: wingParam } = await searchParams
  const albums =
    (await client
      .fetch<GalleryAlbumSummary[]>(allGalleryAlbumsQuery)
      .catch(() => [])) || []

  // Only show years and wings that actually exist on published albums
  const years = Array.from(
    new Set(
      albums
        .map((album) => getAlbumYearIST(album.eventDate))
        .filter((year): year is string => Boolean(year))
    )
  ).sort((a, b) => Number(b) - Number(a))

  const wings = Array.from(
    new Set(
      albums.flatMap((album) => (album.wings || []).filter(Boolean))
    )
  ).sort((a, b) => a.localeCompare(b))

  const selectedYear =
    yearParam && years.includes(yearParam) ? yearParam : 'all'
  const selectedWing =
    wingParam && wings.includes(wingParam) ? wingParam : 'all'

  const visibleAlbums = albums.filter((album) => {
    const matchesYear =
      selectedYear === 'all' || getAlbumYearIST(album.eventDate) === selectedYear
    const matchesWing =
      selectedWing === 'all' || (album.wings || []).includes(selectedWing)
    return matchesYear && matchesWing
  })

  const surpriseHrefs = visibleAlbums.map((album) => `/gallery/${album._id}`)

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-cosmo-teal-dark dark:text-cosmo-teal">
            Memories &amp; Moments
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-cosmo-navy dark:text-white mt-1">
            Photo Gallery
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Select an event folder to browse photos, latest events first.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {(years.length > 0 || wings.length > 0) && (
            <GalleryFilters
              years={years}
              wings={wings}
              selectedYear={selectedYear}
              selectedWing={selectedWing}
            />
          )}
          {surpriseHrefs.length > 0 && (
            <SurpriseButton hrefs={surpriseHrefs} label="Surprise Me" />
          )}
        </div>
      </div>

      {visibleAlbums.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleAlbums.map((album) => {
            const count = album.photoCount ?? 0
            const albumWings = (album.wings || []).filter(Boolean)

            return (
              <Link
                key={album._id}
                href={`/gallery/${album._id}`}
                className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-cosmo-teal transition flex flex-col"
              >
                <div className="relative aspect-[16/10] bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  {album.coverPhoto ? (
                    <img
                      src={urlFor(album.coverPhoto).width(800).url()}
                      alt={album.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm">
                      No cover photo
                    </div>
                  )}

                  {count > 0 && (
                    <span className="absolute bottom-3 right-3 bg-cosmo-navy/85 text-white text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm">
                      {count} {count === 1 ? 'photo' : 'photos'}
                    </span>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  {album.eventDate && (
                    <p className="text-xs font-semibold uppercase tracking-wider text-cosmo-teal-dark dark:text-cosmo-teal">
                      {formatAlbumDateIST(album.eventDate)}
                    </p>
                  )}

                  <h2 className="mt-1 font-display text-lg font-bold text-cosmo-navy dark:text-white group-hover:text-cosmo-teal-dark dark:group-hover:text-cosmo-teal transition">
                    {album.title}
                  </h2>

                  {album.description && (
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 line-clamp-2">
                      {album.description}
                    </p>
                  )}

                  {albumWings.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {albumWings.map((wing) => (
                        <span
                          key={wing}
                          className="inline-block bg-cosmo-teal/15 text-cosmo-navy dark:bg-cosmo-teal/20 dark:text-cosmo-teal text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                        >
                          {wing}
                        </span>
                      ))}
                    </div>
                  )}

                  <span className="mt-auto pt-4 text-xs font-semibold text-slate-600 dark:text-slate-400 group-hover:text-cosmo-navy dark:group-hover:text-white transition">
                    Open Album &rarr;
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      ) : (
        <div className="mt-10 bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-10 text-center text-slate-600 dark:text-slate-400 text-sm">
          {albums.length > 0 ? (
            <>
              No albums match the selected filters.{' '}
              <Link
                href="/gallery"
                className="text-cosmo-teal-dark dark:text-cosmo-teal font-semibold underline"
              >
                Reset filters
              </Link>
            </>
          ) : (
            <>
              No photo albums yet. Create one in{' '}
              <Link
                href="/studio"
                className="text-cosmo-teal-dark dark:text-cosmo-teal font-semibold underline"
              >
                /studio
              </Link>{' '}
              under <strong>5. Photo Gallery Albums</strong>.
            </>
          )}
        </div>
      )}
    </main>
  )
}
