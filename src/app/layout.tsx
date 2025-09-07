import './globals.css'
import type { Metadata } from 'next'
import { Providers } from './Provider'
import MainLayout from '../context/MainLayout'
import Header from '../components/layout/Header/Header'
import Footer from '../components/layout/Footer/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://rwagh.ir'),
  title: { default: 'رواق', template: '%s | رواق' },
  description: 'رواق یک کتابخانه آنلاین',
  keywords: ['کتاب خانه انلاین', 'کتاب دسته دوم'],
  icons: { icon: '/icon.png' }, // حتما فایل در public باشد
  openGraph: {
    title: 'رواق - کتابخانه آنلاین',
    description: 'یک کتابخانه آنلاین',
    url: 'https://rwagh.ir',
    siteName: 'رواق',
    images: [{ url: 'https://yourdomain.com/og-image.jpg', width: 1200, height: 630, alt: 'رواق - کتابخانه آنلاین' }],
    locale: 'fa_IR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'رواق - کتابخانه آنلاین',
    description: 'رواق یک کتابخانه آنلاین ...',
    images: ['https://yourdomain.com/og-image.jpg'],
  },
  alternates: { canonical: 'https://rwagh.ir/' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" suppressHydrationWarning>
      <body className="max-w-[1440px] mx-auto bg-[#FAF9F6] dark:bg-black">
        <Providers>
          <MainLayout>
            <div className='border-x-0 md:border-x-2'>
              <Header />
              {children}
              <Footer />
            </div>
          </MainLayout>
        </Providers>
      </body>
    </html>
  )
}
