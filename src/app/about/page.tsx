import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'درباره رواق',
  description:
    'آشنایی با رواق؛ پلتفرم خرید و فروش کتاب، ترویج مطالعه و فرهنگ کتاب‌خوانی. رواق مکانی برای سفر دوباره کتاب‌هاست.',
  keywords: [
    'رواق', 'درباره رواق', 'پلتفرم خرید کتاب', 'فروش کتاب', 'خرید و فروش کتاب',
    'فرهنگ کتابخوانی', 'کتاب دست دوم', 'پلتفرم فرهنگی', 'آشنایی با رواق'
  ],
  alternates: { canonical: 'https://rwagh.ir/about' },
  openGraph: {
    title: 'درباره رواق | رواق',
    description:
      'رواق بستری است برای سفر دوباره کتاب‌ها؛ پلتفرمی برای خرید و فروش کتاب و ترویج فرهنگ مطالعه.',
    url: 'https://rwagh.ir/about',
    siteName: 'رواق',
    locale: 'fa_IR',
    type: 'website',
    images: [
      {
        url: 'https://rwagh.ir/og-about.jpg', // ← می‌تونی تصویر اختصاصی برای درباره ما بذاری
        width: 1200,
        height: 630,
        alt: 'درباره رواق - پلتفرم خرید و فروش کتاب',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'درباره رواق | رواق',
    description:
      'آشنایی با رواق؛ پلتفرمی برای خرید و فروش کتاب، ترویج مطالعه و فرهنگ کتابخوانی.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function AboutPage() {
  return (
    <div dir="rtl" className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-center mb-6">درباره ما</h1>

      <p className="text-lg leading-8 text-gray-700 dark:text-gray-300 text-justify">
        رواق، راهرویی است میان ذهن‌ها. جایی که داستان‌ها و دانش، از قفسه‌ای به قفسه‌ی دیگر،
        از خواننده‌ای به خواننده‌ی دیگر سفر می‌کنند. ما باور داریم هیچ کتابی نباید در سکوت خاک بخورد.
        هر کتاب، داستانی دارد که مشتاق بازگو شدن است. رواق بستری است برای این سفر دوباره؛
        سفری که هم به نفع جیب شماست، هم به نفع فرهنگ و هم به نفع طبیعت.
        در رواق، هر کتاب زندگی جدیدی پیدا می‌کند.
      </p>
    </div>
  )
}
