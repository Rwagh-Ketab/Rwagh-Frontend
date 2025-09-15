import type { MetadataRoute } from 'next'

export default function robots (): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/article', '/book', '/search', '/category', '/contact', '/about'],
        disallow: ['/dashboard', '/login', '/signup', '/invoices']
      }
    ],
    sitemap: 'https://rwagh.ir/sitemap.xml',
    host: 'https://rwagh.ir'
  }
}