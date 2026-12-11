'use client'
import { useEffect, useState } from 'react'
import { AddToBag } from './Bag'
import type { Listing } from './catalog'
export function RecipeIndex({ recipes }: { recipes: string[] }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <section id="inside" className="section wrap">
      <div className="inside-grid">
        <div className="inside-intro">
          <h2>All {recipes.length} recipes.</h2>
        </div>
        <div className="recipe-index">
          <ol className="recipe-list">
            {recipes.slice(0, expanded ? undefined : 6).map((recipe, i) => (
              <li key={recipe}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                {recipe}
              </li>
            ))}
          </ol>
          {recipes.length > 6 && (
            <button
              className="text-link"
              aria-expanded={expanded}
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? 'Show fewer recipes' : 'See all ' + recipes.length + ' recipes'} ＋
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
export function StickyPurchase({ book }: { book: Listing }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const target = document.querySelector('.primary-purchase')
    if (!target) return
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.boundingClientRect.bottom < 0),
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [])
  return (
    <div className="sticky-purchase" hidden={!visible}>
      <div>
        <strong>{book.title}</strong>
        <small>{book.recipes.length} recipes · Illustrated PDF</small>
      </div>
      <AddToBag slug={book.slug} price={book.price} checkout={book.checkout} />
    </div>
  )
}
