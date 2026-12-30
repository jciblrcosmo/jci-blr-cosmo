'use client'

import { useEffect, useRef, useState } from 'react'

export function FooterStamp({ text = 'JCI Bangalore Cosmo' }: { text?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [stamped, setStamped] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStamped(true)
          observer.disconnect()
        }
      },
      { threshold: 0.6 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="inline-flex items-center gap-2 mt-2 sm:mt-0">
      <span
        className={`inline-flex items-center gap-1.5 rounded-full bg-cosmo-navy px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-white shadow-sm border border-white/20 transition-all duration-500 ${
          stamped ? 'opacity-100 scale-100 animate-stamp-in' : 'opacity-0 scale-125'
        }`}
      >
        <span className="text-cosmo-teal">✦</span>
        <span>{text}</span>
      </span>
    </div>
  )
}
