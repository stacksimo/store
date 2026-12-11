import { ShoppingBag } from 'lucide-react'
import { forwardRef, type ButtonHTMLAttributes } from 'react'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { quantity?: number }

export const OpenCartButton = forwardRef<HTMLButtonElement, Props>(function OpenCartButton(
  { quantity = 0, className = '', ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      aria-label={'Open shopping bag, ' + quantity + ' items'}
      {...props}
      className={'bag-btn ' + className}
    >
      <ShoppingBag size={19} aria-hidden="true" />
      <span>Bag</span>
      <span className="bag-count">{quantity}</span>
    </button>
  )
})
