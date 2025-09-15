import { Article } from '@/components/types/article'
import BASE_URL from '@/const/config'
import axios from 'axios'
import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export const metadata: Metadata = {
  title: "مقالات",
  description:
    "جدیدترین مقالات فرهنگی، ادبی و اجتماعی در پلتفرم رواق. این بخش به اشتراک دانش و تجربه کاربران اختصاص دارد.",
  keywords: [
    "مقالات رواق",
    "مقاله فرهنگی",
    "مقاله اجتماعی",
    "کتاب و ادبیات",
    "مقاله ادبی",
    "مطالعات فرهنگی",
    "مقالات آنلاین"
  ],
  openGraph: {
    title: "مقالات | رواق",
    description:
      "مرور و مطالعه تازه‌ترین مقالات در حوزه فرهنگ و کتاب در پلتفرم رواق.",
    url: "https://rwagh.ir/article",
    siteName: "رواق",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "https://rwagh.ir/og-articles.jpg", // پیشنهاد: تصویر پیش‌فرض بساز
        width: 1200,
        height: 630,
        alt: "مقالات رواق - تازه‌ترین مقالات فرهنگی و اجتماعی",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "مقالات | رواق",
    description:
      "جدیدترین مقالات فرهنگی، ادبی و اجتماعی در پلتفرم رواق را مطالعه کنید.",
    images: ["https://rwagh.ir/og-articles.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://rwagh.ir/article",
  },
}

export default async function Articles() {
  const res = await axios.get(`${BASE_URL}/rwagh/articles`)
  const articles: Article[] = res.data

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {articles.map((post, index) => (
        <Link
          key={index}
          className="group bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden"
          href={`/article/${post.id}`}
        >
          <div className="relative h-48 overflow-hidden">
            <Image
              width={300}
              height={192}
              src={post.cover}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              alt={`تصویر مقاله ${post.title}`}
              priority={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
          </div>
          <div className="p-4 flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white line-clamp-2 mb-1">
              {post.title}
            </h2>
            <h3 className="text-sm text-gray-600 dark:text-gray-300 mb-3">
              {post.author.first_name} {post.author.last_name}
            </h3>
          </div>
        </Link>
      ))}
    </div>
  )
}
