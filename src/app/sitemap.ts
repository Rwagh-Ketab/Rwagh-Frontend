import type { MetadataRoute } from 'next'
import axios from 'axios'
import { Article } from '@/types/article'
import BASE_URL from '@/const/config'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const BASE_DOMAIN = 'https://rwagh.ir'

  let data: Article[] = []
  try {
    const response = await axios.get<Article[]>(`${BASE_URL}/rwagh/articles`)
    data = response.data
  } catch {
    data = []
  }

  // 📌 داینامیک: مقالات
  const blogPosts: MetadataRoute.Sitemap = data.map((post) => ({
    url: `${BASE_DOMAIN}/article/${post.id}`,
    lastModified: post.created_at,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  // 📌 استاتیک: فقط صفحات عمومی (نه dashboard و ... )
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_DOMAIN}`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${BASE_DOMAIN}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${BASE_DOMAIN}/contact`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${BASE_DOMAIN}/search`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.7,
    },
    {
      url: `${BASE_DOMAIN}/post`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    {
      url: `${BASE_DOMAIN}/book`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${BASE_DOMAIN}/question`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    {
      url: `${BASE_DOMAIN}/rules`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]

  // 📌 فقط همین‌ها رو برگردون
  return [...staticRoutes, ...blogPosts]
}
