'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

export type GalleryPhoto = {
  url: string
  alt?: string
  downloadName?: string
}

export default function GalleryGrid({ photos }: { photos: GalleryPhoto[] }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const selectedPhoto = selectedIndex !== null ? photos[selectedIndex] : null

  useEffect(() => {
    if (selectedIndex === null) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null)
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % photos.length))
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedIndex, photos.length])

  const getDownloadUrl = (url: string, filename?: string) => {
    const separator = url.includes('?') ? '&' : '?'
    const safeName = (filename || 'jci-blr-cosmo-photo')
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-')
    return `${url}${separator}dl=${safeName}.jpg`
  }

  return (
    <>
      {/* Thumbnail Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {photos.map((photo, idx) => (
          <button
            key={photo.url + idx}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            className="group relative aspect-square overflow-hidden rounded-xl bg-slate-100 focus:outline-none focus:ring-2 focus:ring-jci-blue cursor-pointer"
          >
            <Image
              src={photo.url}
              alt={photo.alt || 'Gallery photo'}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
              <span className="opacity-0 group-hover:opacity-100 transition-opacity text-white text-xs font-semibold bg-black/60 px-3 py-1.5 rounded-full">
                View
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          {/* Top Bar */}
          <div
            className="w-full max-w-5xl flex items-center justify-between mb-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-sm text-white/80">
              {selectedIndex + 1} / {photos.length}
            </p>
            <div className="flex items-center gap-3">
              <a
                href={getDownloadUrl(selectedPhoto.url, selectedPhoto.downloadName)}
                className="inline-flex items-center gap-2 bg-jci-blue hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-md transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3"
                  />
                </svg>
                Download
              </a>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="p-2 rounded-md hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Image Area */}
          <div
            className="relative w-full max-w-5xl flex-1 max-h-[80vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {photos.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex - 1 + photos.length) % photos.length)
                }
                className="absolute left-2 z-10 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white cursor-pointer"
                aria-label="Previous photo"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
            )}

            <img
              src={selectedPhoto.url}
              alt={selectedPhoto.alt || 'Gallery photo'}
              className="max-h-[80vh] max-w-full object-contain rounded-lg"
            />

            {photos.length > 1 && (
              <button
                type="button"
                onClick={() => setSelectedIndex((selectedIndex + 1) % photos.length)}
                className="absolute right-2 z-10 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white cursor-pointer"
                aria-label="Next photo"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>
      )}
    </>
  )
}
