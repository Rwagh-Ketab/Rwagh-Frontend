'use client'

import React, { Dispatch, SetStateAction, useContext, useState } from 'react'
import axios from 'axios'
import { toPersianNumber } from '@/convertNumberToPersion'
import Link from 'next/link'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import BASE_URL from '@/const/config'
import { invoice } from '../types/Invoices'
import { AppContext } from '@/context/AppContext'
import { ArrowRight } from 'lucide-react'
import { Button } from '../ui/button'

export default function BuyerInvoice({ data, setId }: { data: invoice, setId: Dispatch<SetStateAction<number>> }) {
    const { access } = useContext(AppContext)
    const [loadingButton, setLoadingButton] = useState(false)
    const router = useRouter()

    const pay = async () => {
        setLoadingButton(true)
        try {
            await axios.post(
                `${BASE_URL}/payment/invoices/${data.id}/pay/`,
                {},
                {
                    headers: {
                        ...(access && { Authorization: `Bearer ${access}` }),
                    },
                }
            )

            toast.success('پرداخت با موفقیت انجام شد')
            router.back()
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
                <p className="text-sm text-gray-600 dark:text-gray-400">شماره: #{data.id}</p>
            </header>

            <section className="mb-6 space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <p>🧍 خریدار: <strong>{data.buyer.first_name} {data.buyer.last_name}</strong></p>
                <p>📦 وضعیت فاکتور: <span className="font-semibold">{data.status_display}</span></p>
                <p>📍 آدرس: {data.address.address_line}</p>
                <p>🏤 کدپستی: {data.address.postal_code}</p>
                <p>💰 مبلغ کل: <strong className="text-[#00A693]">
                    {toPersianNumber(data.total_price).toLocaleString()} تومان
                </strong></p>
            </section>

            <Button variant={'link'} onClick={() => { setId(-1) }} className='absolute top-3 right-3'>
                برگشتن به صفحه فاکتورها <ArrowRight />
            </Button>


            <table className="w-full text-sm border-t border-gray-300 dark:border-gray-600">
                <thead>
                    <tr className="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white">
                        <th className="py-2 px-3 text-right font-medium border-b border-gray-300 dark:border-gray-700">کتاب</th>
                        <th className="py-2 px-3 text-right font-medium border-b border-gray-300 dark:border-gray-700">نویسنده</th>
                        <th className="py-2 px-3 text-right font-medium border-b border-gray-300 dark:border-gray-700">قیمت</th>
                    </tr>
                </thead>
                <tbody>
                    {data.cart.items.map(item => (
                        <tr key={item.id} className="border-b last:border-b-0 border-gray-200 dark:border-gray-700">
                            <td className="py-2 px-3 text-right">
                                <Link href={`/book/${item.id}`}>
                                    {item.book.title}
                                </Link>
                            </td>

                            <td className="py-2 px-3 text-right">
                                <Link href={`/book/${item.id}`}>
                                    {item.book.author}
                                </Link>
                            </td>

                            <td className="py-2 px-3 text-right">
                                {toPersianNumber(item.book.sale_price).toLocaleString()} تومان
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <button
                onClick={handle_click}
                className={`${loadingButton ? 'opacity-20' : ''} w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition`}
            >
                {data.status == 1 ? "باید صبر کنید تا فروشنده تایید کند" : data.status == 2 ? 'پرداخت مبلغ' : data.status == 3 ? 'فاکتور توسط فروشنده رد شده' : data.status == 4 ? "صبرکن تا کتابها به دستت برسه" : 'تحویل داده شده'}
            </button>
        </div>

    )
}
