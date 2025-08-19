import { reviewer } from '@/components/types/Home'
import Image from 'next/image'
import React from 'react'

function Reviewer({ data }: { data: reviewer }) {
    return (
        <div className='w-full h-[243px] flex flex-col justify-center gap-4 relative z-30 
                        bg-white dark:bg-gray-800 transition-colors duration-300'>
            <div className='flex flex-col gap-2 justify-center items-center mb-2'>
                <Image
                    src={data.reviewer.profile}
                    width={1000}
                    height={1000}
                    alt={`${data.reviewer.first_name} ${data.reviewer.last_name}`}
                    className='w-10 h-10 rounded-full border-2 border-[#556B2F] dark:border-green-400 transition-colors duration-300'
                />
                <h2 className='text-[#556B2F] dark:text-green-400 text-[16.78px] transition-colors duration-300'>
                    {data.reviewer.first_name} {data.reviewer.last_name}
                </h2>
            </div>
            <p className='text-[13.99px] text-[#4E4E4E] dark:text-gray-300 text-center px-10 transition-colors duration-300'>
                {data.review}
            </p>
        </div>
    )
}

export default Reviewer
