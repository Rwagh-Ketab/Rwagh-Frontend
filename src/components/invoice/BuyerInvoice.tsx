'use client'

import React, { useContext, useState, useMemo } from 'react'
import axios from 'axios'
import Link from 'next/link'
import toast from 'react-hot-toast'
import BASE_URL from '@/const/config'
import { invoice } from '../types/Invoices'
import { AppContext } from '@/context/AppContext'
import toPersianDigits from '@/toPersionDigit'
import ShowUserdata_phonenumber_image_name from '../ui/showUserdata_phonenumber_image_name'
import DialogBuyer from './DialogBuyer'
import { Loader2 } from 'lucide-react'

export default function BuyerInvoice({ data }: { data: invoice | null }) {
    const { access } = useContext(AppContext)
    const [loadingButton, setLoadingButton] = useState(false)

    const pay = async () => {
        setLoadingButton(true)
        try {
            await axios.post(
                `${BASE_URL}/payment/test-pay/`,
                { invoice_id: data?.id },
                { headers: { ...(access && { Authorization: `Bearer ${access}` }) } }
            )
            toast.success('پرداخت با موفقیت انجام شد')
            window.location.reload()


            // await axios.post(`${BASE_URL}/payment/create/`, {
            //     invoice_id: data?.id
            // }, { headers: { Authorization: `Bearer ${access}` } }).then(({ data }) => {
            //     console.log(data);
            //     router.push(data.payment_url)
            // })
        } catch (err) {
            console.error(err)
            toast.error('خطایی رخ داد، دوباره تلاش کنید')
        } finally {
            setLoadingButton(false)
        }
    }

    const handleClick = async () => {
        switch (data?.status) {
            case 1:
                toast('در انتظار تایید فروشنده', { icon: '⏳' })
                break
            case 2:
                await pay()
                break
            case 3:
                toast.error('پیش‌فاکتور رد شده است')
                break
            case 4:
                toast('در حال ارسال', { icon: '📦' })
                break
        }
    }

    const statusBadge = useMemo(() => {
        if (!data) return null
        const base =
            'inline-flex items-center rounded-full px-3 py-1 text-xs font-medium'
        switch (data.status) {
            case 1:
                return <span className={`${base} bg-gray-100 text-gray-700`}>در انتظار تایید</span>
            case 2:
                return <span className={`${base} bg-blue-100 text-blue-700`}>آماده پرداخت</span>
            case 3:
                return <span className={`${base} bg-red-100 text-red-700`}>رد شده</span>
            case 4:
                return <span className={`${base} bg-yellow-100 text-yellow-700`}>در حال ارسال</span>
            default:
                return <span className={`${base} bg-gray-200 text-gray-600`}>{data.status_display}</span>
        }
    }, [data])

    if (!data) {
        return (
            <div className="text-center py-10 text-gray-500 dark:text-gray-400">
                فاکتوری یافت نشد
            </div>
        )
    }

    return (
        <div className="relative max-w-2xl mx-auto bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg p-6 space-y-6">
            {/* Header */}
            <header className="text-center space-y-1">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">پیش‌فاکتور</h1>
                <p className="text-sm text-gray-500">
                    شماره: #{toPersianDigits(data.id.toString())}
                </p>
                {statusBadge}
            </header>

            {/* Seller Info */}
            <section className="flex justify-between items-center text-sm">
                <ShowUserdata_phonenumber_image_name
                    user={{
                        first_name: data.seller.first_name,
                        last_name: data.seller.last_name,
                        phone_number: data.seller.phone_number,
                        profile: 'https://api.rwagh.ir' + data.seller.profile,
                    }}
                />
            </section>

            {/* Invoice Details */}
            <section className="space-y-1 text-sm">
                {data.postal_code && <p>🏤 کد پستی: {toPersianDigits(data.postal_code)}</p>}
                <p>🚚 هزینه ارسال: {toPersianDigits(String(data.shipping_cost))} تومان</p>
                <p className="text-green-600 font-semibold">
                    💰 مبلغ کل: {toPersianDigits(data.total_price.toLocaleString())} تومان
                </p>
                <p>📍 آدرس: {data.address_line}</p>
            </section>

            {/* Cart Table */}
            <table className="w-full text-sm border-t border-gray-200 dark:border-gray-700">
                <thead>
                    <tr className="bg-gray-50 dark:bg-gray-800">
                        <th className="py-2 px-3 text-right">کتاب</th>
                        <th className="py-2 px-3 text-right">نویسنده</th>
                        <th className="py-2 px-3 text-right">قیمت</th>
                    </tr>
                </thead>
                <tbody>
                    {data.cart.items.map((item) => (
                        <tr key={item.id} className="border-b last:border-none border-gray-200 dark:border-gray-700">
                            <td className="py-2 px-3">
                                <Link href={`/book/${item.book.id}`} className="hover:underline">
                                    {item.book.title}
                                </Link>
                            </td>
                            <td className="py-2 px-3">{item.book.author}</td>
                            <td className="py-2 px-3">
                                {toPersianDigits(item.book.sale_price.toLocaleString())} تومان
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Action */}
            {data.status !== 5 ? (
                <button
                    onClick={handleClick}
                    disabled={loadingButton}
                    className="w-full py-3 flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition disabled:opacity-50"
                >
                    {loadingButton && <Loader2 className="animate-spin mr-2 h-5 w-5" />}
                    {data.status === 2 ? 'پرداخت' : data.status === 1 ? 'در انتظار تایید فروشنده' : data.status === 3 ? 'رد شده' : 'مشاهده وضعیت'}
                </button>
            ) : (
                <div className="flex gap-2">
                    <DialogBuyer
                        buttonStyle="bg-green-600 text-white hover:bg-green-700 flex-1"
                        truePost="مبلغ با موفقیت آزاد شد"
                        content="در صورت دریافت کتاب‌ها تایید کنید تا مبلغ برای فروشنده آزاد گردد."
                        title="تایید دریافت کتاب"
                        endOfUrl={`/payment/invoices/${data.id}/confirm-delivery/`}
                    />
                    <DialogBuyer
                        buttonStyle="bg-red-100 text-red-600 hover:bg-red-200 flex-1"
                        truePost="درخواست شما ثبت شد"
                        content="در صورت تاخیر در دریافت کتاب‌ها می‌توانید درخواست رسیدگی ثبت کنید."
                        title="ارجاع به پشتیبانی"
                        endOfUrl={`/payment/invoices/${data.id}/refer-to-support/`}
                    />
                </div>
            )}
        </div>
    )
}
