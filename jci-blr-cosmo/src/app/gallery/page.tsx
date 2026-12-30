import GalleryGrid from '@/components/GalleryGrid'
import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { allGalleryAlbumsQuery } from '@/sanity/lib/queries'
import { SurpriseButton } from '@/components/SurpriseButton'

export const revalidate = 60

export default async function GalleryPage() {
  const albums = await client.fetch(allGalleryAlbumsQuery).catch(() => [])
  const surpriseHrefs = albums.map((album: any) => `/gallery#album-${album._id}`)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="border-b border-slate-200 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-jci-blue">
            Memories & Moments
          </p>
          <h1 className="text-3xl font-extrabold text-jci-dark mt-1">
            Photo Gallery
          </h1>
        </div>

        <SurpriseButton hrefs={surpriseHrefs} label="Surprise Me" />
      </div>

      {albums.length > 0 ? (
        <div className="mt-10 space-y-14">
          {albums.map((album: any) => {
            const photos =
              album.photos && album.photos.length > 0
                ? album.photos.map((photo: any, idx: number) => ({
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
                <div className="flex items-baseline justify-between mb-4">
                  <h2 className="text-2xl font-bold text-jci-dark">{album.title}</h2>
                  {album.eventDate && (
                    <span className="text-xs font-semibold text-slate-500">
                      {new Date(album.eventDate).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  )}
                </div>

                {photos.length > 0 && <GalleryGrid photos={photos} />}
              </section>
            )
          })}
        </div>
      ) : (
        <div className="mt-10 bg-white border border-dashed border-slate-300 rounded-lg p-10 text-center text-slate-500 text-sm">
          No photo albums yet. Create one in{' '}
          <Link href="/studio" className="text-jci-blue font-semibold underline">
            /studio
          </Link>{' '}
          under <strong>5. Photo Gallery Albums</strong>.
        </div>
      )}
    </div>
  )
}
