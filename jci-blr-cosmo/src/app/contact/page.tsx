import Link from 'next/link'

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-bold uppercase tracking-widest text-jci-blue">
          Get in Touch
        </p>
        <h1 className="text-3xl font-extrabold text-jci-dark mt-1">
          Contact JCI Bangalore Cosmo
        </h1>
      </div>

      <div className="mt-10 bg-white border border-slate-200 rounded-lg p-8 shadow-sm space-y-6">
        <div>
          <h2 className="text-lg font-bold text-jci-dark">Connect With Us</h2>
          <p className="text-sm text-slate-600 mt-1">
            Interested in joining JCI Bangalore Cosmo, partnering on a project, or attending our next event? Reach out to our leadership team.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 pt-2 text-sm">
          <div className="p-4 rounded-md bg-slate-50 border border-slate-200">
            <p className="font-bold text-jci-navy">Location</p>
            <p className="text-slate-600 mt-1">Bengaluru, Karnataka, India</p>
          </div>
          <div className="p-4 rounded-md bg-slate-50 border border-slate-200">
            <p className="font-bold text-jci-navy">Website</p>
            <p className="text-slate-600 mt-1">jciblrcosmo.co.in</p>
          </div>
        </div>

        <div className="pt-2">
          <Link
            href="/events"
            className="inline-block bg-jci-blue text-white text-sm font-semibold px-5 py-2.5 rounded-md hover:bg-jci-navy transition"
          >
            View Upcoming Events
          </Link>
        </div>
      </div>
    </div>
  )
}