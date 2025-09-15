import React from 'react'
import InvoiceList from './Invoices'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'فاکتورها',
  description: 'مشاهده و مدیریت فاکتورهای پرداختی شما در رواق.',
  keywords: [
    'فاکتورها',
    'رسید پرداخت',
    'تاریخچه خرید',
    'صورتحساب',
    'مدیریت پرداخت‌ها',
    'رواق'
  ],
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://rwagh.ir/dashboard/invoices' },
  openGraph: {
    title: 'فاکتورها | رواق',
    description: 'لیست فاکتورها و رسیدهای پرداخت شما در رواق.',
    url: 'https://rwagh.ir/dashboard/invoices',
    siteName: 'رواق',
    locale: 'fa_IR',
    type: 'website'
  }
}

function page() {
  return <InvoiceList />
}

export default page
