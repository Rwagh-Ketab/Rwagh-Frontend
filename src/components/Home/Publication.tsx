import Image from 'next/image'
import React from 'react'
import publication from '../../assets/publication.jpg'
import { Circle } from 'lucide-react'
import toPersianDigits from '@/toPersionDigit'
import { Tbook } from '../types/Book'
import Link from 'next/link'

function Publication({ data }: { data: Tbook[] }) {
  return (
    <div className="mx-2 md:mx-auto my-10 flex flex-col lg:flex-row gap-10">

      {/* تصویر اصلی انتشارات */}
      <div className="relative w-full lg:w-[700px] h-[430px] hidden md:flex">
        <Image
          src={publication}
          alt="publication"
          fill
          className="rounded-2xl object-cover"
        />
        <div
          className="absolute top-0 left-0 w-full h-full rounded-2xl border-[15px]"
          style={{ borderColor: 'rgba(255, 255, 255, 0.3)' }}
        ></div>
      </div>

      {/* بخش اطلاعات و تصویر کتاب */}
      <div className="flex flex-col justify-start w-full">

        {/* عنوان انتشارات */}
        <h2 className="flex items-center gap-1 text-black dark:text-white text-base mb-4">
          <Circle color="#BE3B48" fill="#BE3B48" size={11} />
          غرفه رواق
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {data.map((item, index) => (
            <Link
              href={`/book/${item.id}`}
              key={index}
              className="flex items-center justify-between w-full h-[164px] bg-white dark:bg-[#1e1e1e] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-md overflow-hidden transition hover:shadow-lg"
            >
              {/* تصویر کتاب */}
              <div className="relative w-[84px] h-[123px] perspective-[600px] mx-auto md:mx-4">
                <Image
                  src={item.front_image_details.image}
                  alt="جلد کتاب"
                  width={84}
                  height={123}
                  className="relative z-10 rotate-y-[-15deg] shadow-lg"
                />
              </div>

              {/* متن کتاب */}
              <div className="flex flex-col justify-around bg-[#EDE7D1] dark:bg-[#2b2b2b] h-full w-[65%] px-4 py-3 rounded-tl-3xl rounded-bl-3xl rounded-br-3xl">
                <h2 className="text-[15px] font-medium text-black dark:text-white line-clamp-2">
                  {item.title}
                </h2>
                <div className="text-[16px] font-semibold text-black dark:text-white flex gap-1 items-center mt-2">
                  <h3>{toPersianDigits(item.sale_price.toLocaleString())}</h3>
                  <h4 className="text-[12px]">تومان</h4>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Publication
