'use client';

import React, { useEffect, useState } from 'react';
import ImageBottomHeader from '../components/Home/Images_bottom_Header';
// import PopularMenu from '../components/Home/Popular_Menu';
import axios from 'axios';
import BASE_URL from '../const/config';
import Slider from '../components/Home/slider/Slider';
import BookIntroduction from '@/components/Home/BookIntroduction';
import Publication from '@/components/Home/Publication';
import { HomeT } from '@/components/types/Home';
import NewestBooks from '@/components/Home/NewestBooks';
import Reviewers from '@/components/Home/reviewer/Reviewers';

export default function Home() {
  const [home, setHome] = useState<HomeT | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/bookcase/home/`);
        setHome(res.data);
        console.log(res.data);

      } catch (err) {
        console.error('Error fetching home data:', err);
        setError('Failed to load content.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading)
    return (
      <div className="min-h-[300px] w-full flex justify-center items-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <h1 className="text-lg font-medium">
            درحال بارگذاری اطلاعات...
          </h1>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="min-h-[300px] w-full flex justify-center items-center">
        <div className="flex flex-col items-center space-y-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-12 w-12 text-red-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <h1 className="text-red-600 dark:text-red-400 text-lg font-medium">
            خطا در دریافت اطلاعات
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            لطفاً دوباره تلاش کنید
          </p>
        </div>
      </div>
    );

  return (
    <div className="overflow-hidden mx-auto">
      <div className='my-3 mb-20'>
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
  );
}
