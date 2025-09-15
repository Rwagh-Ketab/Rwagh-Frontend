import './signUpCss.css'
import FormSection from './FormSection'
import TextSection from './TextSection'
import type { Metadata } from 'next'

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
    type: 'website'
  }
}

export default function SignUp () {
  return (
    <div className='p-8 gap-5 mx-auto md:mx-5 lg:mx-40 mb-20 '>
      <TextSection />
      <FormSection />
    </div>
  )
}
