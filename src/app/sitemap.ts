import { Article } from '@/components/types/article'
import BASE_URL from '@/const/config'
import axios from 'axios'
import type { MetadataRoute } from 'next'

export default async function sitemap (): Promise<MetadataRoute.Sitemap> {
  const BASE_DOMAIN = 'https://rwagh.ir'

  const response = await axios.get<Article[]>(`${BASE_URL}/rwagh/articles`)
  const data: Article[] = response.data

  const blogPosts = data?.map((post: Article) => {
    return {
      url: `${BASE_DOMAIN}/article/${post.id}`,
      lastModified: post.created_at,
      priority: 0.8
    }
  })

  return [
    {
      url: BASE_DOMAIN,
      lastModified: new Date(),
      changeFrequency: 'always',
      priority: 1
    },
    ...blogPosts
  ]
}
