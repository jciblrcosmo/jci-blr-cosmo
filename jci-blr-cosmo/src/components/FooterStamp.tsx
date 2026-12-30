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
    <div ref={ref} className="inline-flex items-center gap-2 mt-3">
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border border-cosmo-teal/40 bg-cosmo-teal/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-cosmo-teal transition-all duration-500 ${
          stamped ? 'opacity-100 scale-100 animate-stamp-in' : 'opacity-0 scale-125'
        }`}
      >
        <span>✦</span>
        <span>{text}</span>
      </span>
    </div>
  )
}
