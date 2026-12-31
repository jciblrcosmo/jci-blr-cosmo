import { client } from '@/sanity/lib/client'
import { SITE_SETTINGS_QUERY } from '@/sanity/lib/queries'
import { CopyableContact } from '@/components/CopyableContact'

export const revalidate = 60

interface ContactPhone {
  label?: string
  number: string
}

interface SocialLink {
  platform?: string
  handle?: string
  url?: string
}

export default async function ContactPage() {
  const settings = await client.fetch(SITE_SETTINGS_QUERY).catch(() => null)

  const email = settings?.contactEmail || 'info@jciblrcosmo.co.in'
  const phones: ContactPhone[] = settings?.contactPhones?.length
    ? settings.contactPhones
    : settings?.contactPhone
      ? [{ label: 'General', number: settings.contactPhone }]
      : [
          { label: 'President', number: '+91 98765 43210' },
          { label: 'Secretary', number: '+91 98765 43211' },
        ]
  const socialLinks: SocialLink[] = settings?.socialLinks || []

  return (
    <main className="bg-white dark:bg-slate-950 text-cosmo-ink dark:text-slate-100 min-h-[70vh] py-14 sm:py-16 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm p-8 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-cosmo-teal-dark dark:text-cosmo-teal">
            Get in Touch
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-cosmo-navy dark:text-white mt-1">
            Connect With Us
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
            Interested in joining JCI Bangalore Cosmo, partnering on a project,
            or attending our next event? Reach out to our leadership team.
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {/* Click-to-copy Email Card */}
            <CopyableContact
              label="Email"
              value={email}
              copyText={email}
              variant="card"
            />

            {/* Click-to-copy Phone Numbers Card */}
            <div className="border border-slate-200 dark:border-slate-800 rounded-xl p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-cosmo-navy dark:text-white">
                  Phone
                </p>
                <span className="text-xs font-medium text-cosmo-teal-dark dark:text-cosmo-teal">
                  Tap number to copy
                </span>
              </div>
              <div className="mt-2 space-y-1">
                {phones.map((item, i) => (
                  <CopyableContact
                    key={i}
                    label={item.label}
                    value={item.number}
                    copyText={item.number.replace(/\s+/g, '')}
                    variant="row"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Follow Us / Social Links */}
          {socialLinks.length > 0 && (
            <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800">
              <h2 className="text-xs font-bold uppercase tracking-widest text-cosmo-navy dark:text-white mb-4">
                Follow Us
              </h2>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social, i) =>
                  social.url ? (
                    <a
                      key={i}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-haptic inline-flex items-center gap-2 border border-slate-200 dark:border-slate-700 rounded-full px-5 py-2.5 text-sm font-medium text-cosmo-navy dark:text-slate-100 hover:bg-cosmo-teal hover:text-cosmo-navy hover:border-cosmo-teal transition"
                    >
                      <span className="capitalize">{social.platform || 'Social'}</span>
                      {social.handle && (
                        <span className="text-xs opacity-75">{social.handle}</span>
                      )}
                    </a>
                  ) : null
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
