import Link from 'next/link'
import { storeName } from '@/storefront/catalog'

import { getCatalog } from '@/storefront/getCatalog'

export async function Footer() {
  const { cookbooks, bundles, sample } = await getCatalog()
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/" className="brand">
              {storeName}
              <sup aria-hidden="true">✳</sup>
            </Link>
            <p>For the joy of “I made that.”</p>
          </div>
          <div className="footer-links">
            <div>
              <strong>Come hungry</strong>
              <Link href={cookbooks.length === 1 ? '/cookbooks/' + cookbooks[0].slug : '/#shop'}>
                {cookbooks.length === 1 ? 'The cookbook' : 'The cookbooks'}
              </Link>
              {bundles.length > 0 && <Link href="/#bundles">The whole collection</Link>}
              <Link href="/#how-it-works">Look inside</Link>
              {sample && <Link href="/free-cookbook">A little taste, free</Link>}
            </div>
            <div>
              <strong>Good to know</strong>
              <Link href="/#faq">Download information</Link>
              <Link href="/help">Order and refund help</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/preview-details">About the cookbooks</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {storeName}.
          </span>
          <span>Digital PDFs · Illustrated recipes · No physical books</span>
        </div>
      </div>
    </footer>
  )
}
