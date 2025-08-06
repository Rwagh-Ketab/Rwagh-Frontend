import { reviewer } from '@/components/types/Home'
import Image from 'next/image'
import React from 'react'

function Reviewer({ data }: { data: reviewer }) {
    return (
        <div className=' w-full h-[243px] flex flex-col justify-center bg-white relative gap-4 z-30'>
            <div className='flex gap-2 justify-center items-center mb-2 flex-col'>
                <Image src={data.reviewer.profile} width={1000} height={1000} alt='' className='w-10 h-10 rounded-full border-2 border-[#556B2F]' />
                <h2 className='text-[#556B2F] text-[16.78px]'>
                    {data.reviewer.first_name} {data.reviewer.last_name}
                </h2>
            </div>
            <p className='text-[13.99px] text-[#4E4E4E] text-center px-10'>
                {data.review}
            </p>
        </div>
    )
}

export default Reviewer
