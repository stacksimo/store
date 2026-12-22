'use client'

import { useRef, useState } from 'react'
import sampleText from './breakfast-preview.json'
import { AddToBag } from './Bag'
import type { Listing } from './catalog'

export function RecipePreview({ book, phone = false }: { book: Listing; phone?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const [textView, setTextView] = useState(false)
  const pages = book.slug === 'pasta-for-two' ? book.gallery.slice(1, 4) : book.gallery.slice(2, 5)
  if (!pages.length) return null
  const open = () => {
    setIndex(0)
    setTextView(false)
    dialog.current?.showModal()
  }
  return (
    <>
      {phone && (
        <div className="phone-preview-copy">
          <h2>
            Your cookbook.
            <br />
            On your phone.
          </h2>
          <button className="btn outline" onClick={open}>
            Take a look inside ↗
          </button>
        </div>
      )}
      {!phone && (
        <button className="btn outline wide" onClick={open}>
          Take a look inside ↗
        </button>
      )}
      {phone && (
        <button
          className="preview-phone"
          aria-label={'Take a look inside ' + book.title}
          onClick={open}
        >
          <span className="preview-phone-speaker" />
          <img src={pages[0].url} alt={pages[0].alt} />
          <span className="preview-phone-home" />
        </button>
      )}
      <dialog ref={dialog} className="recipe-preview" aria-label="Cookbook preview">
        <div className="modal-top">
          <h2>{pages[0].alt?.split(/\s+[–—-]\s+/)[0] || book.title}</h2>
          <button
            className="icon-btn"
            aria-label="Close preview"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
        </div>
        {book.slug === 'high-protein-weekday-breakfasts' && (
          <div className="sample-view-switch">
            <button aria-pressed={!textView} onClick={() => setTextView(false)}>
              Illustrated pages
            </button>
            <button aria-pressed={textView} onClick={() => setTextView(true)}>
              Read as text
            </button>
          </div>
        )}
        <div className="preview-page-tabs">
          {pages.map((p, i) => (
            <button
              key={p.url}
              aria-current={i === index ? 'page' : undefined}
              onClick={() => setIndex(i)}
            >
              {['Ingredients', 'Steps 1–3', 'Steps 4–6'][i]}
            </button>
          ))}
        </div>
        <div className="preview-canvas pasta-preview-canvas">
          <article className="pasta-real-page">
            {textView ? (
              <div style={{ whiteSpace: 'pre-line', padding: '1rem', background: 'var(--paper)' }}>
                {sampleText[index]}
              </div>
            ) : (
              <img src={pages[index].url} alt={pages[index].alt} />
            )}
          </article>
        </div>
        <div className="preview-page-footer">
          <div className="page-navigation">
            <button
              className="icon-btn"
              aria-label="Previous page"
              disabled={!index}
              onClick={() => setIndex(index - 1)}
            >
              ←
            </button>
            <span>
              {index + 1} of {pages.length}
            </span>
            <button
              className="icon-btn"
              aria-label="Next page"
              disabled={index === pages.length - 1}
              onClick={() => setIndex(index + 1)}
            >
              →
            </button>
          </div>
          <div onClick={() => dialog.current?.close()}>
            <AddToBag slug={book.slug} price={book.price} checkout={book.checkout} />
          </div>
        </div>
      </dialog>
    </>
  )
}

export function PhonePreview({ book }: { book: Listing }) {
  return (
    <section className="phone-preview" id="how-it-works">
      <div className="wrap phone-preview-grid">
        <RecipePreview book={book} phone />
      </div>
    </section>
  )
}

export function ProductGallery({ book }: { book: Listing }) {
  const [selected, setSelected] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const pages = book.gallery.length ? book.gallery : [{ url: book.image, alt: book.title }]
  const page = pages[selected]
  const labels = book.slug === 'pasta-for-two' ? ['Cookbook', 'Ingredients', 'Steps 1–3', 'Steps 4–6', 'PDF cover', 'The recipe'] : []
  const label = (i: number) => labels[i] ?? pages[i].alt
  return (
    <section className="cookbook-gallery" aria-label={book.title + " product gallery"}>
      <button
        className="cookbook-gallery-stage"
        aria-label="Enlarge selected product image"
        onClick={() => dialog.current?.showModal()}
      >
        <img
          id="cookbook-gallery-image"
          className={selected === 0 ? 'gallery-poster' : 'gallery-page'}
          src={page.url}
          alt={page.alt}
        />
        <span className="gallery-enlarge-label">＋ Tap to enlarge</span>
      </button>
      <div className="cookbook-gallery-thumbs" aria-label="Choose a product image">
        {pages.map((p, i) => (
          <button
            key={p.url}
            aria-label={'Show ' + label(i)}
            aria-pressed={i === selected}
            onClick={() => setSelected(i)}
          >
            <img src={p.url} alt="" />
            <span>{label(i)}</span>
          </button>
        ))}
      </div>
      <p className="cookbook-gallery-caption" aria-live="polite">
        {page.alt}
      </p>
      <dialog
        ref={dialog}
        className="recipe-dialog"
        aria-label="Enlarged product image"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close()
        }}
      >
        <div className="preview-inner">
          <button
            className="preview-close"
            aria-label="Close image"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
          <img src={page.url} alt={page.alt} />
        </div>
      </dialog>
    </section>
  )
}
