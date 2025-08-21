import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import shadow from '../../../assets/shadow.png'
import toPersianDigits from '@/toPersionDigit'

interface CardProps {
  title: string
  front_image: string
  author: string
  province: string
  sale_price: number
  id: number
  dominant_color: string
}

const Card: React.FC<CardProps> = ({
  id,
  title,
  front_image,
  province,
  sale_price,
  dominant_color
}) => {
  return (
    <Link href={`/book/${id}`}>
      <div className='py-6 px-2 sm:py-10 sm:pl-4 sm:pr-1'>
        <div className="relative flex flex-col 
          w-[160px] sm:w-[220px] min-h-[250px] sm:min-h-[311px]
          rounded-3xl sm:rounded-4xl shadow-[0px_0px_8px_rgba(0,0,0,0.2)] 
          dark:shadow-[0px_0px_6px_rgba(255,255,255,0.15)] 
          bg-white dark:bg-[#1e1e1e]">

          {/* بک گراند پشت کتاب */}
          <div className="absolute top-2 sm:top-[9.87px] right-2 sm:right-[9.87px] 
            w-[140px] sm:w-[201px] h-[110px] sm:h-[143px] 
            bg-[#556B2F] rounded-3xl sm:rounded-4xl dark:bg-[#4a5e26]"></div>

          {/* کتاب و سایه */}
          <div className="perspective-[500px] w-full absolute top-[28px] sm:top-[35px] right-[40px] sm:right-[60px]">
            <Image
              src={shadow}
              alt="shadow"
              width={60}
              height={18.5}
              className="absolute z-10 top-[120px] sm:top-[150px]  left-[130px] sm:left-[210px] rotate-180"
            />
            <Image
              src={front_image}
              alt="عکس روی کتاب"
              width={1000}
              height={1000}
              className="absolute rotate-y-[-15deg] 
              shadow-[0px_0px_6.17px_rgba(0,0,0,0.09)] z-30 
              w-[90px] sm:w-[110.98px] h-[140px] sm:h-[167.25px]"
            />
            <div
              className={`absolute top-0 left-[160px] sm:left-[217px] 
              h-[143px] sm:h-[172px] w-[5px] sm:w-[7px] rotate-y-[18deg] z-50`}
              style={{ backgroundColor: dominant_color }}>
            </div>
          </div>

          {/* متن */}
          <div className='mt-[180px] p-3 sm:mt-[220px] flex flex-col gap-1 z-50 pr-2 sm:pr-3'>
            <h2 className='text-[#2F2F2F] text-[14px] sm:text-[12px] font-medium dark:text-gray-100'>
              {title}
            </h2>
            <h2 className='text-[#979797] text-[10px] sm:text-[8px] dark:text-gray-400'>
              {province}
            </h2>
            <div className='flex items-center mt-2 sm:mt-3 gap-1 text-[#556B2F] dark:text-lime-400'>
              <h2 className='text-[13px] sm:text-[12px]'>
                {toPersianDigits(sale_price.toLocaleString())}
              </h2>
              <h3 className='text-[12px] sm:text-[10px]'>تومان</h3>
            </div>
          </div>

        </div>
      </div>
    </Link>
  )
}

export default Card
