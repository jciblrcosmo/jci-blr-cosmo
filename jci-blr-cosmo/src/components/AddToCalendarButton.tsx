'use client'

import { useState } from 'react'

type AddToCalendarProps = {
  title: string
  date: string
  endDate?: string | null
  isAllDay?: boolean | null
  location?: string | null
  description?: string | null
}

function toUTCStamp(d: Date): string {
  return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z')
}

function toISTDateStamp(d: Date): string {
  // YYYYMMDD in Asia/Kolkata
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
    .format(d)
    .replace(/-/g, '')
}

function addDays(d: Date, days: number): Date {
  const next = new Date(d.getTime())
  next.setUTCDate(next.getUTCDate() + days)
  return next
}

function escapeICS(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;')
}

export function AddToCalendarButton({
  title,
  date,
  endDate,
  isAllDay,
  location,
  description,
}: AddToCalendarProps) {
  const [downloaded, setDownloaded] = useState(false)

  const start = new Date(date)
  if (Number.isNaN(start.getTime())) return null

  const parsedEnd = endDate ? new Date(endDate) : null
  const validEnd = parsedEnd && !Number.isNaN(parsedEnd.getTime()) ? parsedEnd : null

  let googleDates = ''
  let icsStartLine = ''
  let icsEndLine = ''

  if (isAllDay) {
    const startStamp = toISTDateStamp(start)
    // iCal/Google Calendar all-day end date is exclusive (+1 day)
    const endBase = validEnd ?? start
    const endStamp = toISTDateStamp(addDays(endBase, 1))
    googleDates = `${startStamp}/${endStamp}`
    icsStartLine = `DTSTART;VALUE=DATE:${startStamp}`
    icsEndLine = `DTEND;VALUE=DATE:${endStamp}`
  } else {
    const effectiveEnd =
      validEnd && validEnd > start
        ? validEnd
        : new Date(start.getTime() + 2 * 60 * 60 * 1000) // Default 2-hour duration
    const startUTC = toUTCStamp(start)
    const endUTC = toUTCStamp(effectiveEnd)
    googleDates = `${startUTC}/${endUTC}`
    icsStartLine = `DTSTART:${startUTC}`
    icsEndLine = `DTEND:${endUTC}`
  }

  const googleParams = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: googleDates,
  })
  if (description) googleParams.set('details', description)
  if (location) googleParams.set('location', location)

  const googleCalendarUrl = `https://calendar.google.com/calendar/render?${googleParams.toString()}`

  const handleDownloadICS = () => {
    const uid = `${Date.now()}-${Math.random().toString(36).slice(2)}@jciblr-cosmo`
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//JCI Bangalore Cosmo//Events//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:${uid}`,
      `DTSTAMP:${toUTCStamp(new Date())}`,
      icsStartLine,
      icsEndLine,
      `SUMMARY:${escapeICS(title)}`,
      ...(location ? [`LOCATION:${escapeICS(location)}`] : []),
      ...(description ? [`DESCRIPTION:${escapeICS(description)}`] : []),
      'END:VEVENT',
      'END:VCALENDAR',
    ]

    const blob = new Blob([lines.join('\r\n')], {
      type: 'text/calendar;charset=utf-8',
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    const safeName = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
    link.href = url
    link.download = `${safeName || 'jci-cosmo-event'}.ics`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)

    setDownloaded(true)
    setTimeout(() => setDownloaded(false), 2500)
  }

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <a
        href={googleCalendarUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-haptic inline-flex items-center gap-1.5 rounded-full border border-cosmo-navy/25 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-cosmo-teal hover:bg-cosmo-teal/10 text-cosmo-navy dark:text-slate-100 px-4 py-2 text-xs font-semibold transition"
      >
        <span aria-hidden="true">📅</span>
        Google Calendar
      </a>

      <button
        type="button"
        onClick={handleDownloadICS}
        className="btn-haptic inline-flex items-center gap-1.5 rounded-full border border-cosmo-navy/25 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-cosmo-teal hover:bg-cosmo-teal/10 text-cosmo-navy dark:text-slate-100 px-4 py-2 text-xs font-semibold transition cursor-pointer"
      >
        <span aria-hidden="true">{downloaded ? '✓' : '⬇'}</span>
        {downloaded ? 'Saved (.ics)' : 'Download .ics'}
      </button>
    </div>
  )
}
