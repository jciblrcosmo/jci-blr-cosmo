'use client'

import { useState, useEffect, useCallback } from 'react'

export interface HighlightSlide {
  imageUrl: string
  category?: 'press' | 'event'
  title?: string
  subtitle?: string
}

export default function HighlightsCarousel({
  slides,
}: {
  slides: HighlightSlide[]
}) {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)

  const total = slides.length

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % total)
  }, [total])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + total) % total)
  }, [total])

  useEffect(() => {
    if (paused || total <= 1) return
    const timer = setInterval(next, 4500)
    return () => clearInterval(timer)
  }, [paused, total, next])

  if (!total) return null

  const active = slides[current]

  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden bg-cosmo-navy shadow-md border border-slate-200"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slide Frame */}
      <div className="relative h-[380px] sm:h-[460px] md:h-[520px] w-full flex items-center justify-center overflow-hidden">
        {/* Blurred Backdrop for mismatched aspect ratios */}
        <img
          src={active.imageUrl}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-40 pointer-events-none"
        />

        {/* Main Image (uncropped so newspaper text stays readable) */}
        <img
          key={active.imageUrl}
          src={active.imageUrl}
          alt={active.title || 'JCI Bangalore Cosmo Highlight'}
          className="relative z-10 max-h-full max-w-full object-contain transition-opacity duration-500"
        />

        {/* Bottom Gradient + Caption */}
        {(active.title || active.subtitle || active.category) && (
          <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-6 pt-12 pb-6 text-white">
            {active.category && (
              <span className="inline-block bg-cosmo-teal text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-2">
                {active.category === 'press' ? 'In The News' : 'Flagship Event'}
              </span>
            )}
            {active.title && (
              <h3 className="text-lg sm:text-xl font-bold leading-snug">
                {active.title}
              </h3>
            )}
            {active.subtitle && (
              <p className="text-xs sm:text-sm text-white/80 mt-0.5">
                {active.subtitle}
              </p>
            )}
          </div>
        )}

        {/* Prev / Next Arrows */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-30 h-10 w-10 rounded-full bg-white/85 text-cosmo-navy hover:bg-cosmo-teal hover:text-white flex items-center justify-center shadow transition cursor-pointer"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-30 h-10 w-10 rounded-full bg-white/85 text-cosmo-navy hover:bg-cosmo-teal hover:text-white flex items-center justify-center shadow transition cursor-pointer"
            >
              ›
            </button>
          </>
        )}
      </div>

      {/* Dots Indicator */}
      {total > 1 && (
        <div className="bg-cosmo-navy py-3 flex items-center justify-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === current
                  ? 'w-6 bg-cosmo-teal'
                  : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
