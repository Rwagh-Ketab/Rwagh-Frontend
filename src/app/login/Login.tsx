'use client'

import React, { useContext, useState } from 'react'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { AppContext } from '../../context/AppContext'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import BASE_URL from '../../const/config'

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Eye, EyeOff } from 'lucide-react'
import toPersianDigits from '@/toPersionDigit'
import toEnglishDigits from '@/toEnglishDigit'
import Link from 'next/link'

interface FormValues {
  phone_number: string
  password: string
}

const validationSchema = Yup.object().shape({
  phone_number: Yup.string()
    .required('شماره تلفن الزامی است')
    .matches(/^(\+98|0)?9\d{9}$/, 'شماره تلفن نامعتبر است'),
  password: Yup.string()
    .required('رمز عبور الزامی است')
    .min(6, 'رمز عبور باید حداقل ۶ کاراکتر باشد')
})

function FormSection() {
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const { setAccess, setUser } = useContext(AppContext)
  const router = useRouter()

  const formik = useFormik<FormValues>({
    initialValues: {
      phone_number: '',
      password: ''
    },
    validationSchema,
    onSubmit: async values => {
      setLoading(true)
      setError(false)

      console.log(values);


      try {
        const { data } = await axios.post(`${BASE_URL}/auth/login/`, values, {
          headers: { 'Content-Type': 'application/json' }
        })

        setAccess(data.access)
        localStorage.setItem('refresh', data.refresh)
        setUser(data.user)
        router.push('/')
      } catch (error) {
        setError(true)
        console.log(error);
      } finally {
        setLoading(false)
      }
    }
  })

  return (
    <div className='mt-20 flex flex-col items-center gap-30 justify-center bg-cream dark:bg-black w-full'>
      <div className='flex flex-col justify-center items-center gap-3'>
        <h3 className='text-gray-500'>
          خوش برگشتی:)
        </h3>
        <h1 className='text-center text-2xl font-bold text-black dark:text-white'>
          ورود به حساب کاربری
        </h1>
      </div>
      <form onSubmit={formik.handleSubmit} className='space-y-6 flex flex-col w-[90%] md:w-[30%]'>
        <div className='space-y-4'>

          {/* Phone Number Field */}
          <div className='flex flex-col space-y-1 rtl:text-right'>

            <Input
              id='phone_number'
              type='text'
              placeholder='شماره موبایل'
              className={`rtl:text-xl ${formik.touched.phone_number && formik.errors.phone_number ? 'border-red-500' : ''}`}
              onChange={(e) => {
                const englishValue = toEnglishDigits(e.target.value)
                formik.setFieldValue('phone_number', englishValue)
              }}
              onBlur={formik.handleBlur}
              value={toPersianDigits(formik.values.phone_number)}
            />
            {formik.touched.phone_number && formik.errors.phone_number && (
              <p className='text-red-500 text-sm animate-fadeIn'>
                {formik.errors.phone_number}
              </p>
            )}
          </div>

          {/* Password Field */}
          <div className='flex flex-col space-y-1 rtl:text-right relative'>
            <Input
              id='password'
              type={showPassword ? 'text' : 'password'}
              placeholder='رمز عبور'
              className={`rtl:text-xl ${formik.touched.password && formik.errors.password ? 'border-red-500' : ''}`}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={toPersianDigits(formik.values.password)}
            />
            <button
              type='button'
              onClick={() => setShowPassword(!showPassword)}
              className='absolute left-3 top-2 text-gray-500 hover:text-green-1 dark:hover:text-white'
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>

            {formik.touched.password && formik.errors.password && (
              <p className='text-red-500 text-sm animate-fadeIn'>
                {formik.errors.password}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <Button
            type='submit'
            disabled={loading}
            className='w-full text-white bg-green-1 hover:opacity-90 transition rounded-full'
          >
            {loading ? 'در حال ورود...' : 'ادامه'}
          </Button>

          {/* Error Message */}
          {error && (
            <div className='text-center text-sm text-red-500 animate-pulse'>
              شماره تلفن یا رمز عبور اشتباه است
            </div>
          )}
        </div>
      </form>

      {/* Sign Up Link */}
      <div className='flex flex-col justify-center items-center gap-3 mb-5'>
        <div className='mt-6 text-center text-sm text-gray-600 dark:text-gray-400'>
          حساب کاربری ندارید؟{' '}
          <a
            href='/signup'
            className='text-green-1 dark:text-green-1 font-medium underline-offset-4 hover:opacity-90'
          >
            ثبت‌نام کنید
          </a>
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

export default FormSection
