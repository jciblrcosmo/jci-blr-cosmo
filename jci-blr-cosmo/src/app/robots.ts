import type { MetadataRoute } from 'next'

const BASE_URL = 'https://jci-blr-cosmo.vercel.app'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/studio'],
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  }
}
