import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        disallow: [
          '/dashboard',
          '/login',
          '/signup',
          '/invoices',
          '/withdrawals',
          '/notification',
          '/card'
        ],
      },
    ],
    sitemap: 'https://rwagh.ir/sitemap.xml', // اگه با next-sitemap یا Route خودت تولید می‌کنی، اینجا آدرس درست رو بده
    host: 'https://rwagh.ir',
  }
}
