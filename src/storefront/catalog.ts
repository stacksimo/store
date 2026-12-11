export const storeName = process.env.NEXT_PUBLIC_STORE_NAME?.trim() || 'Table & Thyme'

const art = '/cookbook-art/'

export const cookbooks = [
  {
    slug: 'pasta-please',
    title: 'Pasta, Please.',
    category: 'Pasta',
    price: 1200,
    image: art + 'pasta.webp',
    description: 'From quick pantry pastas to slow Sunday sauces.',
    recipes: ['Creamy Tomato Rigatoni', 'Lemon Butter Spaghetti', 'Basil Pesto Fusilli'],
  },
  {
    slug: 'weeknight-wins',
    title: 'Weeknight Wins',
    category: 'Quick dinners',
    price: 1200,
    image: art + 'weeknight.webp',
    description: 'Easy dinners for nights when you want something good on the table.',
  },
  {
    slug: 'protein-made-easy',
    title: 'Protein, Made Easy',
    category: 'High protein',
    price: 1400,
    image: art + 'protein.webp',
    description: 'Satisfying, high-protein meals for every day.',
  },
  {
    slug: 'steak-night-in',
    title: 'Steak Night In',
    category: 'Steak',
    price: 1400,
    image: art + 'steak.webp',
    description: 'Steakhouse favorites for your own kitchen.',
  },
  {
    slug: 'roll-with-it',
    title: 'Roll With It',
    category: 'Sushi',
    price: 1200,
    image: art + 'sushi.webp',
    description: 'Illustrated sushi recipes with steps you can follow at home.',
  },
  {
    slug: 'sip-something-good',
    title: 'Sip Something Good',
    category: 'Smoothies',
    price: 900,
    image: art + 'smoothies.webp',
    description: 'Smoothies for bright mornings and afternoon pick-me-ups.',
  },
  {
    slug: 'sweet-little-treats',
    title: 'Sweet Little Treats',
    category: 'Desserts',
    price: 1200,
    image: art + 'sweet.webp',
    description: 'Cookies, cakes, and little treats worth sharing.',
  },
]

export const bundles = [
  {
    slug: 'the-everyday-edit',
    title: 'The Everyday Edit',
    description: 'Pasta nights. Quick dinners. Protein made easy.',
    books: cookbooks.slice(0, 3),
    price: 2900,
  },
  {
    slug: 'the-whole-kitchen',
    title: 'The Whole Kitchen',
    description: 'All seven cookbooks. Every kind of craving.',
    books: cookbooks,
    price: 4900,
  },
]

export const categories = [
  'Quick dinners',
  'Pasta',
  'High protein',
  'Steak',
  'Sushi',
  'Smoothies',
  'Desserts',
]

export function formatPrice(cents: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100)
}
