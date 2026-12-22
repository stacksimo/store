import Link from 'next/link'
import { formatPrice, type Listing } from './catalog'
import { AddToBag } from './Bag'
import { RecipePreview, ProductGallery } from './BookPreview'
import { RecipeIndex } from './ProductControls'
import { BookGrid } from './CookbookCatalog'
import { Faq } from './Faq'

export function BookFeature({ book, related }: { book: Listing; related: Listing[] }) {
  const breakfast = book.slug === 'high-protein-weekday-breakfasts'
  const pasta = book.slug === 'pasta-for-two'
  return (
    <article
      className="pasta-product revised-product"
      style={{ '--book-tint': 'var(--cook-soft)' } as React.CSSProperties}
    >
      <div className="wrap">
        <Link className="back-link" href="/#shop">
          ← All the cookbooks
        </Link>
        <section className="buyer-product-hero">
          <div className="buyer-product-title">
            <h1>{book.title}</h1>
            <p className="book-one-liner">{pasta ? 'Tomato sauces, herb pestos and pasta bakes.' : book.description.split('. ')[0] + '.'}</p>
            <div className="product-top-facts">
              <strong>{formatPrice(book.price)}</strong>
              <span>
                {book.recipes.length} recipes{breakfast && ' · 98 illustrated pages'}{pasta && ' · 94 illustrated pages'}
                <br />
                Digital PDF
              </span>
            </div>
          </div>
          <ProductGallery book={book} />
          <div className="buyer-product-details">
            <div className="product-actions primary-purchase">
              <AddToBag slug={book.slug} price={book.price} checkout={book.checkout} />
              <RecipePreview book={book} />
            </div>
            <p className="purchase-delivery">{book.checkout ? "Gumroad emails your receipt and download link after payment." : "Digital download after payment."}</p>
            {(breakfast || pasta) && (
              <>
                <div className="fit-facts">
                  {(pasta ? [['ESTIMATED TIME', '30–50 min'], ['SERVINGS', 'Serves two'], ['EQUIPMENT', 'Pot + skillet']] : [
                    ['FORMAT', 'US Letter PDF'],
                    ['MEAL PLANS', 'Two five-day plans'],
                    ['PORTIONS', 'Breakfast for one'],
                  ]).map(([k, v]) => (
                    <div key={k}>
                      <span>{k}</span>
                      <strong>{v}</strong>
                    </div>
                  ))}
                </div>
                {pasta && <p className="fit-footnote">Some recipes use an oven or food processor.</p>}
                <details className="ingredient-fit">
                  <summary>
                    Ingredients &amp; equipment <span>＋</span>
                  </summary>
                  <p>
                    {pasta ? 'Each recipe lists its ingredients and equipment. Some dishes use a food processor or an oven.' : 'Each recipe lists its ingredients and equipment. Open the sample to see what you need for the breakfast burritos.'}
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
      {(breakfast || pasta) && (
        <section className="taste-section wrap pasta-taste">
          <div className="section-head">
            <h2>On the menu.</h2>
          </div>
          <div className="pasta-dish-grid">
            {(pasta ? ['penne', 'sage', 'prawn'] : ['burrito', 'quiche', 'wedge']).map((image, i) => (
              <article className="pasta-dish-card" key={image}>
                <img
                  src={(pasta ? '/cookbook-art/pasta/' : '/cookbook-art/breakfast/') + image + '.webp'}
                  alt=""
                  width="428"
                  height="428"
                />
                <div>
                  {pasta && <small className="eyebrow red">{[35, 32, 34][i]} MIN · SERVES 2</small>}
                  <h3>{book.recipes[pasta ? [0, 12, 20][i] : i]}</h3>
                </div>
              </article>
            ))}
          </div>
          {pasta && <p className="fit-footnote">Times are estimates.</p>}
        </section>
      )}
      <nav className="product-tabs" aria-label="Cookbook details">
        <div className="wrap">
          <a href="#inside">All {book.recipes.length} recipes</a>
          {(breakfast || pasta) && <a href="#watch">The illustrated steps</a>}
          <a href="#faq">Good to know</a>
        </div>
      </nav>
      <RecipeIndex recipes={book.recipes} />
      {(breakfast || pasta) && (
        <section className="section pasta-steps-section" id="watch">
          <div className="wrap">
            <div className="pasta-steps-heading">
              <div>
                <span className="eyebrow red">From the sample recipe</span>
                <h2>{book.recipes[0]}</h2>
              </div>
            </div>
            <div className="pasta-step-grid">
              {(pasta ? ['Heat the water', 'Cook the penne', 'Soften the fennel'] : ['Prepare the filling', 'Beat the eggs', 'Cook the scramble']).map((step, i) => (
                <figure key={step}>
                  <img src={(pasta ? '/cookbook-art/pasta/step' : '/cookbook-art/breakfast/step') + (i + 1) + '.webp'} alt="" />
                  <figcaption>
                    <span>0{i + 1}</span>
                    <div><strong>{step}</strong>
                      {pasta && <p>{['Bring the water to a boil and stir in the salt.', 'Reserve a little cooking water before draining.', 'Cook the sliced fennel in oil until the edges turn golden.'][i]}</p>}
                    </div>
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
      {related.length > 0 && <section className="wrap section related">
        <div className="section-head"><h2>Find your next favorite.</h2></div>
        <BookGrid books={related} />
      </section>}
    </article>
  )
}
