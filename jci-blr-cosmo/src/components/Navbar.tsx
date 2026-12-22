'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'

type ActiveTerm = {
  yearLabel?: string
  teamName?: string
  jciIndiaLogoUrl?: string | null
  logoUrl?: string | null
} | null

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/team', label: 'Team' },
  { href: '/events', label: 'Events' },
  { href: '/magazine', label: 'Magazine' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar({ term }: { term: ActiveTerm }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Dynamic Yearly Brand */}
        <Link href="/" className="flex items-center gap-3">
          {term?.jciIndiaLogoUrl ? (
            <Image
              src={term.jciIndiaLogoUrl}
              alt="JCI India"
              width={44}
              height={44}
              className="h-10 w-auto object-contain"
            />
          ) : (
            <div className="h-9 w-9 rounded bg-jci-navy text-white font-bold flex items-center justify-center text-sm">
              JCI
            </div>
          )}

          {term?.logoUrl && (
            <>
              <span className="h-7 w-px bg-slate-200 hidden sm:block" />
              <Image
                src={term.logoUrl}
                alt={term.teamName || 'Team Logo'}
                width={40}
                height={40}
                className="h-9 w-auto object-contain hidden sm:block"
              />
            </>
          )}

          <div className="leading-tight">
            <p className="font-bold text-sm sm:text-base text-jci-dark tracking-tight">
              JCI Bangalore Cosmo
            </p>
            {term?.teamName && (
              <p className="text-[11px] font-medium text-jci-blue uppercase tracking-wider">
                {term.teamName} {term.yearLabel ? `• ${term.yearLabel}` : ''}
              </p>
            )}
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-700 hover:text-jci-blue transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/events"
            className="text-sm font-semibold bg-jci-blue text-white px-4 py-2 rounded-md hover:bg-jci-navy transition-colors"
          >
            Ongoing Events
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-md text-slate-700 hover:bg-slate-100"
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <nav className="md:hidden bg-white border-t border-slate-200 px-4 py-3 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm font-medium text-slate-700 hover:text-jci-blue"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}