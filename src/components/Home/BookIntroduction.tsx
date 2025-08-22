import React from 'react'

import Image from 'next/image'
import { Article } from '../types/article'
import Link from 'next/link'
import formatDate from '@/lib/formatData'

function BookIntroduction({ data }: { data: Article[] }) {

    return (
        <div className='mb-130 md:mb-20 md:my-20'>
            <h1 className='text-[#000000] text-[22px] text-center'>معرفی کتاب از زبان ما</h1>

            <div className=' mt-5 md:mx-auto mx-2 flex flex-col md:flex-row h-[484px] gap-4 p-10'>
                <Link href={`/article/${data[0].id}`} className='md:w-[50%] relative shadow-xl rounded-4xl'>
                    <Image
                        src={data[0].cover}
                        alt="کتاب اول"
                        width={606}
                        height={484}
                        className="rounded-4xl w-[606px] md:h-[474px] h-[400px] object-cover shadow-2xl"
                    />
                    <div className='w-full absolute bottom-7 md:-bottom-10 flex justify-between items-center px-7'>
                        <h1 className='text-[#FFFFFF] text-[22px]'>{data[0].title}</h1>
                        <div className='flex text-[10px] text-[#222]'>
                            <h2>{data[0].author.first_name} {data[0].author.last_name}</h2>
                            <h3>{formatDate(data[0].created_at)}</h3>
                        </div>
                    </div>
                </Link>

                <div className='md:w-[50%] w-full grid grid-cols-2 gap-2 p-1'>
                    {data.map((article, index) => (
                        index != 0 &&
                        <Link
                            className='relative shadow-4xl rounded-4xl'
                            key={index}
                            href={`/article/${article.id}`}
                        >
                            <Image
                                src={article.cover}
                                alt={`introduction${index + 2}`}
                                width={300}  // smaller size for grid items
                                height={242}
                                className='rounded-4xl w-[264px] h-[229px] shadow-xl object-cover'
                            />

                            <div className='w-full absolute bottom-7 flex justify-between items-center md:px-7 px-3'>
                                <h1 className='text-[#FFFFFF] md:text-[18px] text-[10px]'>{article.title}</h1>
                                <h2 className='flex md:text-[12px] text-[10px] text-[#EDE7D1]'>
                                    {article.author.first_name} {article.author.last_name}
                                </h2>
                            </div>
                        </Link>

                    ))}
                </div>
            </div>
        </div>
    )
}

export default BookIntroduction
