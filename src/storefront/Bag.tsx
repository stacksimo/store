'use client'

import { useSyncExternalStore } from 'react'
import { OpenCartButton } from '@/components/Cart/OpenCart'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { type Listing, formatPrice } from './catalog'



const storageKey = 'cookbook-bag-v1'
let memory = ''

function snapshot() {
  try { return localStorage.getItem(storageKey) ?? memory } catch { return memory }
}

function subscribe(update: () => void) {
  window.addEventListener('storage', update)
  window.addEventListener(storageKey, update)
  return () => {
    window.removeEventListener('storage', update)
    window.removeEventListener(storageKey, update)
  }
}

function useBag() {
  const value = useSyncExternalStore(subscribe, snapshot, () => '')
  return value.split(',').filter(Boolean)
}

function changeBag(slug: string, add: boolean) {
  const items = new Set(snapshot().split(',').filter(Boolean))
  if (add) items.add(slug)
  else items.delete(slug)
  memory = [...items].join(',')
  try { localStorage.setItem(storageKey, memory) } catch { /* Keep the bag in this tab. */ }
  window.dispatchEvent(new Event(storageKey))
}

export function AddToBag({ slug }: { slug: string }) {
  const added = useBag().includes(slug)
  return <button className="cookbook-button" disabled={added} onClick={() => changeBag(slug, true)}>
    {added ? 'Added to bag' : 'Add to bag'}
  </button>
}

export function CookbookBag({listings}: {listings: Listing[]}) {
  const slugs = useBag()
  const items = listings.filter(item => slugs.includes(item.slug))
  return <Sheet>
    <SheetTrigger asChild><OpenCartButton quantity={items.length} /></SheetTrigger>
    <SheetContent className="overflow-y-auto p-6">
      <SheetHeader>
        <SheetTitle>Your bag</SheetTitle>
        <SheetDescription>{items.length ? 'Your selected cookbooks and bundles.' : 'Your bag is empty.'}</SheetDescription>
      </SheetHeader>
      <ul>{items.map(item => {
        const checkout = item.checkout
        return <li key={item.slug} className="border-b py-4">
          <strong>{item.title}</strong> · {formatPrice(item.price)}
          <div><button className="underline" onClick={() => changeBag(item.slug, false)} aria-label={'Remove ' + item.title}>Remove</button></div>
          {checkout && <a className="cookbook-text-link" href={checkout}>Buy on Gumroad</a>}
        </li>
      })}</ul>
      {items.length > 0 && <p className="py-4">Subtotal {formatPrice(items.reduce((sum, item) => sum + item.price, 0))}</p>}
      {items.some(item => !item.checkout) && <p>Checkout is coming soon for these titles.</p>}
    </SheetContent>
  </Sheet>
}
