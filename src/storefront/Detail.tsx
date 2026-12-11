import { ArrowLeft } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { formatPrice } from './catalog'
import { getCatalog } from './getCatalog'


import { AddToBag } from './Bag'
import { BookFeature } from './BookFeature'

export async function StorefrontDetail({ slug, bundle = false }: { slug: string; bundle?: boolean }) {
  const { bundles, cookbooks } = await getCatalog()
  const book = bundle ? undefined : cookbooks.find((item) => item.slug === slug)
  const collection = bundle ? bundles.find((item) => item.slug === slug) : undefined
  const listing = book ?? collection
  if (!listing) notFound()
  if (book && book.gallery.length > 1) return <BookFeature book={book} related={cookbooks.filter(item => item.slug !== slug).slice(0, 3)} />

  const checkoutUrl = listing.checkout

  return (
    <div className="cookbook-wrap cookbook-section">
      <Link className="cookbook-text-link" href={bundle ? '/#bundles' : '/#shop'}>
        <ArrowLeft size={17} aria-hidden="true" /> {bundle ? 'All bundles' : 'All cookbooks'}
      </Link>
      <section className="cookbook-feature cookbook-detail">
        {book ? (
          <div className="cookbook-cover">
            <Image src={book.image} alt={book.title + ' cover'} width={550} height={690} />
          </div>
        ) : (
          <div className="cookbook-bundle-art">
            {collection?.books.slice(0, 3).map((item) => (
              <Image key={item.slug} src={item.image} alt={item.title} width={160} height={220} />
            ))}
          </div>
        )}
        <div>
          <p className="cookbook-eyebrow">
            {bundle ? 'Cookbook bundle' : 'Illustrated digital cookbook'}
          </p>
          <h1>{listing.title}</h1>
          <p>{listing.description}</p>
          <p className="cookbook-detail-price">{formatPrice(listing.price)}</p>
          <AddToBag slug={slug} />
          {checkoutUrl ? (
            <a className="cookbook-button" href={checkoutUrl}>
              Buy on Gumroad
            </a>
          ) : (
            <p role="status">Currently unavailable for purchase.</p>
          )}
        </div>
      </section>
      {Boolean(book?.recipes.length) && book && (
        <section className="cookbook-section">
          <h2>On the menu.</h2>
          <ul className="cookbook-recipe-list">
            {book.recipes.map((recipe) => (
              <li key={recipe}>{recipe}</li>
            ))}
          </ul>
          {book.slug === 'pasta-please' && <Image
            className="cookbook-recipe-sample"
            src="/cookbook-art/ingredients.webp"
            alt="Illustrated ingredients for creamy tomato rigatoni"
            width={460}
            height={620}
          />}
        </section>
      )}
      {collection && (
        <section className="cookbook-section">
          <h2>Inside the bundle.</h2>
          <ul className="cookbook-grid">
            {collection.books.map((item) => (
              <li key={item.slug}>
                <Link href={'/cookbooks/' + item.slug}>
                  <div className="cookbook-cover">
                    <Image src={item.image} alt="" width={340} height={450} />
                  </div>
                  <h3>{item.title}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
