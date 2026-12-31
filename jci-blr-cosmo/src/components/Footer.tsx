import Link from 'next/link'
import { FooterStamp } from '@/components/FooterStamp'
import { DiscoveryPoll } from '@/components/DiscoveryPoll'

type SocialLink = {
  platform?: string
  handle?: string
  url?: string
}

type Settings = {
  chapterName?: string
  footerTagline?: string
  contactEmail?: string
  contactPhone?: string
  socialLinks?: SocialLink[]
} | null

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/team', label: 'Our Team' },
  { href: '/past-presidents', label: 'Past Presidents' },
  { href: '/events', label: 'Events & Registrations' },
  { href: '/magazine', label: 'Magazine' },
  { href: '/gallery', label: 'Photo Gallery' },
  { href: '/directory', label: 'Directory' },
  { href: '/contact', label: 'Contact' },
]

export default function Footer({ settings }: { settings: Settings }) {
  const email = settings?.contactEmail || 'jciblrcosmo2027@gmail.com'
  const phone = settings?.contactPhone || ''

  return (
    <footer className="bg-cosmo-teal dark:bg-cosmo-teal-dark text-cosmo-navy dark:text-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="font-display text-cosmo-navy dark:text-slate-950 text-2xl font-bold tracking-wide">
            JCI {settings?.chapterName || 'Bangalore Cosmo'}
          </h3>
          <p className="mt-3 text-sm font-medium leading-relaxed whitespace-pre-line">
            {settings?.footerTagline || 'Inspiring Leaders.\nEmpowering Communities.'}
          </p>

          {settings?.socialLinks && settings.socialLinks.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {settings.socialLinks.map((social, i) =>
                social.url ? (
                  <a
                    key={i}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-cosmo-navy hover:text-white bg-white/40 hover:bg-cosmo-navy px-3 py-1.5 rounded-full transition capitalize"
                  >
                    <span>{social.platform || 'Link'}</span>
                    {social.handle && (
                      <span className="opacity-85 normal-case">{social.handle}</span>
                    )}
                  </a>
                ) : null
              )}
            </div>
          )}
        </div>

        <div>
          <h4 className="text-cosmo-navy dark:text-slate-950 text-sm font-bold tracking-wider uppercase">
            Navigation
          </h4>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm font-medium">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:underline underline-offset-4">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-cosmo-navy dark:text-slate-950 text-sm font-bold tracking-wider uppercase">
            Contact Us
          </h4>
          <div className="mt-4 space-y-2 text-sm font-medium">
            <p>
              Email:{' '}
              <a href={`mailto:${email}`} className="hover:underline underline-offset-4">
                {email}
              </a>
            </p>
            {phone && (
              <p>
                Phone:{' '}
                <a href={`tel:${phone}`} className="hover:underline underline-offset-4">
                  {phone}
                </a>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* One-tap "How Did You Find Us?" Poll */}
      <div className="max-w-7xl mx-auto px-6 pb-8">
        <DiscoveryPoll />
      </div>

      {/* Bottom bar with Footer Stamp and subtle Admin Studio link */}
      <div className="border-t border-cosmo-navy/15">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-medium text-cosmo-navy dark:text-slate-950">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p>
              © {new Date().getFullYear()} JCI {settings?.chapterName || 'Bangalore Cosmo'}. All rights reserved.
            </p>
            <FooterStamp text="Made for Cosmo" />
          </div>
          <Link
            href="/studio"
            className="font-bold hover:underline underline-offset-4"
          >
            Admin Studio
          </Link>
        </div>
      </div>
    </footer>
  )
}
