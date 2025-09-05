import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import shadow from '../../../assets/shadow.png'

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
      <div className='py-4 px-1 sm:py-10 sm:pl-4 sm:pr-1'>
        <div className="relative flex flex-col 
          w-[140px] sm:w-[220px] min-h-[220px] sm:min-h-[311px]
          rounded-2xl sm:rounded-4xl shadow-[0px_0px_6px_rgba(0,0,0,0.15)] 
          dark:shadow-[0px_0px_5px_rgba(255,255,255,0.1)] 
          bg-white dark:bg-[#1e1e1e]">

          {/* بک گراند پشت کتاب */}
          <div className="absolute top-1 sm:top-[9.87px] right-1 sm:right-[9.87px] 
            w-[130px] sm:w-[201px] h-[90px] sm:h-[143px] 
            bg-[#556B2F] rounded-2xl sm:rounded-4xl dark:bg-[#4a5e26]"></div>

          {/* کتاب و سایه */}
          <div className="perspective-[400px] w-full absolute top-[22px] sm:top-[35px] right-[30px] sm:right-[60px]">
            <Image
              src={shadow}
              alt="shadow"
              width={50}
              height={16}
              className="absolute z-10 top-[110px] sm:top-[150px] left-[110px] sm:left-[210px] rotate-180"
            />
            <Image
              src={front_image}
              alt="عکس روی کتاب"
              width={1000}
              height={1000}
              className="absolute rotate-y-[-15deg] 
              shadow-[0px_0px_5px_rgba(0,0,0,0.08)] z-30 
              w-[80px] sm:w-[110.98px] h-[125px] sm:h-[167.25px]"
            />
            <div
              className={`absolute top-0 left-[140px] sm:left-[217px] 
              h-[128px] sm:h-[172px] w-[4px] sm:w-[7px] rotate-y-[18deg] z-50`}
              style={{ backgroundColor: dominant_color }}>
            </div>
          </div>

          {/* متن */}
          <div className='mt-[150px] p-2 sm:mt-[220px] flex flex-col gap-1 z-50 pr-2 sm:pr-3'>
            <h2 className='text-[#2F2F2F] text-[10px] md:text-[15px] sm:text-[10px] font-medium dark:text-gray-100 '>
              {title.slice(0, 24)} {title.length > 24 && '...'}
            </h2>
            {/* <h2 className='text-[#2F2F2F] text-[14px]  font-medium dark:text-gray-100 md:block hidden'>
              {title}
            </h2> */}
            <h2 className='text-[#979797] text-[9px] sm:text-[8px] dark:text-gray-400'>
              {province}
            </h2>
            <div className='flex items-center mt-2 sm:mt-3 gap-1 text-[#556B2F] dark:text-lime-400'>
              <h2 className='text-[12px] sm:text-[12px]'>
                {Number(sale_price).toLocaleString('fa-IR')}
              </h2>
              <h3 className='text-[10px] sm:text-[10px]'>تومان</h3>
            </div>
          </div>

        </div>
      </div>
    </Link>
  )
}

export default Card
