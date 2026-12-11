import Link from 'next/link'
import { storeName } from '@/storefront/catalog'

import { getCatalog } from '@/storefront/getCatalog'

export async function Footer() {
  const { cookbooks, bundles, sample } = await getCatalog()
  return (
    <footer className="cookbook-footer">
      <div className="cookbook-wrap">
        <div className="cookbook-footer-grid">
          <div>
            <Link href="/" className="cookbook-wordmark">
              {storeName}
              <sup aria-hidden="true">✳</sup>
            </Link>
            <p>For the joy of “I made that.”</p>
          </div>
          <nav aria-label="Cookbooks">
            <Link href={cookbooks.length === 1 ? '/cookbooks/' + cookbooks[0].slug : '/#shop'}>{cookbooks.length === 1 ? 'The cookbook' : 'The cookbooks'}</Link>
            {bundles.length > 0 && <Link href="/#bundles">The whole collection</Link>}
            <Link href="/#how-it-works">Look inside</Link>
            {sample && <Link href="/free-cookbook">A little taste, free</Link>}
          </nav>
          <nav aria-label="Help">
            <Link href="/#faq">Download information</Link>
            <Link href="/help">Download help</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/preview-details">About the cookbooks</Link>
          </nav>
        </div>
        <p className="cookbook-footer-note">
          © {new Date().getFullYear()} {storeName}. Digital PDFs · AI-created illustrations · No
          physical books
        </p>
      </div>
    </footer>
  )
}
