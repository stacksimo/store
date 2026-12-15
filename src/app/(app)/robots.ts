const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'https://savorlette.shop'

export default function robots() {
  return {
    host: baseUrl,
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin/', '/api/'] }],
    sitemap: baseUrl + '/sitemap.xml',
  }
}
