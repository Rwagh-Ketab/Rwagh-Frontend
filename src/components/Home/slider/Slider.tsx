'use client'
import { FreeMode } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import Card from './Card'
import CardSkeleton from './CardSkeleton'
import 'swiper/css'
import 'swiper/css/pagination'
import Link from 'next/link'
import { HighlightedCategory } from '@/components/types/Home'

export default function Slider({ data }: { data: HighlightedCategory[]}) {
  return (
    <div className='flex flex-col gap-3'>
      {data.length === 0 ? (
        Array.from({ length: 2 }).map((_, index) => (
          <div key={index} className='p-4 flex flex-col gap-2 animate-pulse'>
            <div className='flex items-center justify-between'>
              <div className='h-4 w-32 bg-gray-300 dark:bg-gray-700 rounded'></div>
              <div className='h-3 w-16 bg-gray-200 dark:bg-gray-600 rounded'></div>
            </div>
            <div className='flex gap-3 overflow-x-auto'>
              {Array.from({ length: 3 }).map((_, idx) => (
                <CardSkeleton key={idx} /> // 👈 Replaced with styled skeleton
              ))}
            </div>
          </div>
        ))
      ) : (
        data.map((item, index) => (
          <div key={index} className='p-4 flex flex-col gap-0.5 relative'>
            <Link
              href={`/search?category=${item.id}`}
              className='flex items-center'
            >
              <div className='absolute  top-10 flex justify-center items-center gap-1'>
                <h3 className='rounded-full w-[11px] h-[11px] bg-[#BE3B48]'></h3>
                <h2 className='my-1 dark:text-gray-400 text-[#000000] text-[16px] font-bold'>{item.title}</h2>
              </div>
            </Link>
            <div className='w-full flex items-center justify-center py-10'>
              <Swiper
                modules={[FreeMode]}
                freeMode={true}
                slidesPerView="auto"
                spaceBetween={0}
                className="!flex !p justify-start"
              >
                {item.books.map((book, index) => (
                  <div
                    key={index}
                    className='p-10'
                  >
                    <SwiperSlide
                      className="!w-fit !m-0 !p-0"
                      key={index}
                    >
                      <Card
                        dominant_color={book.dominant_color}
                        id={book.id}
                        title={book.title}
                        front_image={book.front_image_details.image}
                        sale_price={book.sale_price}
                        author={book.author}
                        province={book.province}
                      />
                    </SwiperSlide></div>
                ))}
              </Swiper>
            </div>
          </div>
        ))
      )
      }
    </div >
  )
}
