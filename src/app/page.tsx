'use client'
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
import { useEffect, useState } from 'react';

export default function Home() {
  const [home, setHome] = useState<HomeT | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(`${BASE_URL}/bookcase/home/`);
        setHome(response.data);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Failed to load data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[300px] min-h-screen w-full flex justify-center items-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <h1 className="text-lg font-medium">
            درحال بارگذاری اطلاعات...
          </h1>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-xl mb-4">Error</div>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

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

        {home?.newest_articles && (
          <div className='overflow-hidden md:w-[80%] mx-auto'>
            <BookIntroduction data={home.newest_articles} />
          </div>
        )}
      </div>
    </>
  );
}