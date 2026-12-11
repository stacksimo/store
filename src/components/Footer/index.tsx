import Link from 'next/link'
import { storeName } from '@/storefront/catalog'

export function Footer() {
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
            <Link href="/#shop">The cookbooks</Link>
            <Link href="/#bundles">The whole collection</Link>
            <Link href="/#how-it-works">Look inside</Link>
            <Link href="/free-cookbook">A little taste, free</Link>
          </nav>
          <nav aria-label="Help">
            <Link href="/#faq">Your questions</Link>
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
