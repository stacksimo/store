import { CookbookCheckout } from '@/storefront/CookbookCheckout'
import { getCatalog } from '@/storefront/getCatalog'
import type { Metadata } from 'next'

import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { CheckoutPage } from '@/components/checkout/CheckoutPage'

export default async function Checkout({
  searchParams,
}: {
  searchParams: Promise<{ storefront?: string }>
}) {
  const paymentsEnabled = Boolean(
    process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY && process.env.STRIPE_SECRET_KEY,
  )

  if (!paymentsEnabled || (await searchParams).storefront === 'cookbook') {
    const { cookbooks, bundles } = await getCatalog()
    return <CookbookCheckout listings={[...cookbooks, ...bundles]} />
  }
  return (
    <div className="container min-h-[90vh] flex">
      <h1 className="sr-only">Checkout</h1>
      <CheckoutPage />
    </div>
  )
}

export const metadata: Metadata = {
  description: 'Checkout.',
  openGraph: mergeOpenGraph({
    title: 'Checkout',
    url: '/checkout',
  }),
  title: 'Checkout',
}
