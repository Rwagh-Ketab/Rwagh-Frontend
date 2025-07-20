

'use client'
import React from 'react'
import {
  FaGithub,
  FaTelegram,
  FaInstagram,
  FaPhone,
  FaMapMarkerAlt
} from 'react-icons/fa'
import Link from 'next/link'

export default function Footer () {
  return (
    <footer className='w-full border-t border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900'>
      <div className='max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 md:text-xl gap-10'>
        {/* درباره ما */}
        <div className='space-y-3'>
          <h2 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>
            درباره ما
          </h2>
          <p className='flex items-center gap-2 text-gray-500 dark:text-gray-400'>
            <FaMapMarkerAlt /> تهران، خیابان فلان، پلاک ۱۲۳
          </p>
          <p className='flex items-center gap-2 text-gray-500 dark:text-gray-400'>
            <FaPhone /> ۰۲۱-۱۲۳۴۵۶۷۸
          </p>
          <div className='flex space-x-4'>
            <a
              href='https://github.com/'
              target='_blank'
              className='text-gray-500 hover:text-gray-800 dark:hover:text-white'
            >
              <FaGithub size={20} />
            </a>
            <a
              href='https://t.me/'
              target='_blank'
              className='text-gray-500 hover:text-gray-800 dark:hover:text-white'
            >
              <FaTelegram size={20} />
            </a>
            <a
              href='https://instagram.com/'
              target='_blank'
              className='text-gray-500 hover:text-gray-800 dark:hover:text-white'
            >
              <FaInstagram size={20} />
            </a>
          </div>
        </div>

        {/* لینک‌های مهم */}
        <div className='space-y-3'>
          <h2 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>
            لینک‌های سریع
          </h2>
          <ul className='space-y-2'>
            <li>
              <Link
                href='/'
                className='text-gray-500 hover:text-gray-800 dark:hover:text-white'
              >
                صفحه اصلی
              </Link>
            </li>
            <li>
              <Link
                href='/about'
                className='text-gray-500 hover:text-gray-800 dark:hover:text-white'
              >
                درباره ما
              </Link>
            </li>
            <li>
              <Link
                href='/contact'
                className='text-gray-500 hover:text-gray-800 dark:hover:text-white'
              >
                تماس با ما
              </Link>
            </li>
            <li>
              <Link
                href='/blog'
                className='text-gray-500 hover:text-gray-800 dark:hover:text-white'
              >
                مقالات
              </Link>
            </li>
            <li>
              <Link
                href='/faq'
                className='text-gray-500 hover:text-gray-800 dark:hover:text-white'
              >
                سوالات متداول
              </Link>
            </li>
          </ul>
        </div>

        {/* خدمات پرکاربرد */}
        <div className='space-y-3'>
          <h2 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>
            خدمات
          </h2>
          <ul className='space-y-2'>
            <li>
              <Link
                href='/pricing'
                className='text-gray-500 hover:text-gray-800 dark:hover:text-white'
              >
                تعرفه خدمات
              </Link>
            </li>
            <li>
              <Link
                href='/support'
                className='text-gray-500 hover:text-gray-800 dark:hover:text-white'
              >
                پشتیبانی
              </Link>
            </li>
            <li>
              <Link
                href='/terms'
                className='text-gray-500 hover:text-gray-800 dark:hover:text-white'
              >
                قوانین و مقررات
              </Link>
            </li>
            <li>
              <Link
                href='/careers'
                className='text-gray-500 hover:text-gray-800 dark:hover:text-white'
              >
                فرصت‌های شغلی
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className='border-t border-gray-300 dark:border-gray-700 text-center py-4 text-sm text-gray-500 dark:text-gray-400'>
        &copy; {new Date().getFullYear()} Mohammad | تمامی حقوق محفوظ است.
      </div>
    </footer>
  )
}