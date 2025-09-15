'use client'
import React from 'react'
import { FaTelegram } from 'react-icons/fa'
import {
  ArrowUp,
  ArrowUp01,
  ArrowUpAZ,
  ArrowUpCircle,
  ArrowUpDownIcon,
  ArrowUpFromDot,
  ArrowUpFromDotIcon,
  ArrowUpToLine,
  Instagram,
  Mail,
  Phone,
  Send
} from 'lucide-react'
import LOGO from '../../../assets/logo.png'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Footer () {
  return (
    <footer className='w-full min-h-[278px] bg-[#556B2F] relative md:mt-24 mt-[700px]'>
      <div className=' absolute bottom-10 opacity-70 flex justify-center w-full flex justify-center items-center gap-3'>
        <Button
          size={'icon'}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className='border-1 border-[#FFFFFF]'
        >
          <ArrowUpFromDotIcon className='text-[#FFFFFF] dark:text-black'/>
        </Button>
        <h1 className='text-[14px] text-[#FFFFFF]'>
          تمامی حقوق مادی و معنوی برای رواق محفوظ است
        </h1>
      </div>
      <div className='w-full flex justify-center absolute bottom-[100px] z-10'>
        <div className='grid md:grid-cols-5 md:gap-0 m-1 md:m-0 gap-10 grid-cols-1 md:min-w-0 min-w-full md:max-w-[1150px] min-h-[249px] bg-white p-10 border rounded-2xl shadow dark:bg-gray-800 dark:border-gray-700'>
          {/*first item*/}
          <div className='flex flex-col gap-4'>
            <div className='flex items-center gap-1'>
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
            <div className='flex items-center gap-1'>
              <Mail className='text-[#23404C] dark:text-gray-300' size={18} />
              <h3 className='text-[#23404C] dark:text-gray-300'>
                info@rwaq.com
              </h3>
            </div>
          </div>

          {/*second item*/}
          <div className='flex flex-col gap-4'>
            <Link
              href={'/about'}
              className='text-[#23404C] dark:text-gray-300 text-[16px]'
            >
              درباره ما
            </Link>
            <Link
              href={'/contact'}
              className='text-[#23404C] dark:text-gray-300 text-[16px]'
            >
              تماس با ما
            </Link>
            <Link
              href={'/'}
              className='text-[#23404C] dark:text-gray-300 text-[16px]'
            >
              محصولات
            </Link>
            <Link
              href={'/article'}
              className='text-[#23404C] dark:text-gray-300 text-[16px]'
            >
              مقالات
            </Link>
          </div>

          <div className='flex flex-col gap-4'>
            <h3 className='text-[#23404C] dark:text-gray-300 text-[16px]'>
              گالری
            </h3>
            <h3 className='text-[#23404C] dark:text-gray-300 text-[16px]'>
              ویدیو
            </h3>
            <h3 className='text-[#23404C] dark:text-gray-300 text-[16px]'>
              قوانین و مقررات
            </h3>
            <h3 className='text-[#23404C] dark:text-gray-300 text-[16px]'>
              سوالات متداول
            </h3>
          </div>

          <div className='flex flex-col gap-4'>
            <h3 className='text-[#23404C] dark:text-gray-300 text-[16px]'>
              شبکه های اجتماعی
            </h3>
            <div className='flex gap-4'>
              <Link
                href='mailto:m.hassani4951383@gmail.com'
                className='w-[36px] h-[36px] border border-gray-400 dark:border-gray-500 flex justify-center items-center rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors'
              >
                <Mail size={18} className='text-gray-600 dark:text-gray-300' />
              </Link>
              <Link
                href='https://t.me/mahdihassanie'
                className='w-[36px] h-[36px] border border-gray-400 dark:border-gray-500 flex justify-center items-center rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors'
              >
                <FaTelegram
                  size={18}
                  className='text-gray-600 dark:text-gray-300'
                />
              </Link>

              <Link
                referrerpolicy='origin'
                target='_blank'
                href='https://trustseal.enamad.ir/?id=648131&Code=qs011ITpFxMt7tJkyDMxaPcZKmKfPVWb'
              >
                <Image
                  width={50}
                  height={50}
                  referrerpolicy='origin'
                  src='https://trustseal.enamad.ir/logo.aspx?id=648131&Code=qs011ITpFxMt7tJkyDMxaPcZKmKfPVWb'
                  alt=''
                  style='cursor:pointer'
                  code='qs011ITpFxMt7tJkyDMxaPcZKmKfPVWb'
                />
              </Link>
            </div>
          </div>

          <div className='flex flex-col gap-4'>
            <h3 className='text-[#23404C] dark:text-gray-300 text-[16px]'>
              عضویت در خبرنامه
            </h3>

            <div className='relative border border-gray-300 dark:border-gray-600 rounded-lg w-full pl-10 py-2 bg-white dark:bg-gray-700'>
              <input
                type='text'
                placeholder='ایمیل خود را وارد کنید ...'
                className='text-[10.5px] outline-none text-gray-600 dark:text-gray-300 dark:placeholder-gray-400 pr-2 w-full bg-transparent'
              />
              <div className='absolute top-3 left-2'>
                <Send size={18} className='text-gray-500 dark:text-gray-400' />
              </div>
            </div>
          </div>
        </div>
      </div>

      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <ArrowUpCircle />
      </button>
    </footer>
  )
}
