import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { Cormorant_Garamond } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { LateNightToast } from '@/components/LateNightToast'
import { client } from '@/sanity/lib/client'
import { SITE_SETTINGS_QUERY } from '@/sanity/lib/queries'

const theSeasons = localFont({
  src: [
    { path: '../../The Seasons Light.woff2', weight: '300', style: 'normal' },
    { path: '../../The Seasons Light Italic.woff2', weight: '300', style: 'italic' },
    { path: '../../The Seasons Regular.woff2', weight: '400', style: 'normal' },
    { path: '../../The Seasons Italic.woff2', weight: '400', style: 'italic' },
    { path: '../../The Seasons Bold.woff2', weight: '700', style: 'normal' },
    { path: '../../The Seasons Bold Italic.woff2', weight: '700', style: 'italic' },
  ],
  variable: '--font-seasons',
  display: 'swap',
})

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-garamond',
  display: 'swap',
})

const SITE_URL = 'https://jci-blr-cosmo.vercel.app'

export const revalidate = 60

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'JCI Bangalore Cosmo',
    template: '%s | JCI Bangalore Cosmo',
  },
  description:
    'Junior Chamber International Bangalore Cosmo — Inspiring Leaders. Empowering Communities.',
  alternates: {
    canonical: '/',
  },
  verification: {
    google: 'O0q3PnHA93525rhzN7WEs5W_H7EVW4FrTNwsyWChdhk',
  },
  openGraph: {
    title: 'JCI Bangalore Cosmo',
    description:
      'Explore upcoming events, leadership initiatives, magazines, and photo highlights from JCI Bangalore Cosmo.',
    url: SITE_URL,
    siteName: 'JCI Bangalore Cosmo',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JCI Bangalore Cosmo',
    description:
      'Junior Chamber International Bangalore Cosmo — Inspiring Leaders. Empowering Communities.',
  },
}

const themeInitScript = `
  (function() {
    try {
      var saved = localStorage.getItem('cosmo-theme');
      var prefersDark = saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
      if (prefersDark) document.documentElement.classList.add('dark');
    } catch (e) {}
  })();
`

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const settings = await client.fetch(SITE_SETTINGS_QUERY).catch(() => null)

  return (
    <html
      lang="en-GB"
      className={`${theSeasons.variable} ${cormorantGaramond.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans bg-white dark:bg-slate-950 text-cosmo-ink dark:text-slate-100 antialiased transition-colors duration-200">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10001] focus:rounded-lg focus:bg-cosmo-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <Navbar settings={settings} />
        <div id="main-content">{children}</div>
        <Footer settings={settings} />
        <LateNightToast />
      </body>
    </html>
  )
}
