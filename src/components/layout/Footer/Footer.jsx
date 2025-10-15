'use client'
import React from 'react'
import { ArrowUpFromDotIcon, Mail } from 'lucide-react'
import LOGO from '../../../assets/logo.png'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { FaTelegram, FaLinkedin, FaInstagram } from 'react-icons/fa'
import NewsletterForm from './NewsletterForm'
import AppLink from '@/lib/AppLink'
import { useRouter } from 'next/navigation'

export default function Footer () {
  const router = useRouter()
  return (
    <footer className='w-full bg-[#556B2F] relative mt-24 md:mt-32'>
      {/* بخش کپی رایت + دکمه برگشت به بالا */}
      <div className='absolute bottom-6 left-0 right-0 flex flex-col md:flex-row justify-center items-center gap-3 px-4 text-center'>
        <Button
          size={'icon'}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className='border border-[#FFFFFF] hover:bg-[#6b8e23] transition'
        >
          <ArrowUpFromDotIcon className='text-[#FFFFFF] dark:text-black' />
        </Button>
        <h5 className='text-[13px] md:text-[14px] text-[#FFFFFF] leading-relaxed'>
          تمامی حقوق مادی و معنوی برای رواق محفوظ است
        </h5>
      </div>

      {/* بخش اصلی فوتر */}
      <div className='w-full flex justify-center relative bottom-28 md:bottom-32'>
        <div className='flex-col flex justify-between md:flex-row gap-8 sm:gap-6 max-w-[1150px] w-full bg-white p-6 sm:p-10 border rounded-2xl shadow dark:bg-gray-800 dark:border-gray-700'>
          {/* لوگو و ایمیل */}
          <div className='flex flex-col gap-4 items-center sm:items-start'>
            <div className='flex items-center gap-2'>
              <Image
                alt='logo'
                src={LOGO}
                width={40}
                height={40}
                className='rounded-full'
              />
              <h3 className='text-[18px] text-[#23404C] dark:text-gray-300'>
                رواق
              </h3>
            </div>
            <div className='flex items-center gap-2'>
              <Mail className='text-[#23404C] dark:text-gray-300' size={18} />
              <h3 className='text-[#23404C] dark:text-gray-300 text-sm'>
                support@rwagh.ir
              </h3>
            </div>
          </div>

          {/* لینک‌های مهم */}
          <div className='flex w-full justify-around sm:justify-start sm:gap-16'>
            <div className='flex flex-col gap-3 text-center sm:text-left'>
              <Link
                href='/about'
                className='text-[#23404C] dark:text-gray-300 text-[15px]'
              >
                درباره ما
              </Link>
              <Link
                href='/contact'
                className='text-[#23404C] dark:text-gray-300 text-[15px]'
              >
                تماس با ما
              </Link>
              <Link
                href='/article'
                className='text-[#23404C] dark:text-gray-300 text-[15px]'
              >
                مقالات
              </Link>
            </div>

            <div className='flex flex-col gap-3 text-center sm:text-left'>
              <Link
                href='/'
                className='text-[#23404C] dark:text-gray-300 text-[15px]'
              >
                محصولات
              </Link>
              <Link
                href='/rules'
                className='text-[#23404C] dark:text-gray-300 text-[15px]'
              >
                قوانین و مقررات
              </Link>
              <Link
                href='/question'
                className='text-[#23404C] dark:text-gray-300 text-[15px]'
              >
                سوالات متداول
              </Link>
            </div>
          </div>

          {/* شبکه‌های اجتماعی */}
          <div className='flex flex-col gap-4 items-center sm:items-start'>
            <h3 className='text-[#23404C] dark:text-gray-300 text-[16px]'>
              شبکه‌های اجتماعی
            </h3>
            <div className='flex gap-4'>
              <AppLink
                appId={'x'}
                appLink={`tg://resolve?domain=Rwagh_Ketab`}
                appName='تلگرام'
                content={`شما در حال ارتباط با فردی با شناسه‌ی Rwagh_Ketab در تلگرام هستید.`}
                icon={<FaTelegram size={20} />}
              />

              <AppLink
                appId={'rwagh_ketab'}
                appLink={`instagram://user?username=rwagh_ketab`}
                appName='اینستاگرام'
                content={`شما در حال ارتباط با فردی با شناسه‌ی rwagh_ketab در اینستاگرام هستید.`}
                icon={<FaInstagram size={20} />}
              />
              <Button
                onClick={() => {
                  router.push(
                    'https://www.linkedin.com/company/%D8%B1%D9%88%D8%A7%D9%82/'
                  )
                }}
              >
                <FaLinkedin size={20} />
              </Button>
            </div>
          </div>

          {/* فرم خبرنامه و اینماد */}
          <div className='flex w-full flex-col gap-4 items-center sm:items-start'>
            <NewsletterForm />
            <div className='w-24'>
              <a
                referrerPolicy='origin'
                target='_blank'
                href='https://trustseal.enamad.ir/?id=648131&Code=qs011ITpFxMt7tJkyDMxaPcZKmKfPVWb'
              >
                <img
                  referrerPolicy='origin'
                  src='https://trustseal.enamad.ir/logo.aspx?id=648131&Code=qs011ITpFxMt7tJkyDMxaPcZKmKfPVWb'
                  alt='نماد تجارت الکترونیک'
                  className='cursor-pointer'
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
