import React from 'react'
import Image from 'next/image'
import { Article } from '../types/article'
import Link from 'next/link'
import { LogIn } from 'lucide-react'

function BookIntroduction({ data }: { data: Article[] }) {
  return (
    <div className="mb-10 md:mb-20 md:my-20" id="introduction">
      <Link href={'/article'} className='dark:text-gray-300 text-[#000000] text-[20px] md:text-[22px] font-bold text-center flex mx-auto w-full justify-center items-center gap-1'>
        <LogIn size={20} className="text-gray-500 dark:text-gray-400" />
        <h1>
          معرفی کتاب از زبان ما
        </h1>
      </Link>

      <div className="mt-6 md:mx-auto mx-2 flex flex-col md:flex-row gap-6">
        {/* کتاب اول */}
        <Link
          href={`/article/${data[0].id}`}
          className="md:w-[50%] w-full relative shadow-xl rounded-3xl overflow-hidden"
        >
          <Image
            src={data[0].cover}
            alt="کتاب اول"
            width={606}
            height={404}
            className="rounded-3xl object-cover w-full h-[300px] sm:h-[300px] md:h-[484px]"
          />

          {/* لایه گرادیان پایین تصویر */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

          {/* متن روی گرادیان */}
          <div className="w-full absolute bottom-4 flex justify-between items-center px-4 md:px-7">
            <h1 className="text-white text-[16px] sm:text-[18px] md:text-[22px] font-bold drop-shadow-lg line-clamp-2">
              {data[0].title}
            </h1>
            <div className="flex flex-col text-[10px] sm:text-xs text-gray-200 text-right">
              <h2>
                {data[0].author.first_name} {data[0].author.last_name}
              </h2>
              <h3>{new Date(data[0].created_at).toLocaleDateString('fa-IR')}</h3>
            </div>
          </div>
        </Link>

        {/* کتاب‌های بعدی */}
        <div className="md:w-[50%] w-full grid grid-cols-2 gap-3">
          {data.map(
            (article, index) =>
              index !== 0 && (
                <Link
                  className="relative shadow-md rounded-2xl overflow-hidden"
                  key={index}
                  href={`/article/${article.id}`}
                >
                  <Image
                    src={article.cover}
                    alt={`introduction${index + 2}`}
                    width={300}
                    height={242}
                    className="rounded-2xl w-full h-[200px] sm:h-[180px] md:h-[229px] object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                  <div className="w-full absolute bottom-2 md:bottom-3 flex justify-between items-center px-2 md:px-4">
                    <h1 className="text-white text-[10px] sm:text-[12px] md:text-[14px] font-medium drop-shadow line-clamp-2">
                      {article.title}
                    </h1>
                    <h2 className="flex text-[9px] sm:text-[11px] md:text-[12px] text-gray-200">
                      {article.author.first_name} {article.author.last_name}
                    </h2>
                  </div>
                </Link>
              )
          )}
        </div>
      </div>
    </div>
  )
}

export default BookIntroduction
