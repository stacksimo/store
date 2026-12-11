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
  const image = product.gallery?.[0]?.image
  let checkout: string | undefined
  if (product.gumroadURL) {
    const url = new URL(product.gumroadURL)
    url.searchParams.set('wanted', 'true')
    checkout = url.href
  }
  return {
    slug: product.slug!,
    title: product.title,
    price: product.priceInUSD ?? 0,
    image: (typeof image === 'object' && image?.url) || '/cookbook-mark.svg',
    gallery: (product.gallery ?? []).flatMap(({image}) => typeof image === 'object' && image?.url ? [{url: image.url, alt: image.alt}] : []),
    description: plainText(product.description?.root),
    recipes: (product.includedRecipes ?? '').split('\n').map(s => s.trim()).filter(Boolean),
    categories: (product.categories ?? []).flatMap(c => typeof c === 'object' ? [c.title] : []),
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
