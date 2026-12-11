'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { formatPrice, type Listing } from './catalog'

export function Catalog({ books }: { books: Listing[] }) {
  const [filters, setFilters] = useState<string[]>([])
  const [sort, setSort] = useState('featured')

  const categories = [...new Set(books.flatMap(book => book.categories))]
  const visible = books.filter((book) => !filters.length || book.categories.some(category => filters.includes(category)))
  if (sort !== 'featured') {
    visible.sort((a, b) => (sort === 'ascending' ? a.price - b.price : b.price - a.price))
  }

  return (
    <section id="shop" className="cookbook-wrap cookbook-section">
      <h2>Find your craving.</h2>
      <div className="cookbook-tools">
        <fieldset aria-label="Filter cookbooks">
          <button type="button" aria-pressed={!filters.length} onClick={() => setFilters([])}>
            All cookbooks
          </button>
          {categories.map((category) => (
            <button
              type="button"
              key={category}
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
        </fieldset>
        <label>
          <span className="sr-only">Sort cookbooks</span>
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="featured">Our picks</option>
            <option value="ascending">Price: low to high</option>
            <option value="descending">Price: high to low</option>
          </select>
        </label>
      </div>
      <p className="cookbook-result" role="status">
        {visible.length} {visible.length === 1 ? 'cookbook' : 'cookbooks'}
      </p>
      <ul className="cookbook-grid">
        {visible.map((book) => (
          <li key={book.slug}>
            <Link href={'/cookbooks/' + book.slug}>
              <div className="cookbook-cover">
                <Image src={book.image} alt="" width={480} height={590} />
              </div>
              <div className="cookbook-card-caption">
                <h3>{book.title}</h3>
                <span>{formatPrice(book.price)}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
