'use client'
import { useState } from 'react'
import { Menu } from 'lucide-react'
export function MobileMenu({ bundles }: { bundles: boolean }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        className="icon-btn mobile-menu"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label="Toggle navigation"
        onClick={() => setOpen(!open)}
      >
        <Menu />
      </button>
      <nav
        id="mobile-nav"
        className="mobile-nav"
        aria-label="Mobile navigation"
        style={{
          display: open ? 'grid' : 'none',
          position: 'absolute',
          inset: '100% 0 auto',
          background: 'var(--paper)',
        }}
        onClick={() => setOpen(false)}
      >
        <a href="/#shop">The cookbooks</a>
        <a href="/#how-it-works">Look inside</a>
        {bundles && <a href="/#bundles">The whole collection</a>}
        <a href="/#faq">Good to know</a>
      </nav>
    </>
  )
}
