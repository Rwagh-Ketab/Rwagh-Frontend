import ImageBottomHeader from '../components/Home/Images_bottom_Header';
import axios from 'axios';
import BASE_URL from '../const/config';
import Slider from '../components/Home/slider/Slider';
import BookIntroduction from '@/components/Home/BookIntroduction';
import Publication from '@/components/Home/Publication';
import { HomeT } from '@/components/types/Home';
import NewestBooks from '@/components/Home/NewestBooks';
import Reviewers from '@/components/Home/reviewer/Reviewers';
import { NextSeo } from 'next-seo';

export default async function Home() {
  const response = await axios.get(`${BASE_URL}/bookcase/home/`);
  const home: HomeT = response.data

  return (
    <>
      <NextSeo
        title="روا"
        description="رواق"
        canonical="http://rwagh.ir/"
        openGraph={{
          url: 'http://rwagh.ir/',
          title: 'رواق',
          description: 'رواق',
          site_name: 'رواق',
        }}
        twitter={{
          handle: '@handle',
          site: '@site',
          cardType: 'summary_large_image',
        }}
      />
      <div className="overflow-hidden mx-auto">
        <div className='my-3'>
          {home?.boost_books && (
            <ImageBottomHeader data={home.boost_books} />
          )}
        </div>

        <div className='overflow-hidden md:w-[80%] mx-auto'>
          {home?.newest_books && (
            <NewestBooks data={home.newest_books} />
          )}

          {home?.rwagh_books && (
            <Publication data={home.rwagh_books} />
          )}

          {home?.highlighted_categories && (
            <Slider data={home.highlighted_categories} />
          )}

        </div>

        <div className='mx-auto relative mb-15 px-0 md:px-40'>
          <div className='w-full mb-2'>
            <h1 className='text-[22px] text-black text-center '>نظرات شما</h1>
          </div>
          {home?.reviews && (
            <Reviewers data={home.reviews} />
          )}
        </div>

        {home?.newest_articles && <div className='overflow-hidden md:w-[80%] mx-auto'>
          <BookIntroduction data={home.newest_articles} />
        </div>}
      </div>
    </>
  );
}
