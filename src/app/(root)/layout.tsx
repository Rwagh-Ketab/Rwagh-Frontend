import React from 'react'
import Footer from '@/components/layout/Footer/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'رواق',
  description: 'خرید و فروش کتاب دست دوم',
  keywords: ['کتاب', 'مقاله', 'خرید کتاب', 'مدیریت کتاب' , 'خریدوفروش'],
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://rwagh.ir' },
  openGraph: {
    title: 'رواق | کتاب‌ها و مقالات',
    description: 'پلتفرم مدیریت و مطالعه کتاب‌ها و مقالات',
    url: 'https://rwagh.ir',
    siteName: 'رواق',
    locale: 'fa_IR',
    type: 'website',
  },
}

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      {children}
      <Footer />
    </div>
  )
}

export default Layout
