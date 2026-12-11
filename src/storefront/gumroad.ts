// Public Gumroad product URLs, keyed by storefront slug.
const products = new Map<string, string>([])

export function gumroadCheckoutUrl(slug: string): string | undefined {
  const product = products.get(slug)
  if (!product) return undefined

  const checkout = new URL(product)
  checkout.searchParams.set('wanted', 'true')
  return checkout.href
}
