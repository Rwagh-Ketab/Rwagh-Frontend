import { Metadata } from 'next';
import './globals.css';
import MainLayout from '../context/MainLayout';
import Header from '../components/layout/Header/Header';
import Footer from '../components/layout/Footer/Footer';
import { ThemeProvider } from 'next-themes';
import Head from 'next/head';

export const metadata: Metadata = {
  title: {
    default: 'رواق',
    template: '%s | رواق',
  },
  description:
    'رواق یک کتابخانه آنلاین با جدیدترین کتاب‌ها، انتشارات و نقد و بررسی کتاب‌هاست. اینجا بهترین کتاب‌ها را پیدا کنید.',
  keywords: ['کتاب', 'خرید کتاب', 'انتشارات', 'کتاب آنلاین', 'کتاب دسته دوم'],
  icons: {
    icon: "./icon.png",
  },
  openGraph: {
    title: 'رواق - کتابخانه آنلاین',
    description:
      'Rwagh یک کتابخانه آنلاین با جدیدترین کتاب‌ها، انتشارات و نقد و بررسی کتاب‌هاست.',
    url: 'https://rwagh.ir',
    siteName: 'رواق',
    images: [
      {
        url: 'https://yourdomain.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'رواق - کتابخانه آنلاین',
      },
    ],
    locale: 'fa_IR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'رواق - کتابخانه آنلاین',
    description:
      'رواق یک کتابخانه آنلاین با جدیدترین کتاب‌ها، انتشارات و نقد و بررسی کتاب‌هاست.',
    images: ['https://yourdomain.com/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://rwagh.ir/',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" suppressHydrationWarning>
      <body className="max-w-[1440px] mx-auto bg-[#FAF9F6] dark:bg-black">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <MainLayout>
            <Head>
              <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />
            </Head>
            <Header />
            {children}
            <Footer />
          </MainLayout>
        </ThemeProvider>
      </body>
    </html>
  );
}
