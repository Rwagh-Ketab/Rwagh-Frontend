'use client'

import { useContext } from 'react'
import axios from 'axios'
import Link from 'next/link'
import toast from 'react-hot-toast'
import BASE_URL from '@/const/config'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import toEnglishDigits from '@/toEnglishDigit'
import { invoice } from '../types/Invoices'
import { AppContext } from '@/context/AppContext'
import toPersianDigits from '@/toPersionDigit'
import { useRouter } from 'next/navigation'
import ShowUserdata_phonenumber_image_name from '../ui/showUserdata_phonenumber_image_name'
import DialogBuyer from './DialogBuyer'

export default function SellerInvoice({ data }: { data: invoice }) {
    const { access } = useContext(AppContext)
    const router = useRouter()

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
                    await axios.post(
                        `${BASE_URL}/payment/invoices/${data?.id}/action/`,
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
                    window.location.reload()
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

    const rejectInvoice = async () => {
        await axios.post(
            `${BASE_URL}/payment/invoices/${data?.id}/action/`,
            {
                action: 'reject',
                shipping_cost: 0
            },
            {
                headers: {
                    ...(access && { Authorization: `Bearer ${access}` }),
                },
            }
        ).then(({ data }) => {
            console.log(data);
            router.refresh()
        })
    }

    return (
        <div className=" relative max-w-2xl mx-auto m-4 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded shadow-md p-8 print:p-4 print:shadow-none print:border-none">
            <header className="mb-6 border-b pb-4 text-center">
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white">پیش‌فاکتور فروش</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">شماره: #{data?.id}</p>
            </header>

            <section className="mb-6 space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <div className='flex justify-between'>
                    {data &&
                        <ShowUserdata_phonenumber_image_name user={{ first_name: data.buyer.first_name, last_name: data.buyer.last_name, phone_number: data.buyer.phone_number, profile: 'https://api.rwagh.ir' + data.buyer.profile }} />}
                    <p className='flex items-center justify-center gap-1'><span>📦</span> <span className="font-semibold">{data?.status_display}</span></p>
                </div>
                <p>📍 آدرس: {data?.address_line}</p>
                <p>🏤 کدپستی: {data?.postal_code}</p>
                <p>🚚 هزینه ارسال: {toPersianDigits(String(data?.shipping_cost))} تومان</p>
                <p>💰 مبلغ کل: <strong className="text-[#00A693]">
                    {toPersianDigits(String(data?.total_price.toLocaleString()))} تومان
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

            {data?.status === 1 && (
                <div>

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


                    <button
                        onClick={rejectInvoice}
                        className="w-full py-3 bg-red-500 hover:bg-red-800 text-white font-medium rounded-md transition"
                    >
                        رد فاکتور
                    </button>
                </div>
            )}

            {data?.status == 6 &&
                <DialogBuyer buttonStyle='bg-green-1 hover:bg-green-1' content='درصورت ارسال درست کتاب ها میتوانید برام دریافت مبلغ کتاب روی این گزینه بزنید' endOfUrl={`/payment/invoices/${data.id}/send-books/`} title='تایید ارسال ضحیح کتاب' truePost='شما میتوانید برای دریافت' />
            }
        </div>

    )
}
