import { pageMeta } from '@/storefront/metadata'
import { Faq } from '@/storefront/Faq'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { PhonePreview } from '@/storefront/BookPreview'
import { Catalog } from '@/storefront/CookbookCatalog'
import { getCatalog } from '@/storefront/getCatalog'
import { formatPrice, storeName } from '@/storefront/catalog'

export async function generateMetadata() {
  const { cookbooks } = await getCatalog()
  const book = cookbooks.length === 1 ? cookbooks[0] : undefined
  return pageMeta(
    '/',
    book ? book.title + ' | ' + storeName : storeName + ' | Illustrated Digital Cookbooks',
    book?.description || 'Browse illustrated PDF cookbooks for two or four. Preview recipes, weekly menus and printable shopping lists before you buy.',
    cookbooks.find(item => item.slug === 'prep-once-dinners-ready') ?? cookbooks[0],
  )
}

export default async function HomePage() {
  const { cookbooks, bundles, sample } = await getCatalog()
  const preview = cookbooks.find(book => book.slug === 'prep-once-dinners-ready') ?? cookbooks[0]
  const otherBooks = cookbooks.filter(book => book.slug !== preview?.slug)
  const left = otherBooks.find(book => book.slug === 'weeknight-dinners-for-two') ?? otherBooks[0]
  const right = otherBooks.find(book => book.slug === 'high-protein-meals-for-two' && book !== left)
    ?? otherBooks.find(book => book !== left)
  return (
    <div className="polished-home">
      <section className="wrap polished-hero" aria-labelledby="cookbook-title">
        <div className="polished-hero-copy">
          <h1 id="cookbook-title">
            Dinner,
            <br />
            <em>illustrated.</em>
          </h1>
          <p>
            {cookbooks.length === 1
              ? cookbooks[0].description.split('. ')[0]
              : 'Browse PDF cookbooks for two or four. Preview the ingredients and follow each step in pictures.'}
          </p>
          <a className="btn" href="#shop">
            {cookbooks.length === 1 ? 'Explore the cookbook' : 'Explore the cookbooks'}{' '}
            <ArrowRight size={20} aria-hidden="true" />
          </a>
        </div>
        <a href="#shop" className="hero-books" aria-label="Explore our illustrated cookbooks">
          {preview &&
            [
              left?.image ?? preview.gallery[2]?.url,
              preview.image,
              right?.image ?? preview.gallery[1]?.url,
            ].map(
              (src, index) =>
                src && (
                  <Image
                    key={index}
                    className={['hero-book-back', 'hero-book-front', 'hero-book-side'][index]}
                    src={src}
                    alt={index === 1 ? preview.title : ''}
                    width={1122}
                    height={1402}
                    loading="eager"
                  />
                ),
            )}
        </a>
      </section>
      <Catalog books={preview ? [preview, ...cookbooks.filter(book => book.slug !== preview.slug)] : cookbooks} />
      {preview && <PhonePreview book={preview} />}
      {bundles.length > 0 && (
        <section id="bundles" className="cookbook-wrap cookbook-section">
          <h2>Good together.</h2>
          <div className="cookbook-bundles">
            {bundles.map((bundle) => {
              const price = bundle.price
              const savings =
                cookbooks
                  .filter((book) => bundle.books.some(({ slug }) => slug === book.slug))
                  .reduce((total, book) => total + book.price, 0) - price
              return (
                <article key={bundle.slug}>
                  <Link
                    className="cookbook-bundle-art"
                    href={'/bundles/' + bundle.slug}
                    aria-label={'Explore ' + bundle.title}
                  >
                    {bundle.books.slice(0, 3).map((book) => (
                      <Image src={book.image} key={book.slug} alt="" width={180} height={230} />
                    ))}
                  </Link>
                  <div className="cookbook-bundle-copy">
                    <div className="cookbook-card-caption">
                      <h3>{bundle.title}</h3>
                      <span>{formatPrice(price)}</span>
                    </div>
                    <p>{bundle.description}</p>
                    <p>
                      {bundle.books.length} books{savings > 0 && ' · Save ' + formatPrice(savings)}
                    </p>
                    <Link className="cookbook-text-link" href={'/bundles/' + bundle.slug}>
                      Explore <ArrowRight size={17} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      )}
      {sample && (
        <section id="free-cookbook" className="cookbook-wrap cookbook-section">
          <div className="cookbook-feature cookbook-free">
            <Link href="/free-cookbook" aria-label="Explore the free cookbook">
              <Image src={sample.image} alt="" width={440} height={560} />
            </Link>
            <div>
              <p className="cookbook-eyebrow">A little something from our kitchen</p>
              <h2>
                A little taste,
                <br />
                on us.
              </h2>
              <p>Meet your next “I made that.” {sample.description}</p>
              <p>Pictured ingredients. Illustrated steps. A PDF to keep.</p>
              <Link className="cookbook-text-link" href="/free-cookbook">
                Explore the free cookbook <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      )}
      <Faq bundles={bundles.length > 0} />
    </div>
  )
}
