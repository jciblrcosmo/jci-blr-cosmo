'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ThemeToggle } from '@/components/ThemeToggle'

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
  { href: '/events', label: 'Events' },
  { href: '/magazine', label: 'Magazine' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/directory', label: 'Directory' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar({ settings }: { settings: Settings }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full shadow-sm">
      <div className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            {settings?.logoUrl && (
              <img
                src={settings.logoUrl}
                alt={settings.chapterName || 'JCI Bangalore Cosmo'}
                className="h-12 w-auto object-contain"
              />
            )}
            <div className="leading-tight">
              <p className="text-xs sm:text-sm tracking-wide text-cosmo-teal">
                {settings?.orgSubtitle || 'Junior Chamber International'}
              </p>
              <p className="text-lg sm:text-2xl font-bold text-cosmo-navy dark:text-white">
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
            >
              {open ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </div>

      <nav className="bg-cosmo-teal text-cosmo-ink dark:bg-cosmo-teal-dark dark:text-slate-950 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 hidden md:flex items-center justify-between">
          <ul className="flex items-center gap-8 text-sm font-medium tracking-wide">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/events"
              className="bg-cosmo-navy text-white text-xs font-semibold px-5 py-2 rounded-full hover:opacity-90 transition"
            >
              Upcoming Events
            </Link>
          </div>
        </div>

        {open && (
          <div className="md:hidden px-4 py-3 space-y-2 border-t border-white/20">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-1.5 text-sm font-medium hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/events"
              onClick={() => setOpen(false)}
              className="inline-block mt-2 bg-cosmo-navy text-white text-xs font-semibold px-5 py-2 rounded-full"
            >
              Upcoming Events
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}
