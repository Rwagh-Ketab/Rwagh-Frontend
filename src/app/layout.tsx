import './globals.css'
import type { Metadata } from 'next'
import { Providers } from './Provider'
import MainLayout from '../context/MainLayout'
import Header from '@components/layout/Header/Header'
import { Toaster } from 'sonner'

export const metadata: Metadata = {
  metadataBase: new URL('https://rwagh.ir'),
  title: {
    default: 'رواق',
    template: '%s | رواق',
  },
  description:
    'رواق پلتفرمی برای خرید و فروش کتاب‌های دست دوم است؛ کتاب‌ خود را آگهی کنید یا میان هزاران آگهی کتاب، نسخه دلخواهتان را پیدا و خریداری کنید.',
  keywords: [
    'خرید کتاب',
    'فروش کتاب',
    'کتاب دست دوم',
    'کتاب فروشی اینترنتی',
  ],
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico', // برای مرورگرها و گوگل بهتره
    apple: '/favicon.ico',    // برای iOS Safari
  },
  alternates: {
    canonical: 'https://rwagh.ir/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" suppressHydrationWarning>
      <body className="mx-auto bg-[#FAF9F6] dark:bg-black">
        <Providers>
          <MainLayout>
            <Toaster
              position="top-right"
              dir="rtl"
              richColors
              toastOptions={{
                className: 'text-right',
              }}
            />
            <Header />
            <div className='md:border-x-2 mx-auto'>
              {children}
            </div>
          </MainLayout>
        </Providers>
      </body>
    </html>
  )
}
