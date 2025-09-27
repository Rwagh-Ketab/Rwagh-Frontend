'use client'
import { FreeMode } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import Card from './Card'
import 'swiper/css'
import 'swiper/css/pagination'
import Link from 'next/link'
import { HighlightedCategory } from '@/types/Home'

export default function Slider({ data }: { data: HighlightedCategory[] }) {
  return (
    <div className='flex flex-col gap-3'>
      {data.map((item, index) => (
        <div key={index} className='p-4 flex flex-col gap-0.5 relative'>
          <Link href={`/search?category=${item.id}`} className='flex items-center'>
            <div className='absolute top-10 flex justify-center items-center gap-1'>
              <h3 className='rounded-full w-[11px] h-[11px] bg-[#BE3B48]'></h3>
              <h2 className='my-1 dark:text-gray-400 text-[#000000] text-[16px] font-bold'>
                {item.title}
              </h2>
            </div>
          </Link>

          {item.count === 0 ? (
            <div className="w-full flex flex-col items-center gap-3 py-6 mt-10">
              <h3 className="text-[15px] font-semibold text-gray-700 dark:text-gray-300 text-center">
                کتاب بعدی توی این دسته‌بندی رو شما ایجاد کنید!
              </h3>
              <Link
                href="/post"
                className="px-6 py-2 rounded-xl bg-green-1 text-white font-medium shadow-md transition-all duration-300"
              >
                📚 افزودن کتاب جدید
              </Link>
            </div>
          ) : (
            <div className='w-full flex items-center justify-center py-10'>
              <Swiper
                modules={[FreeMode]}
                freeMode={true}
                slidesPerView="auto"
                spaceBetween={0}
                className="!flex !p justify-start"
              >
                {item.books.map((book, i) => (
                  <SwiperSlide className="!w-fit !m-0 !p-0" key={i}>
                    <Card
                      dominant_color={book.dominant_color}
                      id={book.id}
                      title={book.title}
                      front_image={book.front_image_details.image}
                      sale_price={book.sale_price}
                      author={book.author}
                      province={book.province}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
