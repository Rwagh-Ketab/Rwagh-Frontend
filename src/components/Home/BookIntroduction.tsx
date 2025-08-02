import React from 'react'
import introducton1 from '../../assets/introduction/introduction1.jpg'
import introducton2 from '../../assets/introduction/introduction2.jpg'
import introducton3 from '../../assets/introduction/introduction3.jpg'
import introducton4 from '../../assets/introduction/introduction4.jpg'
import introducton5 from '../../assets/introduction/introduction5.jpg'
import Image from 'next/image'

function BookIntroduction() {
    const images = [introducton2, introducton3, introducton4, introducton5];

    return (
        <div className='mb-120 md:mb-10'>
            <h1 className='text-[#000000] text-[22px] text-center'>معرفی کتاب از زبان ما</h1>

            <div className=' mt-5 md:mx-auto mx-2 flex flex-col md:flex-row h-[484px] gap-4'>
                <div className='md:w-[50%] relative'>
                    <Image
                        src={introducton1}
                        alt='کتاب اول'
                        width={606}
                        height={484}
                        className='rounded-4xl shadow w-[606px] md:h-[474px] h-[400px]'
                    />
                    <div className='w-full absolute bottom-7 flex justify-between items-center px-7'>
                        <h1 className='text-[#FFFFFF] text-[22px]'>عنوان مقاله</h1>
                        <div className='flex text-[10px] text-[#222]'>
                            <h2>نام نویسنده مقاله|</h2>
                            <h3>مرداد ماه ۱۴۰۴</h3>
                        </div>
                    </div>
                </div>

                <div className='md:w-[50%] w-full grid grid-cols-2 gap-2'>
                    {images.map((imgSrc, index) => (
                        <div
                            className='relative'
                            key={index}
                        >
                            <Image
                                src={imgSrc}
                                alt={`introduction${index + 2}`}
                                width={300}  // smaller size for grid items
                                height={242}
                                className='rounded-4xl w-[264px] h-[229px] shadow'
                            />

                            <div className='w-full absolute bottom-7 flex justify-between items-center md:px-7 px-3'>
                                <h1 className='text-[#FFFFFF] md:text-[18px] text-[10px]'>عنوان مقاله</h1>
                                <h2 className='flex md:text-[12px] text-[10px] text-[#EDE7D1]'>
                                    نام نویسنده مقاله
                                </h2>
                            </div>
                        </div>

                    ))}
                </div>
            </div>
        </div>
    )
}

export default BookIntroduction
