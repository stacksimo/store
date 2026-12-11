import { getPayload, Payload } from 'payload'
import config from '@/payload.config'

import { describe, it, beforeAll, expect } from 'vitest'

let payload: Payload

describe('API', () => {
  beforeAll(async () => {
    const payloadConfig = await config
    payload = await getPayload({ config: payloadConfig })
  })

  it('fetches users', async () => {
    const users = await payload.find({
      collection: 'users',
    })
    expect(users).toBeDefined()
  })

  it('registers and authenticates users with Workers-compatible password hashing', async () => {
    expect(payload.config.auth.passwordHashIterations).toBe(100_000)
    const credentials = {
      email: `auth-test-${crypto.randomUUID()}@example.invalid`,
      password: crypto.randomUUID(),
    }
    const user = await payload.create({ collection: 'users', data: credentials })

    try {
      const login = await payload.login({ collection: 'users', data: credentials })
      expect(login.user?.id).toBe(user.id)
      expect(login.token).toBeTruthy()
    } finally {
      await payload.delete({ collection: 'users', id: user.id })
    }
  })

  it('stores a catalog item, cart, and order in D1', async () => {
    const product = await payload.create({
      collection: 'products',
      data: {
        title: 'Local D1 test item',
        slug: `local-d1-test-${crypto.randomUUID()}`,
        _status: 'published',
        inventory: 3,
        priceInUSDEnabled: true,
        priceInUSD: 1500,
      },
    })

    try {
      const publicProducts = await payload.find({
        collection: 'products',
        overrideAccess: false,
        where: { slug: { equals: product.slug } },
      })
      expect(publicProducts.docs[0]?.id).toBe(product.id)

      const cart = await payload.create({
        collection: 'carts',
        data: { currency: 'USD', items: [{ product: product.id, quantity: 2 }] },
      })
      try {
        expect(cart.subtotal).toBe(3000)

        const order = await payload.create({
          collection: 'orders',
          data: { currency: 'USD', amount: cart.subtotal, items: cart.items },
        })
        try {
          expect(order.amount).toBe(3000)
          expect(order.accessToken).toBeTruthy()
        } finally {
          await payload.delete({ collection: 'orders', id: order.id })
        }
      } finally {
        await payload.delete({ collection: 'carts', id: cart.id })
      }
    } finally {
      await payload.delete({ collection: 'products', id: product.id })
    }
  })
})
