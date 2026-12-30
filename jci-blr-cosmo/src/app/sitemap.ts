import type { MetadataRoute } from 'next'
import { client } from '@/sanity/lib/client'
import { allEventsQuery } from '@/sanity/lib/queries'

// Replace with your live production domain (no trailing slash)
const BASE_URL = 'https://jci-blr-cosmo.vercel.app/'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    '',
    '/team',
    '/events',
    '/magazine',
    '/gallery',
    '/directory',
    '/contact',
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' || route === '/events' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.8,
  }))

  const events: { _id: string; date?: string }[] = await client
    .fetch(allEventsQuery)
    .catch(() => [])

  const eventRoutes: MetadataRoute.Sitemap = events.map((event) => ({
    url: `${BASE_URL}/events/${event._id}`,
    lastModified: event.date ? new Date(event.date) : new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [...staticRoutes, ...eventRoutes]
}
