import { test, expect, Page } from '@playwright/test'
import { createReadStream } from 'node:fs'
import { login } from '../helpers/login'
import { seedTestUser, cleanupTestUser, testUser } from '../helpers/seedUser'

test.describe('Admin Panel', () => {
  let page: Page

  test.beforeAll(async ({ browser }, testInfo) => {
    await seedTestUser()

    const context = await browser.newContext()
    page = await context.newPage()

    await login({ page, user: testUser })
  })

  test.afterAll(async () => {
    await cleanupTestUser()
  })

  test('can navigate to dashboard', async () => {
    await page.goto('http://localhost:3000/admin')
    await expect(page).toHaveURL('http://localhost:3000/admin')
    const dashboardArtifact = page.locator('span[title="Dashboard"]').first()
    await expect(dashboardArtifact).toBeVisible()
  })

  test('can navigate to list view', async () => {
    await page.goto('http://localhost:3000/admin/collections/users')
    await expect(page).toHaveURL('http://localhost:3000/admin/collections/users')
    const listViewArtifact = page.locator('h1', { hasText: 'Users' }).first()
    await expect(listViewArtifact).toBeVisible()
  })

  test('can navigate to edit view', async () => {
    await page.goto('http://localhost:3000/admin/collections/users/create')
    await expect(page).toHaveURL(/\/admin\/collections\/users\/[a-zA-Z0-9-_]+/)
    const editViewArtifact = page.locator('input[name="email"]')
    await expect(editViewArtifact).toBeVisible()
  })

  test('publishes a product with an R2 image and shows it on the storefront', async ({
    page: storefront,
  }) => {
    const base = 'http://localhost:3000'
    const slug = `local-demo-${crypto.randomUUID()}`
    const media = await page.request.post(`${base}/api/media`, {
      multipart: {
        file: createReadStream(new URL('../../src/endpoints/seed/tshirt-black.png', import.meta.url)),
        _payload: JSON.stringify({ alt: 'Demo shirt' }),
      },
    })
    expect(media.ok(), await media.text()).toBe(true)
    const { doc: image } = await media.json()
    try {
      const uploadedImage = await storefront.request.get(new URL(image.url, base).href)
      expect(uploadedImage.ok()).toBe(true)
      expect(uploadedImage.headers()['content-type']).toContain('image/png')
      const product = await page.request.post(`${base}/api/products`, {
        data: {
          title: 'Local demo shirt',
          slug,
          _status: 'published',
          inventory: 4,
          priceInUSDEnabled: true,
          priceInUSD: 1800,
          gallery: [{ image: image.id }],
        },
      })
      expect(product.ok(), await product.text()).toBe(true)
      const { doc } = await product.json()
      try {
        await storefront.goto(`${base}/shop`)
        await expect(storefront.getByRole('link', { name: /Local demo shirt/ })).toBeVisible()
        await storefront.locator(`a[href="/products/${slug}"]`).click()
        await storefront.getByRole('button', { name: 'Add to Cart' }).click()
        await storefront.getByRole('button', { name: /^cart/i }).click()
        await expect(storefront.getByRole('dialog').getByText('Local demo shirt')).toBeVisible()
      } finally {
        await page.request.delete(`${base}/api/products/${doc.id}`)
      }
    } finally {
      await page.request.delete(`${base}/api/media/${image.id}`)
    }
  })
})
