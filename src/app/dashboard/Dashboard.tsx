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
import toast from 'react-hot-toast'
import { Button } from '@/components/ui/button'

function Dashboard() {
  const [data, setData] = useState<{
    first_name: string
    last_name: string
    phone_number: string
    address_line: string
    postal_code: string
  }>()
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const { setAccess, access } = useContext(AppContext)


  const logout = async () => {
    try {
      await axios.post(
        `${BASE_URL}/auth/logout/`,
        { refresh: localStorage.getItem("refresh") },
        {
          headers: {
            ...(access && { Authorization: `Bearer ${access}` }),
            "Content-Type": "application/json",
          },
        }
      );
      localStorage.removeItem("refresh");
      setAccess('');
      toast.success("!با موفقیت خارج شدید");
    } catch { }
  };

  useEffect(() => {
    if (access) {
      const fetchData = async () => {
        try {
          const { data } = await axios.get(`${BASE_URL}/account/me/`, {
            headers: {
              ...(access && { Authorization: `Bearer ${access}` }),
              'Content-Type': 'application/json',
            },
          })
          setData(data)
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
      <div className="flex items-center justify-center min-h-screen bg-cream dark:bg-black transition-colors">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <h2 className="text-xl font-bold text-foreground">در حال بارگذاری داشبورد...</h2>
          <p className="text-muted-foreground text-sm">لطفاً منتظر بمانید تا اطلاعات شما دریافت شود</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream dark:bg-black p-4 md:p-8 transition-colors">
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

            {data.address_line &&
              <Card className="hover:shadow-lg transition duration-200 rounded-2xl border border-muted">
                <CardHeader className="pb-2">
                  <div className="flex w-full justify-between items-center">
                    <p className="text-sm text-muted-foreground font-medium">آدرس</p>
                    {data.postal_code && <div className="flex gap-2 items-center text-sm">
                      <span className="text-muted-foreground">کد پستی:</span>
                      <span className="font-semibold text-foreground">{data.postal_code ? toPersianDigits(data.postal_code) : ''}</span>
                    </div>}
                  </div>
                </CardHeader>

                <CardContent>
                  <p className="text-foreground font-medium leading-relaxed">
                    {data.address_line}
                  </p>
                </CardContent>
              </Card>}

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

            <Link href="/post">
              <Card className="cursor-pointer hover:shadow-md transition duration-200 rounded">
                <CardHeader>
                  <p className="text-sm text-muted-foreground font-medium">اضافه کردن کتاب جدید</p>
                </CardHeader>
                <CardContent className="text-blue-600 dark:text-blue-400 font-semibold">
                  رفتن به صفحه اضافه کردن →
                </CardContent>
              </Card>
            </Link>

            <Dialog_update
              first_name={data?.first_name}
              last_name={data?.last_name}
              postal_code={data?.postal_code}
              address_line={data?.address_line}
              setData={setData}
            />

            <Button variant={'destructive'} onClick={logout}>
              خروج از حساب کاربری
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
