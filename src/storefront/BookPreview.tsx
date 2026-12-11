'use client'

import { useRef, useState } from 'react'
import type { Listing } from './catalog'

export function RecipePreview({book, phone = false}: {book: Listing; phone?: boolean}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const pages = book.gallery.slice(2,5)
  if (!pages.length) return null
  const open = () => { setIndex(0); dialog.current?.showModal() }
  return <>
    <button className="cookbook-button preview-outline" onClick={open}>Take a look inside ↗</button>
    {phone && <button className="cookbook-phone" aria-label={'Take a look inside ' + book.title} onClick={open}><img src={pages[0].url} alt={pages[0].alt} /></button>}
    <dialog className="recipe-dialog" ref={dialog} aria-label="Cookbook preview" onClick={e => {if (e.target === dialog.current) dialog.current?.close()}}>
      <div className="preview-inner">
        <button className="preview-close" aria-label="Close preview" onClick={() => dialog.current?.close()}>×</button>
        <p className="cookbook-eyebrow">Real pages from the cookbook</p><h2>{book.title}</h2>
        <div className="preview-tabs">{pages.map((page,i) => <button key={page.url} aria-pressed={index===i} onClick={() => setIndex(i)}>{['Ingredients','Steps 1–3','Steps 4–6'][i]}</button>)}</div>
        <img src={pages[index].url} alt={pages[index].alt} />
      </div>
    </dialog>
  </>
}

export function PhonePreview({book}: {book: Listing}) {
  return <section className="cookbook-preview" id="how-it-works"><div className="cookbook-wrap preview-phone-layout">
    <h2>Your cookbook.<br/>On your phone.</h2><RecipePreview book={book} phone/>
  </div></section>
}

export function ProductGallery({book}: {book: Listing}) {
  const [selected,setSelected] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const pages = book.gallery.length ? book.gallery : [{url:book.image,alt:book.title}]
  const page = pages[selected]
  return <div className="product-image-gallery">
    <button className="gallery-stage" aria-label="Enlarge selected product image" onClick={() => dialog.current?.showModal()}><img src={page.url} alt={page.alt}/><span>＋ Tap to enlarge</span></button>
    <div className="gallery-thumbs" aria-label="Choose a product image">{pages.map((p,i) => <button key={p.url} aria-label={'Show '+p.alt} aria-pressed={i===selected} onClick={() => setSelected(i)}><img src={p.url} alt=""/></button>)}</div>
    <p aria-live="polite">{page.alt}</p>
    <dialog ref={dialog} className="recipe-dialog" aria-label="Enlarged product image" onClick={e=>{if(e.target===dialog.current)dialog.current?.close()}}>
      <div className="preview-inner"><button className="preview-close" aria-label="Close image" onClick={()=>dialog.current?.close()}>×</button><img src={page.url} alt={page.alt}/></div>
    </dialog>
  </div>
}
