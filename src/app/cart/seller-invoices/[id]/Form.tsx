'use client'

import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { AppContext } from '../../../../context/AppContext'
import { toPersianNumber } from '@/convertNumberToPersion'
import Link from 'next/link'
import toast from 'react-hot-toast'
import BASE_URL from '@/const/config'
import EmptyComponent from '@/assets/Empty/Empty'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import toEnglishDigits from '@/toEnglishDigit'

interface Order {
    id: number
    total_price: number
    address: {
        address_line: string
        postal_code: string
    }
    buyer: {
        first_name: string
        last_name: string
    }
    shipping_cost: number
    status: number
    status_display: string
    cart: {
        items: {
            id: number
            book: {
                id: number
                title: string
                author: string
                sale_price: number
                front_image: string
            }
        }[]
    }
}

function Form({ id }: { id: number }) {
    const { access } = useContext(AppContext)
    const [data, setData] = useState<Order>()
    const [loading, setLoading] = useState(true)

    const formik = useFormik({
        initialValues: {
            shipping_cost: ''
        },
        validationSchema: Yup.object({
            shipping_cost: Yup.string().required('نباید این فیلد خالی باشید')
        }),
        onSubmit: (values) => {

            const finish_buy = async () => {
                try {
                    const res = await axios.post(
                        `${BASE_URL}/payment/invoices/${id}/action/`,
                        {
                            action: 'approve',
                            shipping_cost: values.shipping_cost,
                        },
                        {
                            headers: {
                                ...(access && { Authorization: `Bearer ${access}` }),
                            },
                        }
                    )
                    console.log('res is:::');

                    console.log(res)

                    setData((pre) =>
                        pre
                            ? {
                                ...pre,
                                status: 2,
                                status_display: 'تایید پیش فاکتور',
                                shipping_cost: Number(values.shipping_cost),
                                total_price: pre.total_price + Number(values.shipping_cost),
                            }
                            : pre
                    )

                } catch (err) {
                    console.error(err)
                    if (axios.isAxiosError(err) && err.response?.status == 409) {
                        const books = err.response.data.invoiced_books;
                        let invoiced_books_name = ''

                        for (let index = 0; index < books.length; index++) {
                            const element = books[index];

                            invoiced_books_name += element.title
                            if (index < books.length - 1)
                                invoiced_books_name += ','
                        }
                        console.log(invoiced_books_name);

                        toast.error(`کتاب  '${invoiced_books_name}'  قبلا رزرو شده است`, {
                            style: {
                                fontSize: '12px'
                            }
                        })
                    }
                }
            }
            finish_buy()
        }
    })

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get(`${BASE_URL}/payment/seller-invoices/${id}/`, {
                    headers: { ...(access && { Authorization: `Bearer ${access}` }) }
                })
                console.log(res.data);

                setData(res.data)
            } catch (err) {
                console.error(err)
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [access, id])


    if (loading) {
        return (
            <div className="max-w-4xl mx-auto p-4 space-y-4 animate-pulse">
                {[1, 2].map(i => (
                    <div
                        key={i}
                        className="flex gap-4 p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-md border dark:border-gray-700"
                    >
                        <div className="w-24 h-32 bg-gray-300 dark:bg-gray-700 rounded-lg" />
                        <div className="flex-1 space-y-3">
                            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-2/3" />
                            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/3" />
                            <div className="h-4 bg-gray-200 dark:bg-gray-500 rounded w-1/4" />
                        </div>
                    </div>
                ))}
            </div>
        )
    }

    if (!data) {
        return (

            <div className='w-full flex justify-center items-center'>
                <EmptyComponent />
            </div>
        )
    }

    return (
        <div className="max-w-2xl mx-auto bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg shadow-md p-8 print:p-4 print:shadow-none print:border-none">
            <header className="mb-6 border-b pb-4 text-center">
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white">پیش‌فاکتور فروش</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">شماره: #{data.id}</p>
            </header>

            <section className="mb-6 space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <p>🧍 خریدار: <strong>{data.buyer.first_name} {data.buyer.last_name}</strong></p>
                <p>📦 وضعیت فاکتور: <span className="font-semibold">{data.status_display}</span></p>
                <p>📍 آدرس: {data.address.address_line}</p>
                <p>🏤 کدپستی: {data.address.postal_code}</p>
                <p>🚚 هزینه ارسال: {toPersianNumber(data.shipping_cost)} تومان</p>
                <p>💰 مبلغ کل: <strong className="text-[#00A693]">
                    {toPersianNumber(data.total_price).toLocaleString()} تومان
                </strong>
                </p>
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

            {data.status === 1 && (
                <form onSubmit={formik.handleSubmit} className="mt-6 space-y-4 print:hidden">
                    <label htmlFor="shipping" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        هزینه حمل و نقل: (تومان)
                    </label>
                    <input
                        id="shipping_cost"
                        type="text"
                        inputMode="numeric"
                        value={formik.values.shipping_cost}
                        onChange={(e) => {
                            formik.setFieldValue('shipping_cost', toEnglishDigits(e.target.value))
                        }}
                        onBlur={formik.handleBlur}
                        className={`${formik.errors.shipping_cost && formik.touched.shipping_cost
                            ? 'border-red-600'
                            : 'border-gray-300'
                            } w-full p-2 border dark:border-gray-600 rounded-md dark:bg-gray-800 dark:text-white`}
                        placeholder="هزینه ارسال"
                    />
                    {formik.errors.shipping_cost && formik.touched.shipping_cost && (
                        <p className="text-red-600 text-sm mt-1">{formik.errors.shipping_cost}</p>
                    )}
                    <button
                        type="submit"
                        className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition"
                    >
                        تایید نهایی
                    </button>
                </form>
            )}
        </div>

    )
}

export default Form
