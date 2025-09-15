import { Metadata } from 'next'
import React from 'react'
import Infinite from './SearchPage'

export const metadata: Metadata = {
  title: 'جستجوی کتاب',
  description: 'جستجو و فیلتر کتاب‌ها بر اساس قیمت، دسته‌بندی و شهر در رواق. کتاب‌های مختلف را بیابید و بهترین انتخاب را انجام دهید.',
  keywords: [
    'کتاب', 'خرید کتاب', 'فروش کتاب', 'جستجوی کتاب', 'کتاب ارزان',
    'کتاب دست دوم', 'کتاب دسته بندی شده', 'کتاب بر اساس شهر', 'کتاب رواق'
  ],
  alternates: {
    canonical: 'https://rwagh.ir/search',
  },
  openGraph: {
    title: 'جستجوی کتاب | رواق',
    description: 'کتاب‌های مختلف را بر اساس قیمت، شهر و دسته‌بندی جستجو کنید و بهترین انتخاب را انجام دهید.',
    url: 'https://rwagh.ir/search',
    siteName: 'رواق',
    locale: 'fa_IR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'جستجوی کتاب | رواق',
    description: 'کتاب‌های مختلف را بر اساس قیمت، شهر و دسته‌بندی جستجو کنید و بهترین انتخاب را انجام دهید.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

function page() {
  return <Infinite />
}

export default page
