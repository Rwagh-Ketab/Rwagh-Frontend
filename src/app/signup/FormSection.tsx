'use client'

import React, { useContext, useState } from 'react'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { useRouter } from 'next/navigation'
import axios, { AxiosError } from 'axios'
import { AppContext, contextT } from '../../context/AppContext'
import BASE_URL from '@/const/config'
import Link from 'next/link'
import { Eye, EyeOff } from 'lucide-react'

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import toPersianDigits from '@/toPersionDigit'
import toEnglishDigits from '@/toEnglishDigit'

interface FormValues {
  first_name: string
  last_name: string
  phone_number: string
  password: string
}

const validationSchema = Yup.object().shape({
  first_name: Yup.string()
    .required('نام الزامی است')
    .min(3, 'نام باید حداقل ۳ کاراکتر باشد')
    .max(20, 'نام نمی‌تواند بیشتر از ۲۰ کاراکتر باشد'),
  last_name: Yup.string()
    .required('نام خانوادگی الزامی است')
    .min(3, 'نام خانوادگی باید حداقل ۳ کاراکتر باشد')
    .max(20, 'نام خانوادگی نمی‌تواند بیشتر از ۲۰ کاراکتر باشد'),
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
  const { setAccess } = useContext<contextT>(AppContext)

  const formik = useFormik<FormValues>({
    initialValues: {
      first_name: '',
      last_name: '',
      phone_number: '',
      password: ''
    },
    validationSchema,
    onSubmit: async values => {
      setLoading(true)
      setServerErrors([])

      try {
        // Signup
        await axios.post(`${BASE_URL}/auth/signup/`, values)

        // Auto-login
        const loginRes = await axios.post(`${BASE_URL}/auth/login/`, {
          phone_number: values.phone_number,
          password: values.password
        })

        setAccess(loginRes.data.access)
        localStorage.setItem('access', loginRes.data.access)
        localStorage.setItem('refresh', loginRes.data.refresh)
        router.push('/')
      } catch (error) {
        const err = error as AxiosError<Record<string, string[]>>
        const messages: string[] = []

        const errors = err.response?.data
        for (const key in errors) {
          if (errors.hasOwnProperty(key)) {
            messages.push(...errors[key])
          }
        }

        setServerErrors(messages)
      } finally {
        setLoading(false)
      }
    }
  })

  return (
    <div className="flex items-center justify-center  bg-cream dark:bg-gray-950 px-4">
      <Card className="w-full max-w-md shadow-lg border border-gray-200 dark:border-gray-800 rounded-2xl bg-white dark:bg-gray-900">
        <CardContent className="p-6">
          <form onSubmit={formik.handleSubmit} className="space-y-6">
            {/* First Name */}
            <div className="flex flex-col space-y-1 rtl:text-right">
              <Label htmlFor="first_name" className="text-sm text-gray-600 dark:text-gray-300">
                نام
              </Label>
              <Input
                id="first_name"
                placeholder="نام"
                {...formik.getFieldProps("first_name")}
                className={`rtl:text-xl rounded-lg focus-visible:ring-2 focus-visible:ring-[#00A693] ${formik.touched.first_name && formik.errors.first_name ? "border-red-500" : ""}`}
              />
              {formik.touched.first_name && formik.errors.first_name && (
                <p className="text-red-500 text-xs">{formik.errors.first_name}</p>
              )}
            </div>

            {/* Last Name */}
            <div className="flex flex-col space-y-1 rtl:text-right">
              <Label htmlFor="last_name" className="text-sm text-gray-600 dark:text-gray-300">
                نام خانوادگی
              </Label>
              <Input
                id="last_name"
                placeholder="نام خانوادگی"
                {...formik.getFieldProps("last_name")}
                className={`rtl:text-xl rounded-lg focus-visible:ring-2 focus-visible:ring-[#00A693] ${formik.touched.last_name && formik.errors.last_name ? "border-red-500" : ""}`}
              />
              {formik.touched.last_name && formik.errors.last_name && (
                <p className="text-red-500 text-xs">{formik.errors.last_name}</p>
              )}
            </div>

            {/* Phone Number */}
            <div className="flex flex-col space-y-1 rtl:text-right">
              <Label htmlFor="phone_number" className="text-sm text-gray-600 dark:text-gray-300">
                شماره تلفن
              </Label>
              <Input
                id="phone_number"
                placeholder="09xxxxxxxxx"
                value={toPersianDigits(formik.values.phone_number)}
                onChange={(e) => {
                  const englishValue = toEnglishDigits(e.target.value)
                  formik.setFieldValue("phone_number", englishValue)
                }}
                onBlur={formik.handleBlur}
                className={`rtl:text-xl rounded-lg focus-visible:ring-2 focus-visible:ring-[#00A693] ${formik.touched.phone_number && formik.errors.phone_number ? "border-red-500" : ""}`}
              />
              {formik.touched.phone_number && formik.errors.phone_number && (
                <p className="text-red-500 text-xs">{formik.errors.phone_number}</p>
              )}
            </div>

            {/* Password */}
            <div className="flex flex-col space-y-1 rtl:text-right relative">
              <Label htmlFor="password" className="text-sm text-gray-600 dark:text-gray-300">
                رمز عبور
              </Label>
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••"
                value={toPersianDigits(formik.values.password)}
                onChange={(e) => formik.setFieldValue("password", e.target.value)}
                className={`rtl:text-xl pr-10 rounded-lg focus-visible:ring-2 focus-visible:ring-[#00A693] ${formik.touched.password && formik.errors.password ? "border-red-500" : ""}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-9 left-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
              {formik.touched.password && formik.errors.password && (
                <p className="text-red-500 text-xs">{formik.errors.password}</p>
              )}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full text-white font-medium rounded-xl py-3 bg-gradient-to-r from-[#00A693] to-[#00947c] hover:opacity-90 transition shadow-md"
            >
              {loading ? "در حال ثبت‌نام..." : "ثبت‌نام"}
            </Button>
          </form>

          {/* Server-side Errors */}
          {serverErrors.length > 0 && (
            <div className="mt-6 p-4 rounded-xl bg-red-100 dark:bg-red-800 text-sm space-y-1">
              {serverErrors.map((err, i) => (
                <p key={i} className="text-red-700 dark:text-red-100 flex items-center gap-2">
                  ⚠️ {err}
                </p>
              ))}
            </div>
          )}

          {/* Login Link */}
          <div className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
            حساب دارید؟{" "}
            <Link href="/login" className="text-[#00A693] font-semibold hover:underline">
              وارد شوید
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>

  )
}

export default FormSection
