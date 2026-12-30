'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

type SurpriseButtonProps = {
  hrefs: string[]
  label?: string
  className?: string
}

export function SurpriseButton({
  hrefs,
  label = 'Surprise Me',
  className = '',
}: SurpriseButtonProps) {
  const router = useRouter()
  const [rolling, setRolling] = useState(false)

  if (!hrefs || hrefs.length === 0) return null

  const handleClick = () => {
    setRolling(true)
    const target = hrefs[Math.floor(Math.random() * hrefs.length)]
    setTimeout(() => {
      router.push(target)
      setRolling(false)
    }, 280)
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`btn-haptic inline-flex items-center gap-2 rounded-full border border-cosmo-teal/40 bg-cosmo-teal/10 hover:bg-cosmo-teal hover:text-white text-cosmo-navy dark:text-white px-4 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${className}`}
      title="Jump to a random item"
    >
      <span
        aria-hidden="true"
        className={`inline-block transition-transform duration-300 ${
          rolling ? 'rotate-180 scale-125' : ''
        }`}
      >
        🎲
      </span>
      <span>{label}</span>
    </button>
  )
}
