import React from 'react'
import FormSection from './Login'
import type { Metadata } from 'next'
import { openGraphImage } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'ورود به حساب کاربری',
  description: 'برای دسترسی به داشبورد و مدیریت حساب خود وارد شوید.',
  keywords: ['ورود', 'حساب کاربری', 'ورود به سایت', 'لاگین', 'مدیریت کتاب‌ها', 'پیگیری سفارش'],
  robots: { index: false, follow: false }, // لاگین نباید ایندکس شود
  alternates: { canonical: 'https://rwagh.ir/login' },
  openGraph: {
    title: 'ورود | رواق',
    description: 'ورود به حساب کاربری برای مدیریت کتاب‌ها و سفارش‌ها.',
    url: 'https://rwagh.ir/login',
    siteName: 'رواق',
    locale: 'fa_IR',
    type: 'website',
    images: [openGraphImage]
  }
}

function Page() {
  return <FormSection />
}

export default Page
