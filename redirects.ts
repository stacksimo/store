import type { NextConfig } from 'next'

export const redirects: NonNullable<NextConfig['redirects']> = async () => {
  const internetExplorerRedirect = {
    destination: '/ie-incompatible.html',
    has: [
      {
        type: 'header' as const,
        key: 'user-agent',
        value: '(.*Trident.*)', // all ie browsers
      },
    ],
    permanent: false,
    source: '/:path((?!ie-incompatible.html$).*)', // all pages except the incompatibility page
  }

  return [
    internetExplorerRedirect,
    { source: '/shop', destination: '/', permanent: true },
    ...['prep-once-dinners-ready', 'weeknight-dinners-for-two', 'high-protein-meals-for-two'].map(slug => ({
      source: '/products/' + slug,
      destination: '/cookbooks/' + slug,
      permanent: true,
    })),
  ]
}
