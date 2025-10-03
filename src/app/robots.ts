import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/dashboard',
        '/login',
        '/signup',
        '/invoices',
        '/withdrawals',
        '/notification',
        '/cart',
      ],
    },
    sitemap: 'https://rwagh.ir/sitemap.xml',
    host: 'https://rwagh.ir',
  }
}
