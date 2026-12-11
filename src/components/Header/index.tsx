import Link from 'next/link'
import { storeName } from '@/storefront/catalog'
import { CookbookBag } from '@/storefront/Bag'

import { getCatalog } from '@/storefront/getCatalog'

export async function Header() {
  const { cookbooks, bundles } = await getCatalog()
  return (
    <>
      <a className="cookbook-skip" href="#main">
        Skip to content
      </a>
      <div className="cookbook-announcement">
        Illustrated digital cookbooks <span aria-hidden="true">✳</span>{' '}
        <Link href="/preview-details">PDFs to keep · No subscription</Link>
      </div>
      <header className="cookbook-header">
        <div className="cookbook-wrap cookbook-nav-row">
          <Link className="cookbook-wordmark" href="/" aria-label={storeName + ' home'}>
            {storeName}
            <sup aria-hidden="true">✳</sup>
          </Link>
          <nav aria-label="Main navigation">
            <Link href={cookbooks.length === 1 ? '/cookbooks/' + cookbooks[0].slug : '/#shop'}>{cookbooks.length === 1 ? 'The cookbook' : 'The cookbooks'}</Link>
            <Link href="/#how-it-works">Look inside</Link>
            {bundles.length > 0 && <Link href="/#bundles">The whole collection</Link>}
          </nav>
          <CookbookBag listings={[...cookbooks, ...bundles]} />
        </div>
      </header>
    </>
  )
}
