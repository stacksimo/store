import { getCatalog } from '@/storefront/getCatalog'
import { notFound } from 'next/navigation'
import Image from 'next/image'

export const metadata = { title: 'A little taste, free' }

export default async function FreeCookbookPage() {
  const {sample} = await getCatalog()
  if (!sample) notFound()
  const checkoutUrl = sample.checkout
  return (
    <article className="cookbook-wrap cookbook-section cookbook-feature cookbook-free">
      <Image src={sample.image} alt="" width={450} height={570} />
      <div>
        <h1>{sample.title}</h1>
        <p>{sample.description}</p>
        {checkoutUrl ? (
          <a className="cookbook-button" href={checkoutUrl}>
            Get the free cookbook
          </a>
        ) : (
          <p>The free cookbook is coming soon.</p>
        )}
      </div>
    </article>
  )
}
