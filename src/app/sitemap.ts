import { Article } from '@/components/types/article'
import BASE_URL from '@/const/config'
import axios from 'axios'
import type { MetadataRoute } from 'next'

export default async function sitemap (): Promise<MetadataRoute.Sitemap> {
  const BASE_DOMAIN = 'https://rwagh.ir'

  let data: Article[] = []
  try {
    const response = await axios.get<Article[]>(`${BASE_URL}/rwagh/articles`)
    data = response.data
  } catch {
    data = []
  }

  const blogPosts = data?.map((post: Article) => {
    return {
      url: `${BASE_DOMAIN}/article/${post.id}`,
      lastModified: post.created_at,
      priority: 0.8
    }
  })

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_DOMAIN}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_DOMAIN}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_DOMAIN}/search`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.7 },
    { url: `${BASE_DOMAIN}/post`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.6 },
    { url: `${BASE_DOMAIN}/book`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.8 },
  ]

  return [
    { url: BASE_DOMAIN, lastModified: new Date(), changeFrequency: 'always', priority: 1 },
    ...staticRoutes,
    ...blogPosts
  ]
}
