'use client'

import { useContext } from 'react'
import axios from 'axios'
import Link from 'next/link'
import toast from 'react-hot-toast'
import BASE_URL from '@/const/config'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import toEnglishDigits from '@/toEnglishDigit'
import { Book, invoice } from '../types/Invoices'
import { AppContext } from '@/context/AppContext'
import toPersianDigits from '@/toPersionDigit'
import { useRouter } from 'next/navigation'
import ShowUserdata_phonenumber_image_name from '../ui/showUserdata_phonenumber_image_name'
import DialogBuyer from './DialogBuyer'
import { Loader2 } from 'lucide-react'

export default function SellerInvoice({ data }: { data: invoice }) {
    const { access } = useContext(AppContext)
    const router = useRouter()

    const formik = useFormik({
        initialValues: {
            shipping_cost: ''
        },
        validationSchema: Yup.object({
            shipping_cost: Yup.string().required('هزینه ارسال الزامی است')
        }),
        onSubmit: async (values) => {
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
                toast.success('فاکتور تایید شد ✅')
                window.location.reload()
            } catch (err) {
                console.error(err)
                if (axios.isAxiosError(err) && err.response?.status === 409) {
                    const books = err.response.data.invoiced_books;
                    const invoiced_books_name = books.map((b: Book) => b.title).join(', ')
                    toast.error(`کتاب‌(ها): ${invoiced_books_name} قبلا رزرو شده‌اند`, {
                        style: { fontSize: '12px' },
                    })
                } else {
                    toast.error('خطایی رخ داد!')
                }
            }
        }
    })

    const rejectInvoice = async () => {
        try {
            await axios.post(
                `${BASE_URL}/payment/invoices/${data?.id}/action/`,
                {
                    action: 'reject',
                    shipping_cost: 0,
                },
                { headers: { ...(access && { Authorization: `Bearer ${access}` }) } }
            )
            toast.success('فاکتور رد شد ❌')
            router.refresh()
        } catch {
            toast.error('خطایی در رد فاکتور رخ داد')
        }
    }

    return (
        <div className="relative max-w-2xl mx-auto my-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg p-6 space-y-6">
            {/* Header */}
            <header className="text-center space-y-1 border-b pb-4">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">پیش‌فاکتور فروش</h1>
                <p className="text-gray-500 text-sm">شماره: #{toPersianDigits(data?.id.toString())}</p>
            </header>

            {/* Buyer Info */}
            <section className="flex justify-between items-center">
                <ShowUserdata_phonenumber_image_name
                    user={{
                        first_name: data.buyer.first_name,
                        last_name: data.buyer.last_name,
                        phone_number: data.buyer.phone_number,
                        profile: data.buyer.profile
                            ? `https://api.rwagh.ir${data.buyer.profile}`
                            : '/default-avatar.png',
                    }}
                />
                <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full">
                    📦 {data.status_display}
                </span>
            </section>

            {/* Invoice Details */}
            <section className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                <p>📍 آدرس: {data?.address_line}</p>
                <p>🏤 کد پستی: {data?.postal_code}</p>
                <p>🚚 هزینه ارسال: {toPersianDigits(String(data?.shipping_cost))} تومان</p>
                <p className="font-semibold text-green-600">
                    💰 مبلغ کل: {toPersianDigits(data.total_price.toLocaleString())} تومان
                </p>
            </section>

            {/* Cart Table */}
            <table className="w-full text-sm border-t border-gray-200 dark:border-gray-700">
                <thead>
                    <tr className="bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100">
                        <th className="py-2 px-3 text-right font-medium">کتاب</th>
                        <th className="py-2 px-3 text-right font-medium">نویسنده</th>
                        <th className="py-2 px-3 text-right font-medium">قیمت</th>
                    </tr>
                </thead>
                <tbody>
                    {data?.cart.items.map((item) => (
                        <tr
                            key={item.id}
                            className="border-b last:border-none border-gray-200 dark:border-gray-700"
                        >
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

            {/* Actions */}
            {data?.status === 1 && (
                <form onSubmit={formik.handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="shipping_cost" className="block text-sm font-medium">
                            هزینه حمل و نقل (تومان)
                        </label>
                        <input
                            id="shipping_cost"
                            type="text"
                            inputMode="numeric"
                            value={formik.values.shipping_cost}
                            onChange={(e) => formik.setFieldValue('shipping_cost', toEnglishDigits(e.target.value))}
                            onBlur={formik.handleBlur}
                            className={`w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white ${formik.errors.shipping_cost && formik.touched.shipping_cost
                                ? 'border-red-500'
                                : 'border-gray-300 dark:border-gray-600'
                                }`}
                            placeholder="مثال: 35000"
                        />
                        {formik.errors.shipping_cost && formik.touched.shipping_cost && (
                            <p className="text-red-600 text-sm mt-1">{formik.errors.shipping_cost}</p>
                        )}
                    </div>
                    <button
                        type="submit"
                        className="w-full flex items-center justify-center py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition"
                    >
                        {formik.isSubmitting && <Loader2 className="animate-spin mr-2 h-4 w-4" />}
                        تایید نهایی
                    </button>

                    <button
                        type="button"
                        onClick={rejectInvoice}
                        className="w-full py-3 bg-red-500 hover:bg-red-600 text-white font-medium rounded-xl transition"
                    >
                        رد فاکتور
                    </button>
                </form>
            )}

            {data?.status === 4 && (
                <DialogBuyer
                    buttonStyle="bg-green-600 text-white hover:bg-green-700"
                    content="در صورت ارسال صحیح کتاب‌ها می‌توانید مبلغ را آزاد کنید"
                    endOfUrl={`/payment/invoices/${data.id}/send-books/`}
                    title="تایید ارسال کتاب"
                    truePost="مبلغ با موفقیت آزاد شد"
                />
            )}
        </div>
    )
}
