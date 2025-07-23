'use client';

import React, { useEffect, useState } from 'react';
import Image_bottom_Header from '../components/Home/Images_bottom_Header';
// import Pupolar_Menu from '../components/Home/Popular_Menu';
import axios from 'axios';
import BASE_URL from '../const/config';
import Slider from '../components/Home/slider/Slider';

export default function Home() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      await axios.get(`${BASE_URL}/bookcase/featured-categories/`)
        .then((res) => {
          setBooks(res.data)
        }).catch(() => {

        });
      // const catRes = await axios.get(`${config.BASE_URL}/bookcase/categories/`);
      // setCategories(catRes.data);
    };

    fetchData();
  }, []);

  return (
    <div className='overflow-hidden'>
      <Image_bottom_Header />
      {/* <Pupolar_Menu data={categories} /> */}
      <Slider data={books} />
    </div>
  );
}
