import React from 'react'

import Image from 'next/image'
import { Article } from '../types/article'
import Link from 'next/link'

function BookIntroduction({ data }: { data: Article[] }) {

    return (
        <div className='mb-130 md:mb-20 md:my-20'>
            <h1 className='text-[#000000] text-[22px] text-center'>معرفی کتاب از زبان ما</h1>

            <div className=' mt-5 md:mx-auto mx-2 flex flex-col md:flex-row h-[484px] gap-4 p-10'>
                <Link href={`/article/${data[0].id}`} className='md:w-[50%] relative shadow-xl rounded-4xl overflow-hidden'>
                    <Image
                        src={data[0].cover}
                        alt="کتاب اول"
                        width={606}
                        height={484}
                        className="rounded-4xl w-[606px] md:h-[474px] h-[400px] object-cover shadow-2xl"
                    />

                    {/* لایه گرادیان پایین تصویر */}\
                    {/* متن روی گرادیان */}
                    <div className='w-full absolute bottom-4 flex justify-between items-center px-7'>
                        <h1 className='text-white text-[22px] font-bold drop-shadow-lg'>{data[0].title}</h1>
                        <div className='flex flex-col text-xs text-gray-200'>
                            <h2>{data[0].author.first_name} {data[0].author.last_name}</h2>
                            <h3>{new Date(data[0].created_at).toLocaleDateString('fa-IR')}</h3>
                        </div>
                    </div>
                </Link>

                <div className='md:w-[50%] w-full grid grid-cols-2 gap-2 p-1'>
                    {data.map((article, index) => (
                        index != 0 &&
                        <Link
                            className='relative shadow-4xl rounded-4xl overflow-hidden'
                            key={index}
                            href={`/article/${article.id}`}
                        >
                            <Image
                                src={article.cover}
                                alt={`introduction${index + 2}`}
                                width={300}
                                height={242}
                                className='rounded-4xl w-[264px] h-[229px] shadow-xl object-cover'
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                            <div className='w-full absolute bottom-3 flex justify-between items-center md:px-4 px-2'>
                                <h1 className='text-white md:text-[14px] text-[10px] font-medium drop-shadow'>
                                    {article.title}
                                </h1>
                                <h2 className='flex md:text-[12px] text-[10px] text-gray-200'>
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
