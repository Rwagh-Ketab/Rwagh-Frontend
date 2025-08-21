'use client'
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/free-mode';
import { Tbook } from "../types/Book";
import { FreeMode, Navigation } from "swiper/modules";
import Booster from "./Booster";

function Images_bottom_Header({ data }: { data: Tbook[] }) {
  return (
    <div className="relative group md:mt-10"> {/* اضافه کردن group برای hover effects */}
      <Swiper
        modules={[FreeMode, Navigation]}
        freeMode={true}
        dir="rtl"
        slidesPerView="auto"
        spaceBetween={0}
        initialSlide={1}
        navigation={{
          nextEl: '.custom-next',
          prevEl: '.custom-prev',
        }}
        className="!flex !p"
      >
        {data.map((book, index) => (
          <div key={index} className='p-10'>
            <SwiperSlide className="!w-fit !m-0 !p-0 relative" key={index}>
              <Booster data={book} />
            </SwiperSlide>
          </div>
        ))}
      </Swiper>

      {/* دکمه بعدی با استایل سفارشی */}
      <button className="custom-prev absolute md:right-8 -right-20 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-all duration-300 opacity-0 group-hover:opacity-100">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-gray-800">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>

      {/* دکمه قبلی با استایل سفارشی */}
      <button className="custom-next absolute md:left-8 -left-20 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-all duration-300 opacity-0 group-hover:opacity-100">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-gray-800">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>
    </div>
  );
}

export default Images_bottom_Header;