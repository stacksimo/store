import { getCatalog } from '@/storefront/getCatalog'

export const dynamic = 'force-dynamic'

export default async function sitemap() {
  const { cookbooks } = await getCatalog()
  const base = process.env.NEXT_PUBLIC_SERVER_URL || 'https://savorlette.shop'
  return ['/', ...cookbooks.map(book => '/cookbooks/' + book.slug)].map(path => ({
    url: new URL(path, base).href,
  }))
}
