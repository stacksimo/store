import Link from 'next/link'
import { formatPrice, type Listing } from './catalog'
import { AddToBag } from './Bag'
import { RecipePreview, ProductGallery } from './BookPreview'
import { RecipeIndex, StickyPurchase } from './ProductControls'
import { Faq } from './Faq'

export function BookFeature({ book }: { book: Listing }) {
  const breakfast = book.slug === 'high-protein-weekday-breakfasts'
  return (
    <article
      className="has-sticky pasta-product revised-product"
      style={{ '--book-tint': 'var(--cook-soft)' } as React.CSSProperties}
    >
      <div className="wrap">
        <Link className="back-link" href="/#shop">
          ← All the cookbooks
        </Link>
        <section className="buyer-product-hero">
          <div className="buyer-product-title">
            <h1>{book.title}</h1>
            <p className="book-one-liner">{book.description.split('. ')[0]}.</p>
            <div className="product-top-facts">
              <strong>{formatPrice(book.price)}</strong>
              <span>
                {book.recipes.length} recipes{breakfast && ' · 98 illustrated pages'}
                <br />
                Digital PDF
              </span>
            </div>
          </div>
          <ProductGallery book={book} />
          <div className="buyer-product-details">
            <div className="product-actions primary-purchase">
              <AddToBag slug={book.slug} price={book.price} />
              <RecipePreview book={book} />
            </div>
            <p className="purchase-delivery">Instant PDF download after payment</p>
            {breakfast && (
              <>
                <div className="fit-facts">
                  {[
                    ['FORMAT', 'US Letter PDF'],
                    ['MEAL PLANS', 'Two five-day plans'],
                    ['PORTIONS', 'Breakfast for one'],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <span>{k}</span>
                      <strong>{v}</strong>
                    </div>
                  ))}
                </div>
                <details className="ingredient-fit">
                  <summary>
                    Ingredients &amp; equipment <span>＋</span>
                  </summary>
                  <p>
                    Each recipe lists its ingredients and equipment. Open the sample to see what you
                    need for the breakfast burritos.
                  </p>
                </details>
              </>
            )}
            <details className="product-good-to-know">
              <summary>
                About this cookbook <span>＋</span>
              </summary>
              <p>{book.description}</p>
            </details>
          </div>
        </section>
      </div>
      {breakfast && (
        <section className="taste-section wrap pasta-taste">
          <div className="section-head">
            <h2>On the menu.</h2>
          </div>
          <div className="pasta-dish-grid">
            {['burrito', 'quiche', 'wedge'].map((image, i) => (
              <article className="pasta-dish-card" key={image}>
                <img
                  src={'/cookbook-art/breakfast/' + image + '.webp'}
                  alt=""
                  width="428"
                  height="428"
                />
                <div>
                  <h3>{book.recipes[i]}</h3>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
      <nav className="product-tabs" aria-label="Cookbook details">
        <div className="wrap">
          <a href="#inside">All {book.recipes.length} recipes</a>
          {breakfast && <a href="#watch">The illustrated steps</a>}
          <a href="#faq">Good to know</a>
        </div>
      </nav>
      <RecipeIndex recipes={book.recipes} />
      {breakfast && (
        <section className="section pasta-steps-section" id="watch">
          <div className="wrap">
            <div className="pasta-steps-heading">
              <div>
                <span className="eyebrow red">From the sample recipe</span>
                <h2>{book.recipes[0]}</h2>
              </div>
            </div>
            <div className="pasta-step-grid">
              {['Prepare the filling', 'Beat the eggs', 'Cook the scramble'].map((step, i) => (
                <figure key={step}>
                  <img src={'/cookbook-art/breakfast/step' + (i + 1) + '.webp'} alt="" />
                  <figcaption>
                    <span>0{i + 1}</span>
                    <strong>{step}</strong>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="pasta-steps-footer">
              <span>Ingredients &amp; full instructions in the sample.</span>
              <RecipePreview book={book} />
            </div>
          </div>
        </section>
      )}
      <Faq />
      <StickyPurchase book={book} />
    </article>
  )
}
