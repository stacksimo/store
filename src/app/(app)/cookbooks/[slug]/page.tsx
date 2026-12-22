import { notFound } from 'next/navigation'
import { cookbookSchema, pageMeta } from '@/storefront/metadata'
import { StorefrontDetail } from '@/storefront/Detail'
import { getCatalog } from '@/storefront/getCatalog'
import { storeName } from '@/storefront/catalog'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const { cookbooks } = await getCatalog()
  const match = cookbooks.find((item) => item.slug === slug)
  if (!match) notFound()
  return pageMeta(
    '/cookbooks/' + match.slug,
    match.title + ' | ' + storeName,
    match.description.split('. ')[0].replace(/[.]$/, '') + '. Illustrated PDF cookbook.',
    match,
  )
}

export default async function CookbookPage({ params }: Props) {
  const { slug } = await params
  const { cookbooks } = await getCatalog()
  const book = cookbooks.find(item => item.slug === slug)
  if (!book) notFound()
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: cookbookSchema(book) }} />
      <StorefrontDetail slug={slug} />
    </>
  )
}
