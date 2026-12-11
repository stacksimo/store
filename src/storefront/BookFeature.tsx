import Link from 'next/link'
import { formatPrice, type Listing } from './catalog'
import { AddToBag } from './Bag'
import { RecipePreview, ProductGallery } from './BookPreview'

export function BookFeature({ book }: { book: Listing }) {
  return <article className="cookbook-wrap cookbook-section">
    <Link className="cookbook-text-link" href="/#shop">← All the cookbooks</Link>
    <section className="reference-product">
      <div className="reference-title"><h1>{book.title}</h1><p>{book.description.split('. ')[0]}.</p>
        <div><strong>{formatPrice(book.price)}</strong><span>{book.recipes.length > 0 && book.recipes.length + ' recipes · '}Digital PDF</span></div>
      </div>
      <ProductGallery book={book}/>
      <div className="reference-purchase"><AddToBag slug={book.slug}/><RecipePreview book={book}/>
        <p>Instant PDF download after payment</p>
        <details><summary>About this cookbook</summary><p>{book.description}</p></details>
      </div>
    </section>
    {book.recipes.length > 0 && <section id="inside" className="cookbook-section"><h2>All {book.recipes.length} recipes.</h2>
      <ol className="recipe-names">{book.recipes.slice(0,6).map(name=><li key={name}>{name}</li>)}</ol>
      {book.recipes.length>6 && <details><summary>See all {book.recipes.length} recipes</summary><ol start={7} className="recipe-names">{book.recipes.slice(6).map(name=><li key={name}>{name}</li>)}</ol></details>}
    </section>}
  </article>
}
