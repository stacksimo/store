import { MobileMenu } from '@/storefront/MobileMenu'
import Link from 'next/link'
import { storeName } from '@/storefront/catalog'
import { CookbookBag } from '@/storefront/Bag'

import { getCatalog } from '@/storefront/getCatalog'

export async function Header() {
  const { cookbooks, bundles } = await getCatalog()
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="announce">
        <span>ILLUSTRATED DIGITAL COOKBOOKS</span> <span aria-hidden="true">✳</span>{' '}
        <Link href="/preview-details">PDFs to keep · No subscription</Link>
      </div>
      <header className="site-header">
        <div className="wrap nav-row">
          <Link className="brand" href="/" aria-label={storeName + ' home'}>
            {storeName}
            <sup aria-hidden="true">✳</sup>
          </Link>
          <nav className="main-nav" aria-label="Main navigation">
            <Link href="/#shop">{cookbooks.length === 1 ? 'The cookbook' : 'The cookbooks'}</Link>
            <Link href="/#how-it-works">Look inside</Link>
            {bundles.length > 0 && <Link href="/#bundles">The whole collection</Link>}
          </nav>
          <div className="nav-actions">
            {[...cookbooks, ...bundles].some(item => !item.checkout) && (
              <CookbookBag listings={[...cookbooks, ...bundles]} />
            )}
            <MobileMenu bundles={bundles.length > 0} />
          </div>
        </div>
      </header>
    </>
  )
}
