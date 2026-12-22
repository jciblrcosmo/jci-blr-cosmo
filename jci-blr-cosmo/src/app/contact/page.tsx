import { client } from '@/sanity/lib/client'
import { SITE_SETTINGS_QUERY } from '@/sanity/lib/queries'

export const revalidate = 60

export default async function ContactPage() {
  const settings = await client.fetch(SITE_SETTINGS_QUERY).catch(() => null)

  const email = settings?.contactEmail || 'info@jciblrcosmo.co.in'
  const phone = settings?.contactPhone || '+91 98765 43210'

  return (
    <main className="bg-white text-cosmo-ink min-h-[70vh] py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-8 sm:p-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-cosmo-navy">
            Connect With Us
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
            Interested in joining JCI Bangalore Cosmo, partnering on a project,
            or attending our next event? Reach out to our leadership team.
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Email Card */}
            <a
              href={`mailto:${email}`}
              className="block border border-slate-200 rounded-lg p-5 hover:border-cosmo-teal hover:bg-slate-50/50 transition"
            >
              <p className="text-sm font-semibold text-cosmo-navy">Email</p>
              <p className="mt-1 text-sm sm:text-base text-slate-700 break-all">
                {email}
              </p>
            </a>

            {/* Phone Card */}
            <a
              href={`tel:${phone.replace(/\s+/g, '')}`}
              className="block border border-slate-200 rounded-lg p-5 hover:border-cosmo-teal hover:bg-slate-50/50 transition"
            >
              <p className="text-sm font-semibold text-cosmo-navy">Phone</p>
              <p className="mt-1 text-sm sm:text-base text-slate-700">
                {phone}
              </p>
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
