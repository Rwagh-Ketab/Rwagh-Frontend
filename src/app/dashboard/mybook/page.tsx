import React from 'react'
import Infinite from './infinite'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'کتاب‌های من',
  description: 'مدیریت و مشاهده کتاب‌های شما در رواق. این بخش مخصوص کاربران ثبت‌نام شده است.',
  keywords: [
    'کتاب‌های من',
    'کتاب‌های کاربر',
    'مدیریت کتاب',
    'پنل کاربری رواق',
    'کتاب‌های ثبت شده'
  ],
  robots: { index: false, follow: false }, // این صفحه برای موتور جستجو ایندکس نمی‌شود
  alternates: { canonical: 'https://rwagh.ir/dashboard/mybook' },
  openGraph: {
    title: 'کتاب‌های من | رواق', 
    description: 'پنل مدیریت کتاب‌های شما در پلتفرم رواق.',
    url: 'https://rwagh.ir/dashboard/mybook',
    siteName: 'رواق',
    locale: 'fa_IR',
    type: 'website'
  }
}

function page () {
  return <Infinite />
}

export default page
