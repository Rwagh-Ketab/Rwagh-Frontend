'use client'
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import 'swiper/swiper-bundle.css'; // Import Swiper CSS  
import { Tbook } from "../types/Book";
import { FreeMode } from "swiper/modules";
import Booster from "./Booster";

function Images_bottom_Header({ data }: { data: Tbook[] }) {
  return (
    <Swiper
      modules={[FreeMode]}
      freeMode={true}
      slidesPerView="auto"
      spaceBetween={0}
      className="!flex !p"
    >
      {data.map((book, index) => (
        <div
          key={index}
          className='p-10'
        >
          <SwiperSlide
            className="!w-fit !m-0 !p-0 relative"
            key={index}
          >
            <Booster data={book} />
          </SwiperSlide></div>
      ))}
    </Swiper>
  );
}

export default Images_bottom_Header;  