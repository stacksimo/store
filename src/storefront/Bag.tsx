'use client'

import { useRef, useEffect, useSyncExternalStore } from 'react'
import { OpenCartButton } from '@/components/Cart/OpenCart'
import { ShoppingBag } from 'lucide-react'
import { type Listing, formatPrice } from './catalog'

const storageKey = 'cookbook-bag-v1'
let memory = ''

function snapshot() {
  try {
    return localStorage.getItem(storageKey) ?? memory
  } catch {
    return memory
  }
}

function subscribe(update: () => void) {
  window.addEventListener('storage', update)
  window.addEventListener(storageKey, update)
  return () => {
    window.removeEventListener('storage', update)
    window.removeEventListener(storageKey, update)
  }
}

export function useBag() {
  const value = useSyncExternalStore(subscribe, snapshot, () => '')
  return value.split(',').filter(Boolean)
}

function changeBag(slug: string, add: boolean) {
  const items = new Set(snapshot().split(',').filter(Boolean))
  if (add) items.add(slug)
  else items.delete(slug)
  memory = [...items].join(',')
  try {
    localStorage.setItem(storageKey, memory)
  } catch {
    /* Keep the bag in this tab. */
  }
  window.dispatchEvent(new Event(storageKey))
}

export function AddToBag({ slug, price, checkout }: { slug: string; price?: number; checkout?: string }) {
  const added = useBag().includes(slug)
  if (checkout) return (
    <a className="btn wide" href={checkout}>
      Buy now{price !== undefined && ' · ' + formatPrice(price)} ↗
    </a>
  )
  return (
    <button
      className="btn wide"
      onClick={() => {
        changeBag(slug, true)
        window.dispatchEvent(new Event('open-cookbook-bag'))
      }}
    >
      {added ? 'View bag' : 'Add to bag'}
      {price !== undefined && ' · ' + formatPrice(price)} ↗
    </button>
  )
}

export function CookbookBag({ listings }: { listings: Listing[] }) {
  const slugs = useBag()
  const items = listings.filter((item) => slugs.includes(item.slug))
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const show = () => dialog.current?.showModal()
    window.addEventListener('open-cookbook-bag', show)
    return () => window.removeEventListener('open-cookbook-bag', show)
  }, [])
  return (
    <>
      <OpenCartButton quantity={items.length} onClick={() => dialog.current?.showModal()} />
      <dialog
        className="bag-dialog"
        aria-label="Your bag"
        ref={dialog}
        onClick={(e) => {
          if (
            e.target === dialog.current &&
            e.clientX < dialog.current.getBoundingClientRect().left
          )
            dialog.current.close()
        }}
      >
        <div className="modal-top">
          <h2>Your bag</h2>
          <button
            className="icon-btn"
            aria-label="Close bag"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
        </div>
        <div className="bag-body">
          {items.length ? (
            items.map((item) => (
              <div className="bag-line" key={item.slug}>
                <img src={item.image} alt="" />
                <div>
                  <h3>{item.title}</h3>
                  <p>Digital cookbook · PDF</p>
                  <div className="bag-line-row">
                    <span>{formatPrice(item.price)}</span>
                    <button className="remove-line" onClick={() => changeBag(item.slug, false)}>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bag-empty">
              <ShoppingBag />
              <h3>Your next breakfast starts here.</h3>
              <p>Pick a cookbook that sounds like your kind of meal.</p>
              <a href="/#shop" className="btn" onClick={() => dialog.current?.close()}>
                Explore the cookbook ↗
              </a>
            </div>
          )}
        </div>
        {!!items.length && (
          <div className="bag-total">
            <div className="total-row">
              <strong>Subtotal</strong>
              <span>{formatPrice(items.reduce((n, item) => n + item.price, 0))} USD</span>
            </div>
            <a className="btn wide" href="/checkout?storefront=cookbook">
              Secure checkout →
            </a>
            <p className="checkout-caption">Instant PDFs · No subscription</p>
          </div>
        )}
      </dialog>
    </>
  )
}
