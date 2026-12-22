import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-jci-dark text-slate-300 mt-16 border-t-4 border-jci-blue">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <h3 className="text-white font-bold text-lg">JCI Bangalore Cosmo</h3>
          <p className="text-sm mt-2 text-slate-400">
            Developing leaders for a changing world through community impact, fellowship, and personal growth.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold text-xs uppercase tracking-widest">Navigation</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/team" className="hover:text-jci-blue transition">Our Team</Link></li>
            <li><Link href="/events" className="hover:text-jci-blue transition">Events & Registrations</Link></li>
            <li><Link href="/magazine" className="hover:text-jci-blue transition">Magazine</Link></li>
            <li><Link href="/gallery" className="hover:text-jci-blue transition">Photo Gallery</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-xs uppercase tracking-widest">Admin & Contact</h4>
          <p className="text-sm mt-3 text-slate-400">Bengaluru, Karnataka, India</p>
          <p className="text-sm mt-2">
            <Link href="/contact" className="text-jci-blue hover:underline">Contact Us &rarr;</Link>
          </p>
          <p className="text-xs mt-4 text-slate-500">
            Team Portal:{' '}
            <Link href="/studio" className="underline hover:text-slate-300">
              Manage Content (/studio)
            </Link>
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} JCI Bangalore Cosmo. All rights reserved.
      </div>
    </footer>
  )
}