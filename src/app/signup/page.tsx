import Link from 'next/link'
import FormSection from './FormSection'
import type { Metadata } from 'next'
import { openGraphImage } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'ثبت‌نام',
  description: 'ایجاد حساب کاربری در رواق و شروع استفاده از خدمات ما.',
  keywords: ['ثبت‌نام', 'عضویت', 'ایجاد حساب', 'رواق', 'کاربر جدید'],
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://rwagh.ir/signup' },
  openGraph: {
    title: 'ثبت‌نام | رواق',
    description: 'حساب کاربری جدید خود را در رواق ایجاد کنید و به جامعه کتاب‌خوان‌ها بپیوندید.',
    url: 'https://rwagh.ir/signup',
    siteName: 'رواق',
    locale: 'fa_IR',
    type: 'website',
    images:[openGraphImage]
  }
}

export default function SignUp() {
  return (
    <div className=''>
      <FormSection />

      <div className='flex flex-col justify-center items-center gap-3 mb-5'>
        <div className='mt-6 text-center text-sm text-gray-600 dark:text-gray-400'>
          حساب کاربری دارید؟{' '}
          <Link
            href='/login'
            className='text-green-1 dark:text-green-1 font-medium underline-offset-4 hover:opacity-90'
          >
            وارد شوید
          </Link>
        </div>
        <div className='flex gap-1 text-[15px] text-gray-500'>
          <h4>برامی مشاهده</h4>
          <Link href='/rules' className='text-green-1 underline'>قوانین استفاده</Link>
          <h4>از رواق کلیک کنید.</h4>
        </div>
      </div>
    </div>
  )
}
