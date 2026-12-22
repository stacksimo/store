import type { Metadata } from 'next'
import { storeName, type Listing } from './catalog'

const origin = 'https://savorlette.shop'

export function pageMeta(path: string, title: string, description: string, cover?: Listing): Metadata {
  const url = new URL(path, origin).href
  const images = cover?.gallery.length
    ? [{ url: new URL(cover.image, origin).href, alt: cover.title + ' cookbook cover' }]
    : undefined
  return {
    title, description, alternates: { canonical: url },
    openGraph: { type: 'website', siteName: storeName, title, description, url, images },
    twitter: { card: images ? 'summary_large_image' : 'summary', title, description, images },
  }
}

export function cookbookSchema(book: Listing) {
  const url = new URL('/cookbooks/' + book.slug, origin).href
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: book.title,
    description: book.description,
    brand: { '@type': 'Brand', name: storeName },
    image: book.gallery.map(({ url }) => new URL(url, origin).href),
    url,
    offers: book.checkout && book.price > 0 ? {
      '@type': 'Offer',
      price: (book.price / 100).toFixed(2),
      priceCurrency: 'USD',
      url,
    } : undefined,
  }).replace(/</g, '\\u003c')
}
