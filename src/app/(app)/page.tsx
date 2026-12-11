import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { BookFeature } from '@/storefront/BookFeature'
import { Catalog } from '@/storefront/CookbookCatalog'
import { getCatalog } from '@/storefront/getCatalog'
import { formatPrice, storeName } from '@/storefront/catalog'

export async function generateMetadata() {
  const { cookbooks } = await getCatalog()
  const book = cookbooks.length === 1 ? cookbooks[0] : undefined
  return { title: book ? book.title + ' | ' + storeName : storeName, description: book?.description }
}

const faq = [
  ['Is this a physical book or a download?', 'Each cookbook is a digital PDF.'],
  [
    'How do I get my cookbook after buying?',
    'Use your order confirmation to find the download instructions.',
  ],
  [
    'Can I use it on my phone or print it?',
    'Yes. Save the PDF on your phone, tablet, or computer, or print the pages you need.',
  ],
  ['Can I see the recipes before I buy?', 'Open a cookbook page to see what is inside.'],
  [
    'Are the cookbooks suitable for beginners?',
    'Illustrated ingredients and steps make the recipes easy to follow.',
  ],
  [
    'What do I get in a bundle?',
    'Each bundle includes the individual cookbooks shown on its detail page.',
  ],
  [
    'What about dietary needs and nutrition?',
    'Check the recipe ingredients against your needs before cooking.',
  ],
  [
    'What if I need help with my order?',
    'Check your receipt for support information or look up your order.',
  ],
]

export default async function HomePage() {
  const { cookbooks, bundles, sample } = await getCatalog()
  if (cookbooks.length === 1 && !bundles.length && !sample) return <BookFeature book={cookbooks[0]} />
  const preview = cookbooks.find(book => book.slug === 'pasta-please') ?? cookbooks[0]
  return (
    <>
      <section className="cookbook-wrap cookbook-hero" aria-labelledby="cookbook-title">
        <div className="cookbook-hero-copy">
          <h1 id="cookbook-title">
            From saved.
            <br />
            To <em>served.</em>
          </h1>
          <p>
            Illustrated cookbooks for whatever
            <br className="cookbook-desktop-break" /> sounds good.
          </p>
          <a className="cookbook-button" href="#shop">
            Explore the cookbooks <ArrowRight size={20} aria-hidden="true" />
          </a>
        </div>
        <a
          href="#shop"
          className="cookbook-hero-art"
          aria-label="Explore our illustrated cookbooks"
        >
          <div aria-hidden="true" className="cookbook-hero-shape" />
          {[...new Set([cookbooks[1], cookbooks[0], cookbooks[6]].filter(Boolean))].map((book) => (
            <Image
              key={book.slug}
              src={book.image}
              alt=""
              width={360}
              height={460}
              loading="eager"
            />
          ))}
        </a>
      </section>
      <Catalog books={cookbooks} />
      {preview && <section id="how-it-works" className="cookbook-preview">
        <div className="cookbook-wrap cookbook-feature">
          <div>
            <h2>
              Your cookbook.
              <br />
              On your phone.
            </h2>
            <Link className="cookbook-button" href={'/cookbooks/' + preview.slug}>
              Take a look inside <ArrowRight size={20} aria-hidden="true" />
            </Link>
          </div>
          <Link
            href={'/cookbooks/' + preview.slug}
            className="cookbook-phone"
            aria-label={'Look inside ' + preview.title}
          >
            <Image
              src={preview.slug === 'pasta-please' ? '/cookbook-art/ingredients.webp' : preview.image}
              alt="Illustrated ingredient page"
              width={420}
              height={640}
            />
          </Link>
        </div>
      </section>
      }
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
      {sample && <section id="free-cookbook" className="cookbook-wrap cookbook-section">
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
            <p>
              Meet your next “I made that.” {sample.description}
            </p>
            <p>Pictured ingredients. Illustrated steps. A PDF to keep.</p>
            <Link className="cookbook-text-link" href="/free-cookbook">
              Explore the free cookbook <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      }
      <section id="faq" className="cookbook-wrap cookbook-section cookbook-faq">
        <h2>Good to know.</h2>
        <div>
          {faq.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
