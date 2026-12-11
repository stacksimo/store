import Link from 'next/link'
import { formatPrice, type Listing } from './catalog'
import { AddToBag } from './Bag'

export function BookFeature({ book }: { book: Listing }) {
  const [cover, food, ...pages] = book.gallery
  return <article className="cookbook-wrap breakfast-feature">
    <section id="shop" className="breakfast-hero">
      <div>
        <p className="cookbook-eyebrow">Illustrated digital cookbook</p>
        <h1>{book.title}</h1>
        <p>{book.description}</p>
        <div className="breakfast-actions">
          {book.checkout && <a className="cookbook-button" href={book.checkout}>Get the cookbook · {formatPrice(book.price)}</a>}
          <Link className="cookbook-text-link" href="#how-it-works">Look inside ↓</Link>
        </div>
      </div>
      <a className="breakfast-cover" href="#how-it-works" aria-label={'Look inside ' + book.title}>
        {food && <img className="breakfast-food" src={food.url} alt={food.alt} />}
        <img className="breakfast-book" src={cover?.url ?? book.image} alt={cover?.alt ?? book.title} />
      </a>
    </section>
    {pages.length > 0 && <section id="how-it-works" className="cookbook-section breakfast-inside">
      <h2>Look inside.</h2>
      <div className="breakfast-pages">{pages.map(page => <figure key={page.url}>
        <a href={page.url} target="_blank" rel="noreferrer" aria-label={'Open full-size preview: ' + page.alt}><img loading="lazy" src={page.url} alt={page.alt} /></a>
        <figcaption>{page.alt}</figcaption>
      </figure>)}</div>
    </section>}
    <section id="faq" className="cookbook-section breakfast-order">
      <div><h2>Your cookbook to keep.</h2><p>Buy once on Gumroad and download the PDF from your receipt.</p></div>
      <div className="breakfast-actions"><AddToBag slug={book.slug} />
        {book.checkout && <a className="cookbook-button" href={book.checkout}>Buy on Gumroad · {formatPrice(book.price)}</a>}
      </div>
    </section>
  </article>
}
