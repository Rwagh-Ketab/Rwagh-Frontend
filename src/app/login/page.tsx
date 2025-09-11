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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Eye, EyeOff } from 'lucide-react'
import toPersianDigits from '@/toPersionDigit'
import toEnglishDigits from '@/toEnglishDigit'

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
  const { setAccess } = useContext(AppContext)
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
        const response = await axios.post(`${BASE_URL}/auth/login/`, values, {
          headers: { 'Content-Type': 'application/json' }
        })

        setAccess(response.data.access)
        localStorage.setItem('access', response.data.access)
        localStorage.setItem('refresh', response.data.refresh)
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
    <div className='min-h-screen flex items-center justify-center bg-cream dark:bg-black px-4'>
      <Card className='w-full max-w-md border-none bg-white dark:bg-gray-950'>
        <CardHeader>
          <CardTitle className='text-center text-2xl font-bold text-black dark:text-white'>
            ورود به حساب کاربری
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={formik.handleSubmit} className='space-y-6'>
            <div className='space-y-4'>

              {/* Phone Number Field */}
              <div className='flex flex-col space-y-1 rtl:text-right'>
                <Label htmlFor='phone_number' className='text-black dark:text-white'>
                  شماره تلفن
                </Label>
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
                <Label htmlFor='password' className='text-black dark:text-white'>
                  رمز عبور
                </Label>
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
                  className='absolute left-3 top-7 text-gray-500 hover:text-green-600 dark:hover:text-white'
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
                className='w-full text-white bg-[#00A693] hover:opacity-90 transition'
              >
                {loading ? 'در حال ورود...' : 'ورود به حساب'}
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
          <div className='mt-6 text-center text-sm text-gray-600 dark:text-gray-400'>
            حساب کاربری ندارید؟{' '}
            <a
              href='/signup'
              className='text-black dark:text-white font-medium underline underline-offset-4 hover:opacity-90'
            >
              ثبت‌نام کنید
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default FormSection
