import GalleryGrid from '@/components/GalleryGrid'
import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { allGalleryAlbumsQuery } from '@/sanity/lib/queries'
import { SurpriseButton } from '@/components/SurpriseButton'

export const revalidate = 60

type SanityImageParam = Parameters<typeof urlFor>[0]

type GalleryAlbum = {
  _id: string
  title: string
  eventDate?: string | null
  coverPhoto?: SanityImageParam | null
  photos?: SanityImageParam[] | null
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

export default async function GalleryPage() {
  const albums = (await client
    .fetch<GalleryAlbum[]>(allGalleryAlbumsQuery)
    .catch(() => [])) || []

  const surpriseHrefs = albums.map((album) => `/gallery#album-${album._id}`)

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
        </div>

        {surpriseHrefs.length > 0 && (
          <SurpriseButton hrefs={surpriseHrefs} label="Surprise Me" />
        )}
      </div>

      {albums.length > 0 ? (
        <div className="mt-10 space-y-14">
          {albums.map((album) => {
            const photos =
              album.photos && album.photos.length > 0
                ? album.photos.map((photo, idx) => ({
                    url: urlFor(photo).url(),
                    alt: `${album.title} photo ${idx + 1}`,
                    downloadName: `${album.title}-${idx + 1}`,
                  }))
                : album.coverPhoto
                  ? [
                      {
                        url: urlFor(album.coverPhoto).url(),
                        alt: album.title,
                        downloadName: album.title,
                      },
                    ]
                  : []

            return (
              <section
                key={album._id}
                id={`album-${album._id}`}
                className="scroll-mt-36"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                  <h2 className="font-display text-2xl font-bold text-cosmo-navy dark:text-white">
                    {album.title}
                  </h2>
                  {album.eventDate && (
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                      {formatAlbumDateIST(album.eventDate)}
                    </span>
                  )}
                </div>

                {photos.length > 0 && <GalleryGrid photos={photos} />}
              </section>
            )
          })}
        </div>
      ) : (
        <div className="mt-10 bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-10 text-center text-slate-600 dark:text-slate-400 text-sm">
          No photo albums yet. Create one in{' '}
          <Link
            href="/studio"
            className="text-cosmo-teal-dark dark:text-cosmo-teal font-semibold underline"
          >
            /studio
          </Link>{' '}
          under <strong>5. Photo Gallery Albums</strong>.
        </div>
      )}
    </main>
  )
}
