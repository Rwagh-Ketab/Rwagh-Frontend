import { reviewer } from '@/components/types/Home'
import React from 'react'

function Reviewer({ data }: { data: reviewer }) {
    return (
        <div className=' w-full h-[243px] flex flex-col justify-center items-center bg-white relative gap-4 z-30'>
            <h2 className='text-[#556B2F] text-[16.78px] mb-2'>
                {data.reviewer.first_name} {data.reviewer.last_name}
            </h2>
            <p className='text-[13.99px] text-[#4E4E4E] text-center px-10'>
                {data.review}
            </p>
        </div>
    )
}

export default Reviewer
