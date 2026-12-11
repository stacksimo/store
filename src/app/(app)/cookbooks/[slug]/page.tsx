import { StorefrontDetail } from '@/storefront/Detail'
import { cookbooks, storeName } from '@/storefront/catalog'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const match = cookbooks.find((item) => item.slug === slug)
  return { title: match ? match.title + ' | ' + storeName : storeName }
}

export default async function CookbookPage({ params }: Props) {
  const { slug } = await params
  return <StorefrontDetail slug={slug} />
}
