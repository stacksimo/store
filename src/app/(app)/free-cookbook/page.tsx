import { gumroadCheckoutUrl } from '@/storefront/gumroad'
import { storeName } from '@/storefront/catalog'
import Image from 'next/image'
import Link from 'next/link'

export const metadata = { title: 'A little taste, free' }

export default function FreeCookbookPage() {
  const checkoutUrl = gumroadCheckoutUrl('free-cookbook')
  return (
    <article className="cookbook-wrap cookbook-section cookbook-feature cookbook-free">
      <Image src="/cookbook-art/free.webp" alt="" width={450} height={570} />
      <div>
        <h1>A little taste, on us.</h1>
        <p>
          Try illustrated recipes from {storeName}. Pictured ingredients, illustrated steps, and a
          PDF to keep.
        </p>
        {checkoutUrl ? (
          <a className="cookbook-button" href={checkoutUrl}>
            Get the free cookbook
          </a>
        ) : (
          <p>The free cookbook is coming soon.</p>
        )}
        <Link className="cookbook-text-link" href="/cookbooks/pasta-please">
          Look inside Pasta, Please.
        </Link>
      </div>
    </article>
  )
}
