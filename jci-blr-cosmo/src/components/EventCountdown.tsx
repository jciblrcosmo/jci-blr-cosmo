'use client'

import { useEffect, useState } from 'react'

type TimeLeft = {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function getTimeLeft(targetDate: string): TimeLeft | null {
  const diff = new Date(targetDate).getTime() - Date.now()
  if (diff <= 0 || Number.isNaN(diff)) return null

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export function EventCountdown({ date }: { date: string }) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setTimeLeft(getTimeLeft(date))

    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(date))
    }, 60_000)

    return () => clearInterval(interval)
  }, [date])

  if (!mounted || !timeLeft) return null

  const pad = (n: number) => String(n).padStart(2, '0')

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-cosmo-navy/90 dark:bg-cosmo-teal text-white px-2.5 py-1 text-[11px] font-bold tracking-wide shadow-sm">
      <span className="h-1.5 w-1.5 rounded-full bg-cosmo-teal dark:bg-cosmo-navy animate-pulse" />
      <span>
        {timeLeft.days}d : {pad(timeLeft.hours)}h : {pad(timeLeft.minutes)}m
      </span>
    </span>
  )
}
