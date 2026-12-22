'use client'

import { useState } from 'react'

export default function ShareEventButtons({
  title,
  eventId,
}: {
  title: string
  eventId: string
}) {
  const [copied, setCopied] = useState(false)

  const getShareUrl = () => {
    if (typeof window !== 'undefined') {
      return `${window.location.origin}/events/${eventId}`
    }
    return `https://jciblrcosmo.co.in/events/${eventId}`
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getShareUrl())
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  }

  const handleWhatsApp = () => {
    const text = `Check out "${title}" by JCI Bangalore Cosmo! ${getShareUrl()}`
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <div className="flex flex-wrap gap-3 pt-2">
      <button
        type="button"
        onClick={handleWhatsApp}
        className="inline-flex items-center gap-2 bg-[#25D366] text-white text-xs font-semibold px-4 py-2.5 rounded-full hover:opacity-90 transition cursor-pointer"
      >
        Share on WhatsApp
      </button>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-2 border border-slate-300 text-cosmo-navy text-xs font-semibold px-4 py-2.5 rounded-full hover:bg-slate-50 transition cursor-pointer"
      >
        {copied ? 'Link Copied!' : 'Copy Event Link'}
      </button>
    </div>
  )
}
