import React from 'react'
import BookForm from './PostPage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'افزودن کتاب',
  description: 'افزودن کتاب جدید به رواق برای فروش یا نمایش.',
  keywords: ['افزودن کتاب', 'کتاب جدید', 'ثبت کتاب', 'فروش کتاب', 'رواق'],
  robots: { index: false, follow: false }, // چون صفحه فرم خصوصی است بهتره ایندکس نشود
  alternates: { canonical: 'https://rwagh.ir/dashboard/addbook' },
  openGraph: {
    title: 'افزودن کتاب | رواق',
    description: 'کتاب جدید خود را در رواق اضافه کنید و با دیگران به اشتراک بگذارید.',
    url: 'https://rwagh.ir/dashboard/addbook',
    siteName: 'رواق',
    locale: 'fa_IR',
    type: 'website'
  }
}

function Page() {
  return <BookForm />
}

export default Page
