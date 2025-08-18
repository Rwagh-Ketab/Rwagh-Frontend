import React from 'react'
import { Tbook } from '../types/Book'
import { Star } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

function Booster({ data }: { data: Tbook }) {
    return (
        <Link href={`/book/${data.id}`} className='w-[550px] relative h-[334px] flex ml-2 z-10'>
            <div className='absolute flex top-0 w-[550] h-[267px]  ' style={{ backgroundColor: data.complementary_color }}>
                <div className='w-[50%]'></div>
                <div className='w-[50%] flex flex-col gap-2 m-5 justify-start items-start '>
                    <div>
                        <h2 className='text-[16px] text-[#FFFFFF] '>{data.title}</h2>
                    </div>
                    <div>
                        <h3 className='text-[14px] text-[#EDE7D1]'>
                            {data.author}
                        </h3>
                    </div>
                    <div className='flex justify-center items-center gap-1'>
                        {new Array(5).fill(' ').map((_, index) => (
                            <Star key={index} size={12} color='#FFB716' fill='#FFB716' />
                        ))}
                    </div>
                    <p className='text-[#FAF9F6] text-[12px]'>
                        {data.description}
                    </p>
                    <h3 className='absolute top-[210px] left-[110px] text-[#000000] text-[12px] w-[100px] bg-[#FFFFFF] text-center p-2 px-4 rounded-[6px] shadow-2xl  '>سفارش کتاب</h3>
                </div>
            </div>

            <div className="perspective-[400px] absolute top-[40px] right-[50px] z-30 h-full">
                <Image
                    src={data.front_image_details.image}
                    alt="عکس روی کتاب"
                    width={10000}
                    height={10000}
                    className="rotate-y-[-15deg] h-[285px] w-[200px] shadow-[0px_0px_6.17px_rgba(0,0,0,0.09)]"
                />
                <div className={`h-[330px] rotate-y-[-40px] w-[10px] z-50 absolute top-[-11.2px] left-[200px]`} style={{ backgroundColor: data.dominant_color }}></div>
            </div>

        </Link>
    )
}

export default Booster