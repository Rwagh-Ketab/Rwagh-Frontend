import React from 'react'
import { reviewer } from '../../types/Home'
import { Swiper, SwiperSlide } from 'swiper/react'
import { EffectCards } from 'swiper/modules'
import Reviewer from './Reviewer'
import 'swiper/css'
import 'swiper/css/effect-cards'

function Reviewers({ data }: { data: reviewer[] }) {
    return (
        <div className="mx-10 md:mx-16 lg:mx-32 relative">
            <div className="absolute -right-44 top-1/2 w-64 h-64 rounded-full bg-[#556B2F] opacity-20 filter blur-3xl transform -translate-y-1/2"></div>
            <div className="absolute -left-44 top-1/2 w-80 h-80 rounded-full bg-[#556B2F] opacity-20 filter blur-3xl transform -translate-y-1/2"></div>
            <Swiper
                effect={'cards'}
                grabCursor={true}
                modules={[EffectCards]}
                className="mySwiper mx-auto"
            >
                {data.map((reviewer, index) => (
                    <SwiperSlide key={index} className="w-full flex-col flex justify-center items-center rounded-4xl bg-white border z-0">
                        <Reviewer data={reviewer} />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    )
}
export default Reviewers
