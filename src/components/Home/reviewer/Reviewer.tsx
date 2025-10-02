import { reviewer } from '@/types/Home'
import { User } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

function Reviewer({ data }: { data: reviewer }) {
    return (
        <div className="flex flex-col h-[400px] relative items-center bg-transparent z-0 py-4">
            <div className='z-50'>
                {data.reviewer.profile ? <Image
                    src={data.reviewer.profile}
                    width={1000}
                    height={1000}
                    alt={`${data.reviewer.first_name} ${data.reviewer.last_name}`}
                    className='w-[81.1px] h-[81.1px] rounded-full transition-colors duration-300'
                /> :
                    <div className='p-2'>
                        <div className='p-3 bg-green-1 rounded-full'>
                            <User className='rounded-full transition-colors duration-300 text-white' size={40} />

                        </div>
                    </div>
                }
            </div>
            <div className='bg-[#9CA886] w-[109px] h-[109px] rounded-full absolute top-1 right-auto'></div>

            <div className='z-30 flex-1 w-full min-h-[243px] flex flex-col justify-center gap-4 relative asbolute top-[-40px] bg-white dark:bg-gray-800 rounded-4xl transition-colors duration-300'>
                <div className='flex flex-col gap-2 justify-center items-center mb-2'>
                    <h2 className='text-[#556B2F] dark:text-green-400 text-[16.78px] transition-colors duration-300 mt-5 md:mt-0'>
                        {data.reviewer.first_name} {data.reviewer.last_name}
                    </h2>
                </div>
                <p className='text-[13.99px] text-[#4E4E4E] dark:text-gray-300 text-center px-10 transition-colors duration-300'>
                    {data.review}
                </p>
            </div>
        </div>
    )
}

export default Reviewer
