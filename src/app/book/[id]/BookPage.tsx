// app/book/BookPage.tsx
'use client'

import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import Properties from './Properties'
import Nav from './Nav'
import { AppContext } from '../../../context/AppContext'
import BASE_URL from '@/const/config'
import { Swiper, SwiperSlide } from 'swiper/react'
import Card from '../../../components/Home/slider/Card'
import { FreeMode } from 'swiper/modules'
import SwiperImage from '@/components/book_id/SwiperImage'
import Link from 'next/link'
import { Tbook } from '@/components/types/Book'
import { NextSeo } from 'next-seo'

export default function BookPage({ id }: { id: number }) {
  const [data, setData] = useState<Tbook>()
  const [loading, setLoading] = useState(true)
  const [relatedBook, setRelatedBook] = useState<Tbook[]>([])
  const { access } = useContext(AppContext)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios.get(`${BASE_URL}/bookcase/books/${id}`, {
          headers: {
            ...(access && { Authorization: `Bearer ${access}` })
          }
        })

        console.log(data);
        

        const relatedBookData = await axios.get(`${BASE_URL}/bookcase/books/${data.id}/related/`,
          { headers: { ...(access && { Authorization: `Bearer ${access}` }) } })

        setData(data)
        setRelatedBook(relatedBookData.data.results)
      } catch {
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [id, access])

  if (loading) return <SkeletonLoader />

  if (!data) return <div>کتاب پیدا نشد</div>

  // ایجاد خلاصه کوتاه برای متا تگ‌ها
  const shortDescription = data.description?.substring(0, 160) || `کتاب ${data.title} نوشته ${data.author} با قیمت ${Number(data.sale_price).toLocaleString('fa-IR')} تومان`;
  const canonicalUrl = `https://yourwebsite.com/book/${id}`;

  return (
    <>
      <NextSeo
        title={`${data.title} - ${data.author}`}
        description={shortDescription}
        canonical={canonicalUrl}
        openGraph={{
          type: 'book',
          url: canonicalUrl,
          title: data.title,
          description: shortDescription,
          images: data.front_image_details?.image ? [
            {
              url: data.front_image_details.image,
              width: 400,
              height: 600,
              alt: data.title,
            },
          ] : [],
          site_name: 'فروشگاه کتاب شما',
          book: {
            authors: [data.author],
            isbn: data.id.toString(),
            releaseDate: data.publish_year?.toString(),
            tags: [data.category_title, data.author],
          }
        }}
        twitter={{
          handle: '@handle',
          site: '@site',
          cardType: data.front_image_details?.image ? 'summary_large_image' : 'summary',
        }}
        additionalMetaTags={[
          {
            name: 'keywords',
            content: `کتاب, ${data.title}, ${data.author}, ${data.category_title}, کتاب دست دوم`,
          },
        ]}
      />

      <div className='md:pt-12 relative border-b dark:bg-black bg-cream dark:border-gray-600 border-gray-400 flex flex-col w-full gap-3 min-h-[1000px] p-4'>
        <div className='flex md:flex-row w-full md:gap-10 flex-col justify-center'>
          <div className='md:w-[40%] w-full'>
            <SwiperImage data={data} />
          </div>
          <div className='md:w-[40%]'>
            <div className='w-full p-3 flex flex-col sm:flex-row justify-between gap-4'>
              <div className='flex flex-col'>
                <h1 className='text-[18px] text-black dark:text-gray-300'>{data.title}</h1>
                <h3 className='text-[14px] text-gray-500 dark:text-gray-400'>{data.author}</h3>
              </div>
              <button className='text-[#00A693] text-xl/relaxed'>
                {Number(data.sale_price).toLocaleString('fa-IR')} تومان
              </button>
            </div>

            <Properties
              id_book={id}
              id_person={data.created_by.id}
              category={data.category_title}
              description={data.description}
              province={data.province}
              first_name={data.created_by.first_name}
              last_name={data.created_by.last_name}
              phone_number={data.created_by.phone_number}
              page_number={data.page_number}
              publisher_year={data.publish_year}
              publisher={data.publisher}
              real_price={data.real_price}
              translator={data.traslator}
              rwagh_booth={data.rwagh_booth}
            />
          </div>
        </div>
        <Nav id={id} in_invoice={data.in_invoice} isMine={data.is_mine} data={data} in_cart={data.in_cart} book_id={data.id} setData={setData} />

        {relatedBook.length ? (
          <div className='p-4 flex flex-col gap-0.5 h-[500px]'>
            <div className='flex items-center justify-between'>
              <h2 className='my-1 dark:text-gray-400 text-[#2b2a2a] text-[16px] font-bold'>
                دسته بندی مرتبط
              </h2>
              <Link
                href={`/search?category=${data.category}`}
                className='text-[#00A693] light:text-gray-600 text-[12px] cursor-pointer hover:text-blue-500 transition-all duration-200'
              >
                مشاهده‌همه {'>'}
              </Link>
            </div>
            <div className='w-full flex items-center justify-center'>
              <Swiper
                modules={[FreeMode]}
                freeMode={true}
                slidesPerView="auto"
                spaceBetween={0}
                className="!flex !p-0"
              >
                {relatedBook.map(book => (
                  <SwiperSlide
                    key={book.id}
                    className="!w-fit !m-0 !p-0"
                  >
                    <Card
                      id={book.id}
                      title={book.title}
                      front_image={book.front_image_details.image}
                      sale_price={book.sale_price}
                      author={book.author}
                      province={book.province}
                      dominant_color={book.dominant_color}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        ) : <div className="flex flex-col items-center justify-center gap-4 p-8 my-10 border border-dashed border-gray-400 dark:border-gray-600 rounded-2xl bg-gray-50 dark:bg-gray-800">
          <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 text-center">
            کتب بعدی توی این دسته‌بندی رو شما ایجاد کنید!
          </h3>
          <Link
            href="/post"
            className="px-6 py-2 rounded-xl bg-[#00A693] hover:bg-[#008c7d] text-white font-medium shadow-md transition-all duration-300"
          >
            📚 افزودن کتاب جدید
          </Link>
        </div>
        }
      </div>
    </>
  )
}


const SkeletonLoader = () => (
  <div className="flex flex-col gap-6 p-4 animate-pulse">

    {/* Image Skeleton */}
    <div className="w-full h-[300px] bg-gray-300 dark:bg-gray-700 rounded-xl" />

    {/* Title & Button Skeleton */}
    <div className="flex flex-col sm:flex-row justify-between gap-4">

      <div className="flex flex-col gap-2">
        <div className="w-[200px] h-[24px] bg-gray-300 dark:bg-gray-700 rounded" />
        <div className="w-[150px] h-[20px] bg-gray-300 dark:bg-gray-700 rounded" />
      </div>

      <div className="w-[100px] h-[40px] bg-gray-300 dark:bg-gray-700 rounded" />
    </div>

    {/* First Text Block Skeleton */}
    <div className="flex flex-col gap-2">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="w-full h-[20px] bg-gray-300 dark:bg-gray-700 rounded" />
      ))}
    </div>

    {/* Second Text Block Skeleton */}
    <div className="flex flex-col gap-2">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="w-full h-[20px] bg-gray-300 dark:bg-gray-700 rounded" />
      ))}
    </div>

    {/* Final Section Skeleton */}
    <div className="w-full h-[200px] bg-gray-300 dark:bg-gray-700 rounded-xl" />
  </div>
)