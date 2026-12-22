import { describe, expect, it } from 'vitest'
import { cookbookSchema, pageMeta } from '../../src/storefront/metadata'
import { redirects } from '../../redirects'

const cases = [
  ['prep-once-dinners-ready', 799, '7.99'],
  ['weeknight-dinners-for-two', 1300, '13.00'],
  ['high-protein-meals-for-two', 1400, '14.00'],
] as const

describe('Savorlette catalog', () => {
  for (const [slug, price, dollars] of cases) {
    it(slug, async () => {
      const path = '/cookbooks/' + slug
      const url = 'https://savorlette.shop' + path
      const book = {
        slug, price, title: slug, checkout: 'https://savorlette.gumroad.com/l/example',
        description: '</script>', gallery: [{ url: '/cover.png', alt: slug }],
        image: '/cover.png', recipes: [], categories: [],
      }
      expect(await redirects()).toContainEqual({
        source: '/products/' + slug, destination: path, permanent: true,
      })
      const meta = pageMeta(path, slug, 'Illustrated PDF', book)
      expect(meta.alternates?.canonical).toBe(url)
      expect(meta.openGraph).toMatchObject({
        title: slug, url, images: [{ url: 'https://savorlette.shop/cover.png' }],
      })
      const data = cookbookSchema(book)
      expect(data).not.toContain('</script>')
      expect(JSON.parse(data).offers).toMatchObject({ price: dollars, priceCurrency: 'USD', url })
      expect(JSON.parse(cookbookSchema({ ...book, checkout: undefined })).offers).toBeUndefined()
    })
  }
  it('consolidates the old shop', async () => {
    expect(await redirects()).toContainEqual({ source: '/shop', destination: '/', permanent: true })
  })
})

import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { BookFeature } from '../../src/storefront/BookFeature'

it('names Gumroad and the actual sample without a floating sales button', () => {
  const book = {
    slug: 'high-protein-meals-for-two', price: 1400, title: 'High-Protein Meals for Two',
    checkout: 'https://savorlette.gumroad.com/l/syyhqj?wanted=true',
    description: 'Meals for two.', recipes: ['Whipped Cottage Cheese Bowls'], categories: [],
    image: '/cover.png',
    gallery: ['Cover', 'Index', 'Crispy turkey cheeseburger wraps – ingredients', 'Step 1', 'Step 2']
      .map((alt, i) => ({ alt, url: '/' + i + '.png' })),
  }
  const html = renderToStaticMarkup(createElement(BookFeature, { book, related: [] }))
  expect(html).toContain('Buy on Gumroad · $14')
  expect(html).toContain(book.checkout)
  expect(html).toContain('<h2>Crispy turkey cheeseburger wraps</h2>')
  expect(html).not.toContain('sticky-purchase')
})
