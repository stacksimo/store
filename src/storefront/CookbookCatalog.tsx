'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { formatPrice, type Listing } from './catalog'

export function Catalog({ books }: { books: Listing[] }) {
  const [filters, setFilters] = useState<string[]>([])
  const [sort, setSort] = useState('featured')

  const categories = [...new Set(books.flatMap((book) => book.categories))]
  const visible = books.filter(
    (book) => !filters.length || book.categories.some((category) => filters.includes(category)),
  )
  if (sort !== 'featured') {
    visible.sort((a, b) => (sort === 'ascending' ? a.price - b.price : b.price - a.price))
  }

  return (
    <section id="shop" className="wrap section cookbook-shop">
      <div className="section-head">
        <h2>Find your craving.</h2>
      </div>
      <div className="catalog-tools">
        <div className="category-row" role="group" aria-label="Filter cookbooks">
          <button
            type="button"
            className={!filters.length ? 'chip active' : 'chip'}
            aria-pressed={!filters.length}
            onClick={() => setFilters([])}
          >
            All cookbooks
          </button>
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              className={filters.includes(category) ? 'chip active' : 'chip'}
              aria-pressed={filters.includes(category)}
              onClick={() => {
                setFilters((current) =>
                  current.includes(category)
                    ? current.filter((item) => item !== category)
                    : [...current, category],
                )
              }}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="shop-meta">
          <label>
            <span className="catalog-results">Sort cookbooks</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="featured">Our picks</option>
              <option value="ascending">Price: low to high</option>
              <option value="descending">Price: high to low</option>
            </select>
          </label>
        </div>
      </div>
      <p className="catalog-results" role="status">
        {visible.length} {visible.length === 1 ? 'cookbook' : 'cookbooks'}
      </p>
      <BookGrid books={visible} />
    </section>
  )
}

export function BookGrid({ books }: { books: Listing[] }) {
  return (
      <div className="product-grid">
        {books.map((book) => (
          <article className="product-card illustrated-card" key={book.slug}>
            <div className="product-image">
              <Link aria-label={'Explore ' + book.title} href={'/cookbooks/' + book.slug}>
                <Image src={book.image} alt="" width={480} height={590} />
              </Link>
            </div>
            <div className="card-info">
              <div className="card-title-row">
                <h3>
                  <Link href={'/cookbooks/' + book.slug}>{book.title}</Link>
                </h3>
                <span className="card-price">{formatPrice(book.price)}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
  )
}
