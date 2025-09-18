'use client'

import React, { useContext, useEffect, useState } from 'react'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { useRouter } from 'next/navigation'
import axios, { AxiosError } from 'axios'
import { AppContext, contextT } from '../../context/AppContext'
import BASE_URL from '@/const/config'
import Link from 'next/link'
import { Eye, EyeOff, Loader2, Pen } from 'lucide-react'

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import toPersianDigits from '@/toPersionDigit'
import toEnglishDigits from '@/toEnglishDigit'
import toast from 'react-hot-toast'

interface FormValues {
  first_name: string
  phone_number: string
  password: string
}

const validationSchema = Yup.object().shape({
  first_name: Yup.string()
    .required('نام الزامی است')
    .min(3, 'نام باید حداقل ۳ کاراکتر باشد')
    .max(20, 'نام نمی‌تواند بیشتر از ۲۰ کاراکتر باشد'),
  phone_number: Yup.string()
    .required('شماره تلفن الزامی است')
    .matches(/^(\+98|0)?9\d{9}$/, 'شماره تلفن نامعتبر است'),
  password: Yup.string()
    .required('رمز عبور الزامی است')
    .min(6, 'رمز عبور باید حداقل ۶ کاراکتر باشد')
})

function FormSection() {
  const [loading, setLoading] = useState(false)
  const [serverErrors, setServerErrors] = useState<string[]>([])
  const [showPassword, setShowPassword] = useState(false)
  const router = useRouter()
  const { setAccess, setUser } = useContext<contextT>(AppContext)
  const [page, setPage] = useState(1)
  const [otp, setOtp] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [timer, setTimer] = useState(120)

  useEffect(() => {
    if (page !== 2 || timer <= 0) return
    const timerInterval = setInterval(() => setTimer(prev => (prev > 0 ? prev - 1 : 0)), 1000)
    return () => clearInterval(timerInterval)
  }, [timer, page])

  const handleResend = async () => {
    try {
      setIsLoading(true)
      await axios.post(`${BASE_URL}/auth/signup/send-otp/`, formik.values)
      setTimer(120)
      toast.success("کد تایید دوباره ارسال شد.")
    } catch {
      toast.error("مشکلی در ارسال مجدد کد رخ داد.")
    } finally {
      setIsLoading(false)
    }
  }

  const formik = useFormik<FormValues>({
    initialValues: { first_name: '', phone_number: '', password: '' },
    validationSchema,
    onSubmit: async values => {
      setLoading(true)
      setServerErrors([])
      try {
        await axios.post(`${BASE_URL}/auth/signup/send-otp/`, values)
        setPage(2)
        setTimer(120)
      } catch (error) {
        const err = error as AxiosError<Record<string, string[]>>
        const errors = err.response?.data ?? {}
        const messages = Object.values(errors).flat()
        setServerErrors(messages)
      } finally {
        setLoading(false)
      }
    }
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (otp.length !== 4) {
      toast.error('کد تایید باید ۴ رقمی باشد.')
      return
    }

    setIsLoading(true)
    try {
      const { data } = await axios.post(`${BASE_URL}/auth/signup/verify-otp/`, {
        phone_number: formik.values.phone_number,
        otp
      })
      toast.success("ثبت‌نام با موفقیت انجام شد ✅")
      setAccess(data.access)
      localStorage.setItem('refresh', data.refresh)
      setUser(data.user)
      router.push('/')
    } catch {
      toast.error("کد تایید اشتباه است.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className='mt-20 flex flex-col items-center gap-20 justify-center bg-cream dark:bg-black w-full p-5'>


      <div className='flex flex-col items-center gap-3'>
        <h3 className='text-gray-500 font-extrabold'>خوش اومدی 👋</h3>
        <h1 className='text-center text-2xl font-bold text-black dark:text-white'>
          ثبت نام و ساخت حساب کاربری
        </h1>

      </div>
      {page === 1 ? (
        <>

          {/* فرم ثبت‌نام */}
          <form onSubmit={formik.handleSubmit} className='space-y-6 flex flex-col w-[100%] md:w-[30%]'>
            <div className='space-y-4'>

              {/* First Name */}
              <div className='flex flex-col space-y-1 rtl:text-right'>
                <Input
                  id="first_name"
                  placeholder="نام"
                  className={`rtl:text-xl ${formik.touched.first_name && formik.errors.first_name ? 'border-red-500' : ''}`}
                  {...formik.getFieldProps("first_name")}
                />
                {formik.touched.first_name && formik.errors.first_name && (
                  <p className='text-red-500 text-sm animate-fadeIn'>{formik.errors.first_name}</p>
                )}
              </div>

              {/* Phone Number */}
              <div className='flex flex-col space-y-1 rtl:text-right'>
                <Input
                  id="phone_number"
                  placeholder="شماره موبایل"
                  className={`rtl:text-xl ${formik.touched.phone_number && formik.errors.phone_number ? 'border-red-500' : ''}`}
                  value={toPersianDigits(formik.values.phone_number)}
                  onChange={(e) => formik.setFieldValue("phone_number", toEnglishDigits(e.target.value))}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.phone_number && formik.errors.phone_number && (
                  <p className='text-red-500 text-sm animate-fadeIn'>{formik.errors.phone_number}</p>
                )}
              </div>

              {/* Password */}
              <div className='flex flex-col space-y-1 rtl:text-right relative'>
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="رمز عبور"
                  className={`rtl:text-xl ${formik.touched.password && formik.errors.password ? 'border-red-500' : ''}`}
                  value={formik.values.password}
                  onChange={(e) => formik.setFieldValue("password", e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-2 text-gray-500 hover:text-green-1 dark:hover:text-white"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
                {formik.touched.password && formik.errors.password && (
                  <p className='text-red-500 text-sm animate-fadeIn'>{formik.errors.password}</p>
                )}
              </div>

              <Button type="submit" disabled={loading} className="w-full text-white bg-green-1 hover:opacity-90 transition rounded-full">
                {loading ? <Loader2 className="animate-spin" /> : "ادامه"}
              </Button>

              {/* Server Errors */}
              {serverErrors.length > 0 && (
                <div className="text-center text-sm text-red-500 space-y-1 animate-fadeIn">
                  {serverErrors.map((err, i) => <p key={i}>⚠️ {err}</p>)}
                </div>
              )}
            </div>
          </form>

          {/* لینک ورود */}
          <div className='flex flex-col justify-center items-center gap-3'>
            <div className='mt-6 text-center text-sm text-gray-600 dark:text-gray-400'>
              حساب کاربری دارید؟{' '}
              <Link
                href='/login'
                className='text-green-1 dark:text-green-1 font-medium underline-offset-4 hover:opacity-90'
              >
                ورود
              </Link>
            </div>
          </div>
        </>
      ) : (
        <form onSubmit={handleSubmit} className='space-y-6 flex flex-col w-[90%] md:w-[30%] justify-center items-center'>
          <h3 className='text-center font-medium text-gray-500 dark:text-gray-200'>
            کد چهاررقمی به شماره زیر ارسال شد.<br />کد دریافتی را وارد کنید.
          </h3>

          <button className='flex justify-center items-center gap-1 text-green-1' onClick={() => {
            setTimer(120)
            setPage(1)
          }}>
            <Pen size={15} />

            <h5>
              ویرایش {toPersianDigits(formik.values.phone_number)}
            </h5>
          </button>
          {/* ✅ OTP Input با shadcn */}
          <InputOTP maxLength={4} value={toPersianDigits(otp)} onChange={(value) => setOtp(toEnglishDigits(value))}>
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={0} />
            </InputOTPGroup>
          </InputOTP>

          <div className="text-center text-sm text-gray-500">
            {timer > 0 ? (
              ` ارسال مجدد کد پس از ${toPersianDigits(timer.toString())} ثانیه`
            ) : (
              <button type="button" onClick={handleResend} className="text-green-700 font-semibold hover:underline">
                ارسال مجدد کد
              </button>
            )}
          </div>

          <Button type="submit" className="w-full text-white bg-green-1 hover:opacity-90 transition rounded-full" disabled={isLoading}>
            {isLoading ? <Loader2 className="animate-spin" /> : "تایید و ادامه"}
          </Button>
        </form>
      )}
    </div>
  )
}

export default FormSection
