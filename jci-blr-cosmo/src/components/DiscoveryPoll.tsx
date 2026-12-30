'use client'

import { useEffect, useState } from 'react'

type OptionId = 'instagram' | 'friend' | 'event'

type Option = {
  id: OptionId
  emoji: string
  label: string
}

const OPTIONS: Option[] = [
  { id: 'instagram', emoji: '📸', label: 'Instagram' },
  { id: 'friend', emoji: '🤝', label: 'Friend' },
  { id: 'event', emoji: '🎉', label: 'Event' },
]

const STORAGE_VOTE_KEY = 'jci_cosmo_discovery_vote'
const STORAGE_COUNTS_KEY = 'jci_cosmo_discovery_counts'

const DEFAULT_COUNTS: Record<OptionId, number> = {
  instagram: 18,
  friend: 12,
  event: 9,
}

export function DiscoveryPoll() {
  const [voted, setVoted] = useState<OptionId | null>(null)
  const [counts, setCounts] = useState<Record<OptionId, number>>(DEFAULT_COUNTS)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    try {
      const savedVote = localStorage.getItem(STORAGE_VOTE_KEY) as OptionId | null
      const savedCounts = localStorage.getItem(STORAGE_COUNTS_KEY)
      if (savedCounts) {
        setCounts(JSON.parse(savedCounts))
      }
      if (savedVote && (savedVote === 'instagram' || savedVote === 'friend' || savedVote === 'event')) {
        setVoted(savedVote)
      }
    } catch {
      // ignore storage errors
    }
  }, [])

  const handleVote = (id: OptionId) => {
    if (voted) return
    const nextCounts = { ...counts, [id]: (counts[id] || 0) + 1 }
    setCounts(nextCounts)
    setVoted(id)
    try {
      localStorage.setItem(STORAGE_VOTE_KEY, id)
      localStorage.setItem(STORAGE_COUNTS_KEY, JSON.stringify(nextCounts))
    } catch {
      // ignore storage errors
    }
  }

  const total = Object.values(counts).reduce((sum, n) => sum + n, 0) || 1

  if (!mounted) return null

  return (
    <div className="rounded-xl bg-white/15 backdrop-blur-xs border border-white/20 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <p className="text-xs font-bold tracking-wider uppercase text-cosmo-navy shrink-0">
        {voted ? 'Thanks for sharing!' : 'How did you find us?'}
      </p>

      {!voted ? (
        <div className="flex flex-wrap items-center gap-2">
          {OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleVote(opt.id)}
              className="btn-haptic inline-flex items-center gap-1.5 rounded-full bg-white/20 hover:bg-cosmo-navy text-white text-xs font-semibold px-3.5 py-1.5 transition cursor-pointer"
            >
              <span aria-hidden="true">{opt.emoji}</span>
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="flex-1 max-w-md grid grid-cols-3 gap-2">
          {OPTIONS.map((opt) => {
            const pct = Math.round(((counts[opt.id] || 0) / total) * 100)
            const isPicked = voted === opt.id
            return (
              <div key={opt.id} className="space-y-1">
                <div className="flex items-center justify-between text-[11px] font-semibold text-white">
                  <span className="truncate">
                    {opt.emoji} {opt.label}
                  </span>
                  <span className={isPicked ? 'text-cosmo-navy font-bold' : 'opacity-90'}>
                    {pct}%
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/25 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isPicked ? 'bg-cosmo-navy' : 'bg-white'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
