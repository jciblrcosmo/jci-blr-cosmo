import GalleryGrid from '@/components/GalleryGrid'
import Image from 'next/image'
import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { allGalleryAlbumsQuery } from '@/sanity/lib/queries'

export const revalidate = 60

export default async function GalleryPage() {
  const albums = await client.fetch(allGalleryAlbumsQuery).catch(() => [])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-bold uppercase tracking-widest text-jci-blue">
          Memories & Moments
        </p>
        <h1 className="text-3xl font-extrabold text-jci-dark mt-1">
          Photo Gallery
        </h1>
      </div>

      {albums.length > 0 ? (
        <div className="mt-10 space-y-14">
          {albums.map((album: any) => (
            <section key={album._id}>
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

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {album.photos && album.photos.length > 0 ? (
                  album.photos.map((photo: any, idx: number) => (
                    <div
                      key={photo._key || idx}
                      className="relative aspect-square rounded-lg overflow-hidden bg-slate-100 border border-slate-200"
                    >
                      <Image
                        src={urlFor(photo).width(600).url()}
                        alt={`${album.title} photo ${idx + 1}`}
                        fill
                        className="object-cover hover:scale-105 transition duration-300"
                      />
                    </div>
                  ))
                ) : album.coverPhoto ? (
                  <div className="relative aspect-square rounded-lg overflow-hidden bg-slate-100 border border-slate-200">
                    <Image
                      src={urlFor(album.coverPhoto).width(600).url()}
                      alt={album.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : null}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="mt-10 bg-white border border-dashed border-slate-300 rounded-lg p-10 text-center text-slate-500 text-sm">
          No photo albums yet. Create one in{' '}
          <Link href="/studio" className="text-jci-blue font-semibold underline">/studio</Link>{' '}
          under <strong>5. Photo Gallery Albums</strong>.
        </div>
      )}
    </div>
  )
}
