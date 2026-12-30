'use client'

import Link from 'next/link'
import { fireConfetti } from '@/lib/confetti'

type ConfettiLinkProps = {
  href: string
  children: React.ReactNode
  className?: string
  external?: boolean
  confettiCount?: number
}

export function ConfettiLink({
  href,
  children,
  className = '',
  external = false,
  confettiCount = 45,
}: ConfettiLinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    fireConfetti({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      count: confettiCount,
    })
  }

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={`btn-haptic ${className}`}
      >
        {children}
      </a>
    )
  }

  return (
    <Link href={href} onClick={handleClick} className={`btn-haptic ${className}`}>
      {children}
    </Link>
  )
}
