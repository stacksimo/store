import 'server-only'
import { cache } from 'react'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Product } from '@/payload-types'
import type { Listing } from './catalog'

function plainText(node: unknown): string {
  if (!node || typeof node !== 'object') return ''
  if ('text' in node && typeof node.text === 'string') return node.text
  if ('children' in node && Array.isArray(node.children)) return node.children.map(plainText).join(' ')
  return ''
}

type CatalogProduct = Pick<Product, 'title' | 'slug' | 'gallery' | 'description' | 'categories' | 'priceInUSD' | 'includedRecipes' | 'gumroadURL'>

function listing(product: CatalogProduct): Listing {
  const gallery = (product.gallery ?? []).flatMap(({ image: media }) => {
    if (typeof media !== 'object' || !media?.url) return []
    const url = product.slug === 'pasta-for-two' && media.filename === 'Pasta-for-Two-Poster.jpg'
      ? '/cookbook-art/pasta/pasta-for-two-cover.webp' : media.url
    return [{ url, alt: media.alt }]
  })
  let checkout: string | undefined
  if (product.gumroadURL) {
    const url = new URL(product.gumroadURL)
    url.searchParams.set('wanted', 'true')
    checkout = url.href
  }
  const categories = (product.categories ?? []).flatMap(c => typeof c === 'object' ? [c.title] : [])
  if (!categories.length && product.slug === 'pasta-for-two') categories.push('Pasta')
  if (!categories.length && product.slug === 'high-protein-weekday-breakfasts') categories.push('High protein')
  return {
    slug: product.slug!,
    title: product.title,
    price: product.priceInUSD ?? 0,
    image: gallery[0]?.url || '/cookbook-mark.svg',
    gallery,
    description: plainText(product.description?.root),
    recipes: (product.includedRecipes ?? '').split('\n').map(s => s.trim()).filter(Boolean),
    categories,
    checkout,
  }
}

export const getCatalog = cache(async () => {
  const payload = await getPayload({config})
  const { docs } = await payload.find({
    collection: 'products', overrideAccess: false, draft: false, depth: 1,
    where: { _status: { equals: 'published' } }, sort: 'id', pagination: false,
    select: { title: true, slug: true, gallery: true, description: true, categories: true,
      priceInUSD: true, relatedProducts: true, storefrontKind: true, gumroadURL: true, includedRecipes: true },
  })
  const published = docs.filter(doc => Boolean(doc.slug))
  const books = published.filter(doc => !doc.storefrontKind || doc.storefrontKind === 'cookbook')
  const byId = new Map(books.map(doc => [doc.id, listing(doc)]))
  const bundles = published.filter(doc => doc.storefrontKind === 'bundle').map(doc => ({
    ...listing(doc),
    books: (doc.relatedProducts ?? []).flatMap(book => {
      const item = byId.get(typeof book === 'number' ? book : book.id)
      return item ? [item] : []
    }),
  }))
  const sample = published.find(doc => doc.storefrontKind === 'sample')
  return { cookbooks: [...byId.values()], bundles, sample: sample && listing(sample) }
})
