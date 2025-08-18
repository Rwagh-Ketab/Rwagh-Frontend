'use client'

import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import BASE_URL from '@/const/config'
import { Dialog_update } from '@/components/dashboard/Dialog_update'

import { Card, CardHeader, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import toPersianDigits from '@/toPersionDigit'

function Dashboard() {
  const { access } = useContext(AppContext)
  const [data, setData] = useState<{
    first_name: string
    last_name: string
    phone_number: string
  }>()
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    if (access) {
      const fetchData = async () => {
        try {
          const response = await axios.get(`${BASE_URL}/account/me/`, {
            headers: {
              ...(access && { Authorization: `Bearer ${access}` }),
              'Content-Type': 'application/json',
            },
          })
          setData(response.data)
        } catch {
          if (!localStorage.getItem('refresh')) router.push('/login')
        } finally {
          setLoading(false)
        }
      }

      fetchData()
    }
    else {
      router.push('/login')
    }
  }, [access])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-muted transition-colors">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <h2 className="text-xl font-bold text-foreground">در حال بارگذاری داشبورد...</h2>
          <p className="text-muted-foreground text-sm">لطفاً منتظر بمانید تا اطلاعات شما دریافت شود</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 transition-colors">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-foreground">داشبورد شما</h1>
          <p className="text-muted-foreground">خوش آمدید! اینجا اطلاعات حساب شما نمایش داده می‌شود.</p>
        </div>

        <Separator />

        {data && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-md transition duration-200 rounded">
              <CardHeader>
                <p className="text-sm text-muted-foreground font-medium">نام</p>
              </CardHeader>
              <CardContent className="text-foreground font-semibold">{data.first_name}</CardContent>
            </Card>

            <Card className="hover:shadow-md transition duration-200 rounded">
              <CardHeader>
                <p className="text-sm text-muted-foreground font-medium">نام خانوادگی</p>
              </CardHeader>
              <CardContent className="text-foreground font-semibold">{data.last_name}</CardContent>
            </Card>

            <Card className="hover:shadow-md transition duration-200 rounded">
              <CardHeader>
                <p className="text-sm text-muted-foreground font-medium">شماره تماس</p>
              </CardHeader>
              <CardContent className="text-foreground font-semibold">{toPersianDigits(data.phone_number)}</CardContent>
            </Card>

            <Link href="/dashboard/mybook">
              <Card className="cursor-pointer hover:shadow-md transition duration-200 rounded">
                <CardHeader>
                  <p className="text-sm text-muted-foreground font-medium">مشاهده کتاب های من</p>
                </CardHeader>
                <CardContent className="text-blue-600 dark:text-blue-400 font-semibold">
                  رفتن به کتاب‌ها →
                </CardContent>
              </Card>
            </Link>

            <Link href="/invoices">
              <Card className="cursor-pointer hover:shadow-md transition duration-200 rounded">
                <CardHeader>
                  <p className="text-sm text-muted-foreground font-medium">مشاهده فاکتورهای من</p>
                </CardHeader>
                <CardContent className="text-blue-600 dark:text-blue-400 font-semibold">
                  رفتن به فاکتورها →
                </CardContent>
              </Card>
            </Link>
          </div>
        )}

        <div className="pt-6">
          <Dialog_update
            first_name={data?.first_name}
            last_name={data?.last_name}
            setData={setData}
          />
        </div>
      </div>
    </div>
  )
}

export default Dashboard
