export const storeName = process.env.NEXT_PUBLIC_STORE_NAME?.trim() || 'Table & Thyme'

export type Listing = {
  slug: string
  title: string
  image: string
  gallery: { url: string; alt: string }[]
  price: number
  description: string
  categories: string[]
  recipes: string[]
  checkout?: string
}

export function formatPrice(cents: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100)
}
