import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { activeTermQuery } from '@/sanity/lib/queries'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'JCI Bangalore Cosmo',
  description: 'Official website of JCI Bangalore Cosmo — Leadership, Events, Magazine, and Gallery.',
}

export const revalidate = 60 // Re-check Sanity every 60 seconds

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const term = await client.fetch(activeTermQuery).catch(() => null)
  const navTerm = term
    ? {
        yearLabel: term.yearLabel,
        teamName: term.teamName,
        jciIndiaLogoUrl: term.jciIndiaLogo
          ? urlFor(term.jciIndiaLogo).width(200).url()
          : null,
        logoUrl: term.teamLogo ? urlFor(term.teamLogo).width(160).url() : null,
      }
    : null

  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-50 text-slate-900 antialiased flex flex-col min-h-screen`}>
        <Navbar term={navTerm} />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  )
}