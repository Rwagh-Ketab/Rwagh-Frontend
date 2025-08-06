import React from 'react'
import { FreeMode } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Tbook } from '../types/Book'
import Card from './slider/Card'

function NewestBooks({data} :{data:Tbook[]}) {
    return (
        <div className='p-4 flex flex-col gap-0.5 relative'>
            <div
                className='flex items-center'
            >
                <div className='absolute  top-10 flex justify-center items-center gap-1'>
                    <h3 className='rounded-full w-[11px] h-[11px] bg-[#BE3B48]'></h3>
                    <h2 className='my-1 dark:text-gray-400 text-[#000000] text-[16px] font-bold'>محصولات جدید</h2>
                </div>
            </div>
            <div className='w-full flex items-center justify-center py-10'>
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
                                className="!w-fit !m-0 !p-0"
                                key={index}
                            >
                                <Card
                                    id={book.id}
                                    title={book.title}
                                    front_image={book.front_image_details.image}
                                    sale_price={book.sale_price}
                                    author={book.author}
                                    province={book.province}
                                    dominant_color={book.dominant_color}
                                />
                            </SwiperSlide></div>
                    ))}
                </Swiper>
            </div>
        </div>
    )
}

export default NewestBooks