import { Article } from '@/types/article'
import BASE_URL from '@/const/config'
import axios from 'axios'
import type { MetadataRoute } from 'next'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const BASE_DOMAIN = 'https://rwagh.ir'

  let data: Article[] = []
  try {
    const response = await axios.get<Article[]>(`${BASE_URL}/rwagh/articles`)
    data = response.data
  } catch {
    data = []
  }

  // 📌 تبدیل مقالات داینامیک به مسیرهای سایت‌مپ
  const blogPosts: MetadataRoute.Sitemap = data.map((post) => ({
    url: `${BASE_DOMAIN}/article/${post.id}`,
    lastModified: post.created_at, // بهتره updated_at هم لحاظ بشه
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  // 📌 مسیرهای استاتیک مهم سایت
  const staticRoutes: MetadataRoute.Sitemap = [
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

  // 📌 ترکیب همه
  return [
    {
      url: BASE_DOMAIN,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    ...staticRoutes,
    ...blogPosts,
  ]
}
