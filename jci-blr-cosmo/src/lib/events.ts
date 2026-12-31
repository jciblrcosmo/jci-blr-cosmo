export type EventRecord = {
  _id: string
  title: string
  date: string
  endDate?: string | null
  isAllDay?: boolean | null
  isFeatured?: boolean | null
  location?: string | null
  googleMapsUrl?: string | null
  poster?: unknown
  description?: string | null
  registrationUrl?: string | null
}

export type EventStatus = 'upcoming' | 'ongoing' | 'past'

const IST_TIMEZONE = 'Asia/Kolkata'

function getISTDateKey(date: Date): string {
  // Returns YYYY-MM-DD in Asia/Kolkata
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: IST_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date)
}

export function classifyEvent(event: EventRecord, now: Date = new Date()): EventStatus {
  const start = new Date(event.date)
  if (Number.isNaN(start.getTime())) return 'past'

  const end = event.endDate ? new Date(event.endDate) : null
  const validEnd = end && !Number.isNaN(end.getTime()) ? end : null

  const todayKey = getISTDateKey(now)
  const startKey = getISTDateKey(start)
  const endKey = validEnd ? getISTDateKey(validEnd) : startKey

  // All-day events or events without a specified time stay active for the whole IST calendar day(s)
  if (event.isAllDay) {
    if (todayKey < startKey) return 'upcoming'
    if (todayKey > endKey) return 'past'
    return 'ongoing'
  }

  // Multi-day or ranged event with an endDate
  if (validEnd) {
    if (now < start) return 'upcoming'
    if (now > validEnd) return 'past'
    return 'ongoing'
  }

  // Single-datetime event: treat as ongoing on the same IST date once start time passes
  if (now < start) return 'upcoming'
  if (todayKey === startKey) return 'ongoing'
  return 'past'
}

export function partitionEvents<T extends EventRecord>(
  events: T[],
  now: Date = new Date()
): { upcomingAndOngoing: T[]; upcoming: T[]; ongoing: T[]; past: T[] } {
  const upcoming: T[] = []
  const ongoing: T[] = []
  const past: T[] = []

  for (const event of events) {
    const status = classifyEvent(event, now)
    if (status === 'upcoming') upcoming.push(event)
    else if (status === 'ongoing') ongoing.push(event)
    else past.push(event)
  }

  // Soonest first for upcoming & ongoing
  const byAsc = (a: T, b: T) => new Date(a.date).getTime() - new Date(b.date).getTime()
  // Most recent first for past
  const byDesc = (a: T, b: T) => new Date(b.date).getTime() - new Date(a.date).getTime()

  upcoming.sort(byAsc)
  ongoing.sort(byAsc)
  past.sort(byDesc)

  return {
    upcomingAndOngoing: [...ongoing, ...upcoming],
    upcoming,
    ongoing,
    past,
  }
}

export function formatEventDateIST(dateStr: string): string {
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return ''
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: IST_TIMEZONE,
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(d)
}

export function formatEventTimeIST(event: EventRecord): string | null {
  if (event.isAllDay) return null
  const start = new Date(event.date)
  if (Number.isNaN(start.getTime())) return null

  return new Intl.DateTimeFormat('en-IN', {
    timeZone: IST_TIMEZONE,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(start)
}
