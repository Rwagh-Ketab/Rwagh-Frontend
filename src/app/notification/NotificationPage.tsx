'use client'
import { notifications } from '@/types/notification'
// Metadata export is not supported on client components; using <Head> below
import Head from 'next/head'
import BASE_URL from '@/const/config'
import { AppContext } from '@/context/AppContext'
import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import Link from 'next/link'
import { Bell, CheckCircle2, Circle } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'



function NotificationPage() {
  const { access } = useContext(AppContext)
  const [data, setData] = useState<{ notificationData: notifications, loading: boolean, error: boolean }>({
    notificationData: [],
    loading: true,
    error: false
  })


  const fetchMarkNotification = async () => {
    await axios
      .post(`https://api.rwagh.ir/api/v1/notification/mark-as-read/`, {}, {
        headers: {
          Authorization: `Bearer ${access}`
        }
      })
  };


  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await axios.get(`${BASE_URL}/notification/notifications/`, {
          headers: {
            Authorization: `Bearer ${access}`
          }
        })
        setData(state => ({ ...state, notificationData: data, error: false }))
        console.log(data);

      } catch {
        setData(state => ({ ...state, error: true }))
      } finally {
        setData(state => ({ ...state, loading: false }))
      }
    }
    if (access) {
      fetch()
      fetchMarkNotification()
    }
  }, [access])


  if (data.error) return <h3 className="text-red-500 dark:text-red-400">❌ خطا در دریافت نوتیفیکیشن</h3>
  if (data.loading) {
    // تعداد اسکلت‌ها رو می‌تونید تغییر بدید (مثلا 3 یا 5)
    const skeletons = Array.from({ length: 3 })
    return (
      <div className="max-w-md mx-auto space-y-3">
        {skeletons.map((_, i) => (
          <Card key={i} className="p-4 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 min-h-[140px]">
            <div className="animate-pulse space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-5 h-5 rounded-full bg-gray-200 dark:bg-gray-700" />
                  <div className="h-3 w-24 rounded bg-gray-200 dark:bg-gray-700" />
                </div>
                <div className="w-4 h-4 rounded-full bg-gray-200 dark:bg-gray-700" />
              </div>
              <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-700" />
              <div className="h-3 w-3/4 rounded bg-gray-200 dark:bg-gray-700" />
              <div className="flex justify-between mt-2">
                <div className="h-3 w-1/3 rounded bg-gray-200 dark:bg-gray-700" />
                <div className="h-3 w-1/4 rounded bg-gray-200 dark:bg-gray-700" />
              </div>
            </div>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="max-w-md mx-auto space-y-3">
      <Head>
        <title>اعلان‌ها | رواق</title>
        <meta name="description" content="مشاهده اعلان‌های شما در رواق." />
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href="https://rwagh.ir/notification" />
      </Head>
      {data.notificationData.length === 0 ? (
        <Card className="p-4 text-center text-gray-500 dark:text-gray-400 dark:bg-gray-800">
          نوتیفیکیشنی وجود ندارد
        </Card>
      ) : (
        data.notificationData.map((notif) => (
          <Card
            key={notif.id}
            className={`transition-all hover:shadow-md 
              ${notif.is_read ? 'bg-white dark:bg-gray-900' : 'bg-blue-50 dark:bg-gray-800'}
              border border-gray-200 dark:border-gray-700`}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="flex items-center space-x-2">
                <Bell className="w-4 h-4 text-blue-500 dark:text-blue-400" />
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {notif.type == "invoice_seller"
                    ? "خریدار"
                    : notif.type == "invoice_buyer"
                      ? "فروشنده"
                      : "کتاب"}
                </span>
              </div>
              {notif.is_read ? (
                <CheckCircle2 className="w-4 h-4 text-green-1" />
              ) : (
                <Circle className="w-3 h-3 text-blue-600 dark:text-blue-400 fill-blue-600 dark:fill-blue-400" />
              )}
            </CardHeader>
            <CardContent>
              {notif.link ?
                <Link
                  href={
                    notif.link
                  }>
                  <p className="text-gray-800 dark:text-gray-200">{notif.message}</p>
                  <div className="flex justify-between mt-2 text-xs text-gray-400 dark:text-gray-500">
                    <span>{new Date(notif.created_at).toLocaleString('fa-IR')}</span>
                  </div>
                </Link> :
                <div>
                  <p className="text-gray-800 dark:text-gray-200">{notif.message}</p>
                  <div className="flex justify-between mt-2 text-xs text-gray-400 dark:text-gray-500">
                    <span>{new Date(notif.created_at).toLocaleString('fa-IR')}</span>
                  </div>
                </div>}
            </CardContent>
          </Card>
        ))
      )
      }
    </div >
  )
}

export default NotificationPage
