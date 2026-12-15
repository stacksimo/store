import { StorefrontDetail } from '@/storefront/Detail'
import { getCatalog } from '@/storefront/getCatalog'
import { storeName } from '@/storefront/catalog'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const { cookbooks } = await getCatalog()
  const match = cookbooks.find((item) => item.slug === slug)
  return {
    title: match ? match.title + ' | ' + storeName : storeName,
    description: match?.description.split('. ')[0],
    alternates: match ? { canonical: '/cookbooks/' + match.slug } : undefined,
  }
}

export default async function CookbookPage({ params }: Props) {
  const { slug } = await params
  return <StorefrontDetail slug={slug} />
}
