import React from 'react'
import NotificationPage from './NotificationPage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'اعلان‌ها',
  description: 'مشاهده و مدیریت اعلان‌های شما در رواق.',
  keywords: ['اعلان', 'نوتیفیکیشن', 'پیام سیستم', 'اطلاعیه', 'پیام‌ها'],
  robots: { index: false, follow: false }, // صفحه اعلان معمولاً خصوصی است
  alternates: { canonical: 'https://rwagh.ir/dashboard/notifications' },
  openGraph: {
    title: 'اعلان‌ها | رواق',
    description: 'تمام اعلان‌ها و پیام‌های جدید خود را در اینجا مشاهده کنید.',
    url: 'https://rwagh.ir/dashboard/notifications',
    siteName: 'رواق',
    locale: 'fa_IR',
    type: 'website',
  }
}

function Page() {
  return <NotificationPage />
}

export default Page
