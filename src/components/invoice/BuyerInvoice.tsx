'use client'

import React, { useContext, useState } from 'react'
import axios from 'axios'
import Link from 'next/link'
import toast from 'react-hot-toast'
import BASE_URL from '@/const/config'
import { invoice } from '../types/Invoices'
import { AppContext } from '@/context/AppContext'
import toPersianDigits from '@/toPersionDigit'
import ShowUserdata_phonenumber_image_name from '../ui/showUserdata_phonenumber_image_name'
import DialogBuyer from './DialogBuyer'

export default function BuyerInvoice({ data }: { data: invoice | null }) {
    const { access } = useContext(AppContext)
    const [loadingButton, setLoadingButton] = useState(false)

    const pay = async () => {
        setLoadingButton(true)
        try {
            await axios.post(
                `${BASE_URL}/payment/test-pay/`,
                { invoice_id: data?.id },
                {
                    headers: {
                        ...(access && { Authorization: `Bearer ${access}` }),
                    },
                }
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
            console.log(err);
        } finally {
            setLoadingButton(false)
        }
    }


    const handle_click = async () => {
        switch (data?.status) {
            case 1:
                toast.success('باید صبرکنید تا فروشنده پیش فاکتور را تایید کند')
                break;

            case 2:
                await pay()
                break;

            case 3:
                toast.success('پیش فاکتور توسط فروشنده رد شده')
                break;

            case 4:
                toast.success('صبرکنید تا کتاب ها به دست شما برسد')
                break;

            default:
                break;
        }
    }
    return (
        <div className="relative max-w-2xl mx-auto bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg shadow p-8 print:p-4 print:shadow-none print:border-none">
            <header className="mb-6 border-b pb-4 text-center">
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white">پیش‌فاکتور فروش</h1>
                {data?.id &&
                    <p className="text-sm text-gray-600 dark:text-gray-400">شماره: #{toPersianDigits(data.id.toString())}</p>}
            </header>

            <section className="mb-6 space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <div className='flex justify-between items-center'>
                    {data &&
                        <ShowUserdata_phonenumber_image_name user={{ first_name: data.seller.first_name, last_name: data.seller.last_name, phone_number: data.seller.phone_number, profile: 'https://api.rwagh.ir' + data.seller.profile }} />}
                    <p>
                        <span className="font-semibold">{data?.status_display}</span>
                    </p>

                </div>

                {data?.postal_code && <p>🏤 کدپستی: {toPersianDigits(data.postal_code)}</p>}
                <p>🚚 هزینه ارسال: {toPersianDigits(String(data?.shipping_cost))} تومان</p>
                <p>💰 مبلغ کل: <strong className="text-green-1">
                    {toPersianDigits(String(data?.total_price.toLocaleString()))} تومان
                </strong></p>
                <p>📍 آدرس: {data?.address_line}</p>
            </section>


            <table className="w-full text-sm border-t border-gray-300 dark:border-gray-600">
                <thead>
                    <tr className="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white">
                        <th className="py-2 px-3 text-right font-medium border-b border-gray-300 dark:border-gray-700">کتاب</th>
                        <th className="py-2 px-3 text-right font-medium border-b border-gray-300 dark:border-gray-700">نویسنده</th>
                        <th className="py-2 px-3 text-right font-medium border-b border-gray-300 dark:border-gray-700">قیمت</th>
                    </tr>
                </thead>
                <tbody>
                    {data?.cart.items.map(item => (
                        <tr key={item.id} className="border-b last:border-b-0 border-gray-200 dark:border-gray-700">
                            <td className="py-2 px-3 text-right">
                                <Link href={`/book/${item.book.id}`}>
                                    {item.book.title}
                                </Link>
                            </td>

                            <td className="py-2 px-3 text-right">
                                <Link href={`/book/${item.id}`}>
                                    {item.book.author}
                                </Link>
                            </td>

                            <td className="py-2 px-3 text-right">
                                {toPersianDigits(String(item.book.sale_price)).toLocaleString()} تومان
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {data?.status != 4 &&
                <button
                    onClick={handle_click}
                    className={`${loadingButton ? 'opacity-20' : ''} w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition`}
                >
                    {data?.status == 1 ? "باید صبر کنید تا فروشنده تایید کند" : data?.status == 2 ? 'پرداخت مبلغ' : data?.status == 3 ? 'فاکتور توسط فروشنده رد شده' : data?.status == 4 ? "صبرکن تا کتابها به دستت برسه" : data?.status == 5 ? 'تحویل داده شده' : data?.status == 6 ? 'منقضی شده' : 'ارجاع به پشتیبانی'}
                </button>
            }

            {data?.status == 4 &&
                <div className='w-full flex justify-center items-center gap-2 p-2'>
                    <DialogBuyer
                        buttonStyle='bg-green-600 text-white hover:bg-green-700'
                        truePost='مبلغ با موفقیت برای فروشنده آزاد شد.'
                        content='این مرحله پس از دریافت کتاب‌ها انجام می‌شود. در صورتی که کتاب‌ها را صحیح و سالم تحویل گرفتید، تأیید کنید تا مبلغ برای فروشنده آزاد گردد.'
                        title='آزادسازی مبلغ برای فروشنده'
                        endOfUrl={`/payment/invoices/${data.id}/confirm-delivery/`}
                    />

                    <DialogBuyer
                        buttonStyle='text-red-600 bg-red-100 hover:bg-red-200'
                        truePost='در اسرع وقت جهت پیگیری با شما تماس گرفته خواهد شد.'
                        content='در صورت طولانی شدن زمان ارسال کتاب‌ها می‌توانید درخواست رسیدگی ثبت کنید. پس از ارجاع به پشتیبانی، طبق قوانین رواق، فاکتور بررسی شده و وضعیت فروشنده و خریدار رسیدگی می‌شود.'
                        title='ارجاع به پشتیبانی'
                        endOfUrl={`/payment/invoices/${data.id}/refer-to-support/`}
                    />
                </div>

            }
        </div>

    )
}
