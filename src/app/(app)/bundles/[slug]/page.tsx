import { StorefrontDetail } from '@/storefront/Detail'
import { bundles, storeName } from '@/storefront/catalog'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const bundle = bundles.find((item) => item.slug === slug)
  return { title: bundle ? bundle.title + ' | ' + storeName : storeName }
}

export default async function BundlePage({ params }: Props) {
  const { slug } = await params
  return <StorefrontDetail slug={slug} bundle />
}
