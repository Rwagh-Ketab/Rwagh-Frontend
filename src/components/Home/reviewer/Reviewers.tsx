'use client'
import React from 'react'
import { reviewer } from '../../types/Home'
import { Swiper, SwiperSlide } from 'swiper/react'
import { EffectCards, Navigation } from 'swiper/modules' // Added Navigation module
import Reviewer from './Reviewer'
import 'swiper/css'
import 'swiper/css/effect-cards'
import 'swiper/css/navigation'

function Reviewers({ data }: { data: reviewer[] }) {
    return (
        <div className="mx-10 md:mx-16 lg:mx-32 relative group"> {/* Added group class */}
            <div className="absolute -right-44 top-1/2 w-64 h-64 rounded-full bg-[#556B2F] opacity-20 filter blur-3xl transform -translate-y-1/2"></div>
            <div className="absolute -left-44 top-1/2 w-80 h-80 rounded-full bg-[#556B2F] opacity-20 filter blur-3xl transform -translate-y-1/2"></div>
            <Swiper
                effect={'cards'}
                grabCursor={true}
                modules={[EffectCards, Navigation]}
                className="mx-auto"
                navigation={{
                    nextEl: '.custom-next',
                    prevEl: '.custom-prev',
                }}
            >
                {data.map((reviewer, index) => (
                    <SwiperSlide key={index} className="flex-col flex justify-center items-center z-0 shadow-none bg-white dark:bg-transparent rounded-4xl pt-10">
                        <Reviewer data={reviewer} />
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Next button */}
            <button className="custom-prev absolute dark:bg-gray-600 -right-20 md:-right-24 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-all duration-300 opacity-0 group-hover:opacity-100">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-gray-800 dark:text-gray-300">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
            </button>

            {/* Previous button */}
            <button className="custom-next absolute dark:bg-gray-600 -left-20 md:-left-24 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-all duration-300 opacity-0 group-hover:opacity-100">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-gray-800 dark:text-gray-300">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
            </button>
        </div>
    )
}

export default Reviewers