'use client';

import React, { useEffect, useState } from 'react';
import Image_bottom_Header from '../components/Home/Images_bottom_Header';
// import Pupolar_Menu from '../components/Home/Popular_Menu';
import axios from 'axios';
import BASE_URL from '../const/config';
import Slider from '../components/Home/slider/Slider';
import BookIntroduction from '@/components/Home/BookIntroduction';
import Publication from '@/components/Home/Publication';

export default function Home() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      await axios.get(`${BASE_URL}/bookcase/featured-categories/`)
        .then((res) => {
          console.log(res.data);
          setBooks(res.data)
        })
    };

    fetchData();
  }, []);

  return (
    <div className='overflow-hidden md:w-[80%] mx-auto'>
      <Image_bottom_Header />
      <Publication/>
      <Slider data={books} />
      <BookIntroduction />
    </div>
  );
}
