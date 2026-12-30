'use client'

import { useEffect, useRef, useState } from 'react'

export function MilestoneCounter({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  const [popping, setPopping] = useState(false)

  // Split e.g. "75+" into number=75, suffix="+"
  const match = value.match(/^(\d+)(.*)$/)
  const target = match ? parseInt(match[1], 10) : null
  const suffix = match ? match[2] : ''
  const [display, setDisplay] = useState<string>(target !== null ? `0${suffix}` : value)

  useEffect(() => {
    const el = ref.current
    if (!el || target === null) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
        } else {
          setInView(false)
          setDisplay(`0${suffix}`)
        }
      },
      { threshold: 0.35 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [target, suffix])

  useEffect(() => {
    if (!inView || target === null) return
    const duration = 2000
    const startTime = performance.now()

    let rafId = 0
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      // Smooth ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.round(eased * target)
      setDisplay(`${current}${suffix}`)
      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [inView, target, suffix])

  const handleTap = () => {
    setPopping(true)
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(20)
    }
    setTimeout(() => setPopping(false), 350)
  }

  return (
    <div
      ref={ref}
      onClick={handleTap}
      className="cursor-pointer select-none active:scale-95 transition-transform"
    >
      <p
        className={`text-4xl sm:text-5xl font-bold text-cosmo-navy transition-transform duration-300 ${
          popping ? 'scale-125' : 'scale-100'
        }`}
      >
        {display}
      </p>
      <p className="mt-2 text-xs tracking-widest uppercase text-cosmo-navy/90">{label}</p>
    </div>
  )
}
