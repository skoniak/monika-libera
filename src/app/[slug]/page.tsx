import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import GalleryView from '@/components/GalleryView'
import { getCollection, getCollections } from '@/sanity/queries'
import { urlFor } from '@/sanity/image'

const SITE_URL = 'https://monikalibera.com'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const collections = await getCollections()
  return collections.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const collection = await getCollection(slug)
  if (!collection) return {}

  const title = `${collection.title_pl} — Monika Libera`
  const description = collection.description_pl ?? undefined

  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/${slug}` },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${slug}`,
      siteName: 'Monika Libera',
      locale: 'pl_PL',
      type: 'website',
      images: collection.coverImage
        ? [{ url: urlFor(collection.coverImage).width(1200).height(630).url() }]
        : undefined,
    },
  }
}

export default async function CollectionPage({ params }: Props) {
  const { slug } = await params
  const collection = await getCollection(slug)

  if (!collection) notFound()

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 py-10 md:py-16">
        <div className="content-container">
          <GalleryView collection={collection} />
        </div>
      </main>
      <Footer />
    </div>
  )
}
