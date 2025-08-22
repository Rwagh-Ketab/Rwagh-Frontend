import React from 'react'
import { Tbook } from '../types/Book'
import { Star } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

function Booster({ data }: { data: Tbook }) {
    return (
        <Link href={`/book/${data.id}`} className='md:w-[550px] w-[300px] relative h-[220px] md:h-[334px] flex ml-2 z-10'>
            <div className='absolute flex top-0 md:w-[550px] md:h-[267px] w-[300px] h-[200px]' style={{ backgroundColor: data.complementary_color }}>
                <div className='w-[50%]'></div>
                <div className='w-[50%] flex flex-col gap-2 m-5 justify-start items-start '>
                    <div>
                        <h2 className='md:text-[16px] text-[12px] text-[#FFFFFF] mt-2'>{data.title}</h2>
                    </div>
                    <div>
                        <h3 className='md:text-[14px] text-[10px] text-[#EDE7D1]'>
                            {data.author}
                        </h3>
                    </div>
                    <div className='flex justify-center items-center gap-1'>
                        {new Array(5).fill(' ').map((_, index) => (
                            <Star key={index} size={10} color='#FFB716' fill='#FFB716' />
                        ))}
                    </div>
                    <p className='text-[#FAF9F6] md:text-[12px] text-[10px]'>
                        {data.description}
                    </p>
                    <h3 className='absolute top-[210px] left-[110px] text-[#000000] text-[12px] w-[100px] bg-[#FFFFFF] text-center p-2 px-4 rounded-[6px] shadow-2xl  hidden md:flex'>سفارش کتاب</h3>
                </div>
            </div>

            <div className="md:perspective-[400px] perspective-[400px] absolute md:top-[40px] top-[30px] right-[20px] md:right-[50px] z-30 h-full">
                <Image
                    src={data.front_image_details.image}
                    alt="عکس روی کتاب"
                    width={10000}
                    height={10000}
                    className="md:rotate-y-[-15deg] rotate-y-[-20deg] md:h-[285px] md:w-[200px] w-[110px] h-[180px] shadow-[0px_0px_6.17px_rgba(0,0,0,0.09)]"
                />
                <div className={`md:h-[330px] h-[188px] -right-[3px] -top-[5px] w-[5px] rotate-y-[-40px] md:w-[10px] z-50 absolute md:top-[-11.2px] md:left-[200px]`} style={{ backgroundColor: data.dominant_color }}></div>
                <div className='bg-white md:w-[150px] md:h-[200px] blur-3xl absolute top-5 -z-10'></div>
            </div>

        </Link>
    )
}

export default Booster