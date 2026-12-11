'use client'
import { useBag } from './Bag'
import { formatPrice, storeName, type Listing } from './catalog'
export function CookbookCheckout({ listings }: { listings: Listing[] }) {
  const slugs = useBag()
  const items = listings.filter((item) => slugs.includes(item.slug))
  return (
    <>
      <header className="site-header checkout-header">
        <div className="wrap nav-row">
          <a href="/" className="brand">
            {storeName}
            <sup>✳</sup>
          </a>
          <button
            className="text-link"
            onClick={() => window.dispatchEvent(new Event('open-cookbook-bag'))}
          >
            Back to bag
          </button>
        </div>
      </header>
      <section className="wrap payment-page">
        <div className="payment-heading">
          <h1>Checkout.</h1>
        </div>
        {items.length ? (
          <div className="payment-layout">
            <aside className="order-summary">
              <details className="checkout-summary" open>
                <summary>
                  <span>
                    {items.length} {items.length === 1 ? 'cookbook' : 'cookbooks'}
                  </span>
                  <strong>{formatPrice(items.reduce((n, item) => n + item.price, 0))} USD</strong>
                </summary>
                <div className="checkout-summary-content">
                  <div className="order-summary-title">
                    <h2>Your cookbooks</h2>
                    <button
                      className="text-link"
                      onClick={() => window.dispatchEvent(new Event('open-cookbook-bag'))}
                    >
                      Edit bag
                    </button>
                  </div>
                  {items.map((item) => (
                    <div className="bag-line" key={item.slug}>
                      <img src={item.image} alt="" />
                      <div>
                        <h3>{item.title}</h3>
                        <p>Digital PDF · {formatPrice(item.price)}</p>
                      </div>
                    </div>
                  ))}
                  <p className="checkout-fineprint">Any applicable tax is shown at payment.</p>
                </div>
              </details>
              <p className="checkout-line-note">Digital PDFs · Download after payment</p>
            </aside>
            <section className="payment-panel" aria-label="Secure payment">
              {items.map((item) =>
                item.checkout ? (
                  <a className="btn wide" key={item.slug} href={item.checkout}>
                    {items.length === 1 ? 'Continue to Gumroad' : 'Buy ' + item.title} →
                  </a>
                ) : (
                  <p key={item.slug}>Checkout is currently unavailable for {item.title}.</p>
                ),
              )}
            </section>
          </div>
        ) : (
          <div className="payment-empty">
            <p>Your bag is empty. Something delicious is waiting.</p>
            <a className="btn" href="/#shop">
              Find your cookbook →
            </a>
          </div>
        )}
      </section>
      <footer className="checkout-footer">
        <span>One purchase. No subscription.</span>
        <a href="/help">Download help</a>
        <a href="/privacy">Privacy</a>
        <a href="/preview-details">Purchase details</a>
      </footer>
    </>
  )
}
