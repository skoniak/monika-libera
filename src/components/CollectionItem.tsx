'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'
import { urlFor } from '@/sanity/image'
import type { Collection } from '@/sanity/queries'

export default function CollectionItem({ collection }: { collection: Collection }) {
  const { lang } = useLanguage()
  const [tapped, setTapped] = useState(false)

  // Devices without hover (touch) get a tap-to-show/hide toggle instead —
  // tapping the image previews the overlay without navigating; tap the
  // title below the image to actually open the collection.
  function handleFrameClick(e: React.MouseEvent) {
    const noHover = window.matchMedia('(hover: hover)').matches === false
    if (noHover) {
      e.preventDefault()
      setTapped((prev) => !prev)
    }
  }

  const title =
    lang === 'en' && collection.title_en ? collection.title_en : collection.title_pl

  const description =
    lang === 'en' && collection.description_en
      ? collection.description_en
      : collection.description_pl

  const imageUrl = collection.coverImage
    ? urlFor(collection.coverImage).width(800).quality(75).auto('format').url()
    : null

  return (
    <Link href={`/${collection.slug}`} className="block group">
      <article className={`collection-item${tapped ? ' collection-item--active' : ''}`}>
        {/* Square image frame */}
        <div className="relative overflow-hidden aspect-square" onClick={handleFrameClick}>
          <div className="collection-item__img-wrap">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={title}
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <div className="w-full h-full" style={{ background: 'var(--border)' }} />
            )}
          </div>

          {/* Hover overlay */}
          <div className="collection-item__overlay">
            <h3
              className="collection-item__overlay-title font-serif text-sm md:text-base text-center leading-snug"
              style={{ color: 'var(--text)' }}
            >
              {title}
            </h3>

            {description && (
              <p
                className="collection-item__overlay-desc font-sans text-xs leading-relaxed text-justify"
                style={{ color: 'var(--text)' }}
              >
                {description}
              </p>
            )}
          </div>
        </div>

        {/* Title below image — always visible */}
        <p
          className="font-serif text-xs md:text-sm text-center tracking-wide pt-3 pb-1"
          style={{ color: 'var(--text)' }}
        >
          {title}
        </p>
      </article>
    </Link>
  )
}
