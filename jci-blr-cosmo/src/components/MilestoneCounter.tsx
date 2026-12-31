'use client'

import { useEffect, useRef, useState } from 'react'

export function MilestoneCounter({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)
  const [popping, setPopping] = useState(false)

  const rawValue = (value ?? '').trim()
  // Split e.g. "75+" or "1,200+" into numeric target and trailing suffix
  const match = rawValue.match(/^([\d,]+)(.*)$/)
  const numericStr = match ? match[1].replace(/,/g, '') : null
  const parsed = numericStr ? parseInt(numericStr, 10) : NaN
  const target = !Number.isNaN(parsed) ? parsed : null
  const hasCommas = Boolean(match && match[1].includes(','))
  const suffix = match ? match[2] : ''

  const formatNumber = (num: number) =>
    hasCommas ? num.toLocaleString('en-IN') : String(num)

  const [display, setDisplay] = useState<string>(
    target !== null ? `0${suffix}` : rawValue
  )

  useEffect(() => {
    const el = ref.current
    if (!el || target === null) return

    // If the user prefers reduced motion, show the final value immediately
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      setDisplay(`${formatNumber(target)}${suffix}`)
      hasAnimated.current = true
      return
    }

    let rafId = 0

    const startAnimation = () => {
      if (hasAnimated.current) return
      hasAnimated.current = true

      const duration = 1600
      const startTime = performance.now()

      const tick = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        const current = Math.round(eased * target)
        setDisplay(`${formatNumber(current)}${suffix}`)
        if (progress < 1) {
          rafId = requestAnimationFrame(tick)
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startAnimation()
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )

    observer.observe(el)

    return () => {
      observer.disconnect()
      if (rafId) cancelAnimationFrame(rafId)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, suffix, hasCommas])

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
        aria-label={rawValue}
        className={`text-4xl sm:text-5xl font-bold text-cosmo-navy dark:text-white transition-transform duration-300 ${
          popping ? 'scale-125' : 'scale-100'
        }`}
      >
        {display}
      </p>
      <p className="mt-2 text-xs tracking-widest uppercase text-cosmo-navy/90 dark:text-slate-200">
        {label}
      </p>
    </div>
  )
}
