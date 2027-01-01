import Link from 'next/link'
import { notFound } from 'next/navigation'
import GalleryGrid from '@/components/GalleryGrid'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { galleryAlbumByIdQuery } from '@/sanity/lib/queries'

export const revalidate = 60

type SanityImageParam = Parameters<typeof urlFor>[0]

type GalleryAlbum = {
  _id: string
  title: string
  description?: string | null
  eventDate?: string | null
  wings?: string[] | null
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

export default async function GalleryAlbumPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const album = await client
    .fetch<GalleryAlbum | null>(galleryAlbumByIdQuery, { id })
    .catch(() => null)

  if (!album) {
    notFound()
  }

  const albumWings = (album.wings || []).filter(Boolean)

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
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <Link
          href="/gallery"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-cosmo-teal-dark dark:text-cosmo-teal hover:underline mb-4"
        >
          &larr; Back to Gallery
        </Link>

        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-cosmo-navy dark:text-white">
            {album.title}
          </h1>
          <div className="flex items-center gap-3 text-xs font-semibold text-slate-600 dark:text-slate-400">
            {album.eventDate && <span>{formatAlbumDateIST(album.eventDate)}</span>}
            {photos.length > 0 && (
              <span>
                {album.eventDate ? '· ' : ''}
                {photos.length} {photos.length === 1 ? 'photo' : 'photos'}
              </span>
            )}
          </div>
        </div>

        {album.description && (
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl">
            {album.description}
          </p>
        )}

        {albumWings.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {albumWings.map((wing) => (
              <span
                key={wing}
                className="inline-block bg-cosmo-teal/15 text-cosmo-navy dark:bg-cosmo-teal/20 dark:text-cosmo-teal text-xs font-semibold px-3 py-1 rounded-full"
              >
                {wing}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-8">
        {photos.length > 0 ? (
          <GalleryGrid photos={photos} />
        ) : (
          <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-10 text-center text-slate-600 dark:text-slate-400 text-sm">
            No photos uploaded to this album yet.
          </div>
        )}
      </div>
    </main>
  )
}
