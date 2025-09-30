import ImageBottomHeader from '../../components/Home/Images_bottom_Header';
import BASE_URL from '../../const/config';
import Slider from '../../components/Home/slider/Slider';
import BookIntroduction from '@/components/Home/BookIntroduction';
import Publication from '@/components/Home/Publication';
import { HomeT } from '@/types/Home';
import NewestBooks from '@/components/Home/NewestBooks';
import Reviewers from '@/components/Home/reviewer/Reviewers';
import type { Metadata } from 'next'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'بازارچه کتاب دسته دوم',
  description: 'رواق؛ خرید و فروش کتاب‌های نو و دست‌دوم، مقالات و نقد کتاب. ارسال سریع و جستجوی پیشرفته.',
  alternates: { canonical: 'https://rwagh.ir/' },
  openGraph: {
    title: 'رواق',
    description: 'خرید و فروش کتاب، مقالات و نقد کتاب در رواق.',
    url: 'https://rwagh.ir/',
    siteName: 'رواق',
    locale: 'fa_IR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'رواق',
    description: 'خرید و فروش کتاب، مقالات و نقد کتاب در رواق.',
  },
}

export default async function Home() {
  const res = await fetch(`${BASE_URL}/bookcase/home/`, { cache: 'no-cache' })
  const home: HomeT = await res.json()

  return (
    <>
      <div className="overflow-hidden mx-auto">
        <h1 className='sr-only'>رواق | کتابخانه آنلاین رواق</h1>
        <div className='my-3 max-w-[1600px] mx-auto'>
          {home?.boost_books && (
            <ImageBottomHeader data={home.boost_books} />
          )}
        </div>

        <div className='overflow-hidden md:w-[80%] mx-auto'>
          {home?.newest_books.length ? (
            <NewestBooks data={home.newest_books} />) : null
          }

          {home?.rwagh_books && (
            <Publication data={home.rwagh_books} />
          )}

          {home?.highlighted_categories && (
            <Slider data={home.highlighted_categories} />
          )}
        </div>

        {home?.reviews.length ?
          <div className='mx-auto relative mb-15 px-0 md:px-40'>
            <div className='w-full mb-2'>
              <h1 className='text-[22px] text-black text-center '>نظرات شما</h1>
            </div>
            {home?.reviews && (
              <Reviewers data={home.reviews} />
            )}
          </div> : null}

        {home?.newest_articles && (
          <div className='overflow-hidden md:w-[80%] mx-auto'>
            <BookIntroduction data={home.newest_articles} />
          </div>
        )}
      </div>

      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'رواق',
            url: 'https://rwagh.ir/',
            logo: 'https://rwagh.ir/icon.png',
            sameAs: [
              'https://t.me/rwagh',
            ],
          }),
        }}
      />
    </>
  );
}