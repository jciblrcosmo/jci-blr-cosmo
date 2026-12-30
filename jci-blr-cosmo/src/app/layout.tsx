import type { Metadata } from 'next'
import localFont from 'next/font/local'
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

export const revalidate = 60

export const metadata: Metadata = {
  title: 'JCI Bangalore Cosmo',
  description:
    'Junior Chamber International Bangalore Cosmo — Inspiring Leaders, Empowering Communities.',
  verification: {
    google: 'O0q3PnHA93525rhzN7WEs5W_H7EVW4FrTNwsyWChdhk',
  },
  openGraph: {
    title: 'JCI Bangalore Cosmo',
    description:
      'Explore upcoming events, leadership initiatives, magazines, and photo highlights from JCI Bangalore Cosmo.',
    url: 'https://jciblrcosmo.co.in',
    siteName: 'JCI Bangalore Cosmo',
    locale: 'en_IN',
    type: 'website',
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
  const settings = await client.fetch(SITE_SETTINGS_QUERY)

  return (
    <html lang="en" className={theSeasons.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-serif bg-white dark:bg-slate-950 text-cosmo-ink dark:text-slate-100 antialiased transition-colors duration-200">
        <Navbar settings={settings} />
        {children}
        <Footer settings={settings} />
        <LateNightToast />
      </body>
    </html>
  )
}
