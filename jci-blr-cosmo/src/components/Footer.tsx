import Link from 'next/link'

type Settings = {
  chapterName?: string
  footerTagline?: string
  contactEmail?: string
  contactPhone?: string
} | null

export default function Footer({ settings }: { settings: Settings }) {
  const email = settings?.contactEmail || 'jciblrcosmo2027@gmail.com'
  const phone = settings?.contactPhone || ''

  return (
    <footer className="bg-cosmo-teal text-white">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="text-cosmo-navy text-xl font-bold tracking-wide uppercase">
            JCI {settings?.chapterName || 'Bangalore Cosmo'}
          </h3>
          <p className="mt-4 text-sm leading-relaxed whitespace-pre-line">
            {settings?.footerTagline || 'Inspiring Leaders.\nEmpowering Communities.'}
          </p>
        </div>

        <div>
          <h4 className="text-cosmo-navy text-sm font-bold tracking-wider uppercase">
            Navigation
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/team" className="hover:underline">Our Team</Link>
            </li>
            <li>
              <Link href="/events" className="hover:underline">Events &amp; Registrations</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-cosmo-navy text-sm font-bold tracking-wider uppercase">
            Contact Us
          </h4>
          <div className="mt-4 space-y-2 text-sm">
            <p>
              Email:{' '}
              <a href={`mailto:${email}`} className="hover:underline">
                {email}
              </a>
            </p>
            {phone && (
              <p>
                Phone:{' '}
                <a href={`tel:${phone}`} className="hover:underline">
                  {phone}
                </a>
              </p>
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}
