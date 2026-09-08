import type { MetadataRoute } from 'next'
import { getCollections } from '@/sanity/queries'

const SITE_URL = 'https://monikalibera.com'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const collections = await getCollections()

  const collectionEntries: MetadataRoute.Sitemap = collections.map((collection) => ({
    url: `${SITE_URL}/${collection.slug}`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  return [
    {
      url: SITE_URL,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/bio`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/contact`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    ...collectionEntries,
  ]
}
