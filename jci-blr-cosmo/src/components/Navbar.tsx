'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { fireConfetti } from '@/lib/confetti'

type Settings = {
  orgSubtitle?: string
  chapterName?: string
  logoUrl?: string
  themeBadge1Url?: string
  themeBadge2Url?: string
} | null

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/team', label: 'Team' },
  { href: '/past-presidents', label: 'Past Presidents' },
  { href: '/events', label: 'Events' },
  { href: '/magazine', label: 'Magazine' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/directory', label: 'Directory' },
  { href: '/contact', label: 'Contact' },
]

const MOTTOS = [
  'Service to humanity is the best work of life!',
  'One JCI Family — Bangalore Cosmo!',
  'Developing leaders for a changing world!',
]

export default function Navbar({ settings }: { settings: Settings }) {
  const [open, setOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const clickCountRef = useRef(0)
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    clickCountRef.current += 1

    if (resetTimerRef.current) clearTimeout(resetTimerRef.current)
    resetTimerRef.current = setTimeout(() => {
      clickCountRef.current = 0
    }, 2200)

    if (clickCountRef.current >= 5) {
      e.preventDefault()
      clickCountRef.current = 0

      const rect = e.currentTarget.getBoundingClientRect()
      fireConfetti({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        count: 60,
      })

      const motto = MOTTOS[Math.floor(Math.random() * MOTTOS.length)]
      setToast(motto)

      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
      toastTimerRef.current = setTimeout(() => setToast(null), 2500)
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full shadow-sm">
      <div className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <Link
            href="/"
            onClick={handleLogoClick}
            className="flex items-center gap-3 select-none"
          >
            {settings?.logoUrl && (
              <img
                src={settings.logoUrl}
                alt={settings.chapterName || 'JCI Bangalore Cosmo'}
                className="h-12 w-auto object-contain"
              />
            )}
            <div className="leading-tight">
              <p className="text-xs sm:text-sm tracking-wide text-cosmo-teal-dark dark:text-cosmo-teal">
                {settings?.orgSubtitle || 'Junior Chamber International'}
              </p>
              <p className="font-display text-lg sm:text-2xl font-bold text-cosmo-navy dark:text-white">
                {settings?.chapterName || 'Bangalore Cosmo'}
              </p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-3">
            {settings?.themeBadge1Url && (
              <img
                src={settings.themeBadge1Url}
                alt="JCI Theme Emblem"
                className="h-12 w-auto object-contain"
              />
            )}
            {settings?.themeBadge2Url && (
              <img
                src={settings.themeBadge2Url}
                alt="Year Theme Logo"
                className="h-12 w-auto object-contain"
              />
            )}
          </div>

          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setOpen(!open)}
              className="p-2 text-cosmo-navy dark:text-white"
              aria-label="Toggle Menu"
              aria-expanded={open}
            >
              {open ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </div>

      <nav className="bg-cosmo-teal text-cosmo-ink dark:bg-cosmo-teal-dark dark:text-slate-950 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 hidden md:flex items-center justify-between gap-4">
          <ul className="flex items-center gap-5 lg:gap-7 text-sm font-bold tracking-wide">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="whitespace-nowrap hover:text-cosmo-navy hover:underline underline-offset-4 transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3 shrink-0">
            <ThemeToggle />
            <Link
              href="/events"
              className="btn-haptic bg-cosmo-navy text-white text-xs font-bold px-5 py-2 rounded-full hover:opacity-90 transition whitespace-nowrap"
            >
              Upcoming Events
            </Link>
          </div>
        </div>

        {open && (
          <div className="md:hidden px-4 py-3 space-y-2 border-t border-cosmo-navy/15">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-1.5 text-sm font-bold hover:text-cosmo-navy hover:underline underline-offset-4"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/events"
              onClick={() => setOpen(false)}
              className="btn-haptic inline-block mt-2 bg-cosmo-navy text-white text-xs font-bold px-5 py-2 rounded-full"
            >
              Upcoming Events
            </Link>
          </div>
        )}
      </nav>

      {toast && (
        <div
          key={toast}
          role="status"
          className="animate-toast-pop fixed bottom-6 left-1/2 z-[10000] whitespace-nowrap rounded-full bg-cosmo-navy px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg border border-cosmo-teal/40"
        >
          {toast}
        </div>
      )}
    </header>
  )
}
