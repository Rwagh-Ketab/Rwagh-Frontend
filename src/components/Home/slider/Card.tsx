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
  dominant_color:string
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
      <div className='py-10 pl-4 pr-1 sm:py-6 sm:px-2'>
        <div className="relative flex flex-col 
          w-[220px] min-h-[311px]
          rounded-4xl shadow-[0px_0px_10px_rgba(0,0,0,0.225)] 
          dark:shadow-[0px_0px_6px_rgba(255,255,255,0.15)] 
          bg-white dark:bg-[#1e1e1e]">

          {/* بک گراند پشت کتاب */}
          <div className="w-[201px] h-[143px]  absolute top-[9.87px] right-[9.87px] bg-[#556B2F] rounded-4xl dark:bg-[#4a5e26]"></div>

          {/* کتاب و سایه */}
          <div className="perspective-[400px] w-full absolute top-[40px] right-[50px] z-30">
            <Image
              src={shadow}
              alt="shadow"
              width={60}
              height={18.5}
              className="absolute z-10 top-[150px] left-[65px] rotate-[6deg]"
            />
            <Image
              src={front_image}
              alt="عکس روی کتاب"
              width={110.98}
              height={173.25}
              className="absolute rotate-y-[15deg] shadow-[0px_0px_6.17px_rgba(0,0,0,0.09)] z-30"
            />
            <div className={`h-[172.4px] rotate-y-[-40px] w-[7px] z-50 absolute top-[0px] left-[105px]`} style={{backgroundColor: dominant_color}} onClick={()=>{console.log(dominant_color );
            }}></div>
          </div>

          {/* متن */}
          <div className='mt-[220px] h-full flex gap-1 flex-col z-50 pr-3 sm:pr-2'>
            <h2 className='text-[#2F2F2F] text-[12px] dark:text-gray-100'>{title}</h2>
            <h2 className='text-[#979797] text-[8px] dark:text-gray-400'>{province}</h2>
            <div className='flex items-center mt-3 gap-1 text-[#556B2F] dark:text-lime-400'>
              <h2>{toPersianDigits(sale_price.toLocaleString())}</h2>
              <h3>تومان</h3>
            </div>
          </div>

        </div>
      </div>
    </Link>
  )
}

export default Card