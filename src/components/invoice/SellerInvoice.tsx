'use client'

import { useContext } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import BASE_URL from '@/const/config'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import toEnglishDigits from '@/toEnglishDigit'
import { Book, invoice } from '../types/Invoices'
import { AppContext } from '@/context/AppContext'
import toPersianDigits from '@/toPersionDigit'
import DialogBuyer from './DialogBuyer'
import { CheckCircle, Clock, HelpCircle, Loader2, Package, Truck, XCircle } from 'lucide-react'
import HistoryOfBuy from './HistoryOfBuy'

export default function SellerInvoice({ data }: { data: invoice }) {
    const { access } = useContext(AppContext)

    type Status =
        | "پیش فاکتور"
        | "در انتظار پرداخت"
        | "رد پیش فاکتور"
        | "پرداخت شده"
        | "ارسال شده"
        | "تحویل شده"
        | "منقضی شده"
        | "ارجاع به پشتیبانی";

    const statusSteps: { key: Status; icon: React.ReactNode }[] = [
        { key: "پیش فاکتور", icon: <Clock className="w-5 h-5" /> },
        { key: "در انتظار پرداخت", icon: <Clock className="w-5 h-5" /> },
        { key: "پرداخت شده", icon: <CheckCircle className="w-5 h-5" /> },
        { key: "ارسال شده", icon: <Truck className="w-5 h-5" /> },
        { key: "تحویل شده", icon: <Package className="w-5 h-5" /> },
        { key: "رد پیش فاکتور", icon: <XCircle className="w-5 h-5" /> },
        { key: "منقضی شده", icon: <XCircle className="w-5 h-5" /> },
        { key: "ارجاع به پشتیبانی", icon: <HelpCircle className="w-5 h-5" /> },
    ];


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
            window.location.reload()
        } catch {
            toast.error('خطایی در رد فاکتور رخ داد')
        }
    }

    return (
        <div className='flex flex-col max-w-2xl gap-2 mx-auto'>
            <div className="relative my-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg p-6 space-y-6">

                <header className='flex gap-1 w-full items-center justify-center'>
                    <span className=' text-center'>فاکتور شماره</span>
                    <span>{toPersianDigits(data.id.toString())}#</span>
                </header>



                <div className='w-full flex'>
                    <div className='w-1/2 text-[15px]'>
                        <span>فروشنده : </span>
                        <span className='font-bold'>{data.seller.first_name} {data.seller.last_name}</span>
                    </div>

                    <div className='w-1/2 text-[15px]'>
                        <span>خریدار : </span>
                        <span className='font-bold'>{data.buyer.first_name} {data.buyer.last_name}</span>
                    </div>
                </div>

                {data.address_line &&
                    <div className='w-full text-[14px]'>
                        <span >ادرس : </span>
                        <span>{data.address_line}</span>
                    </div>
                }

                {data.postal_code &&
                    <div className='w-full text-[14px]'>
                        <span>کدپستی : </span>
                        <span>{toPersianDigits(data.postal_code)}</span>
                    </div>
                }



                {data.cart.items.map((item, index) => (
                    <div className='w-full flex text-[14px]' key={index}>
                        <div className='w-1/2'>
                            <h4>{item.book.title}</h4>
                        </div>
                        <div className="w-1/2">
                            <span className='text-sm'>{Number(item.book.sale_price).toLocaleString('fa-IR')} تومان </span>
                        </div>
                    </div>
                ))}



                <div className='w-full flex text-[14px]' >
                    <div className='w-1/2'>
                        <h4>هزینه ارسال</h4>
                    </div>
                    <div className="w-1/2">
                        <span className='text-sm'>{data?.status == 1 ? '_' : `${Number(data.shipping_cost).toLocaleString('fa-IR')} تومان `}</span>
                    </div>
                </div>


                <div className='w-full flex text-[14px]' >
                    <div className='w-1/2'>
                        <h4>مبلغ کل</h4>
                    </div>
                    <div className="w-1/2">
                        <span className='text-sm'>{Number(data.total_price).toLocaleString('fa-IR')} تومان </span>
                    </div>
                </div>



                <div className='w-full flex text-[14px]' >
                    <div className='w-1/2'>
                        <h4>سهم فروشنده</h4>
                    </div>
                    <div className="w-1/2">
                        <span className='text-sm'>{Number(data.seller_share).toLocaleString('fa-IR')} تومان </span>
                    </div>
                </div>


                {/* روند معامله */}
                <div className="border rounded p-4  bg-white dark:bg-gray-800">
                    <h2 className="font-semibold mb-4">روند معامله</h2>
                    <div className="grid grid-cols-3 gap-2 md:flex ">
                        {statusSteps.map((step, idx) => {
                            const isActive = step.key === data.status_display;
                            return (
                                <div key={idx} className="flex flex-col items-center text-center w-full ">
                                    <div
                                        className={`flex items-center justify-center rounded-full w-10 h-10 mb-2 ${isActive ? "bg-green-1 text-white" : "bg-gray-200 text-gray-600 dark:bg-gray-900 "
                                            }`}
                                    >
                                        {step.icon}
                                    </div>
                                    <span className={`text-xs ${isActive ? "font-bold text-green-1" : "text-gray-500"}`}>
                                        {step.key}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Actions */}
                {
                    data?.status === 1 && (
                        <form onSubmit={formik.handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="shipping_cost" className="block text-sm font-medium">
                                    هزینه حمل و نقل (تومان)
                                </label>
                                <input
                                    id="shipping_cost"
                                    type="text"
                                    inputMode="numeric"
                                    value={toPersianDigits(formik.values.shipping_cost)}
                                    onChange={(e) => formik.setFieldValue('shipping_cost', toEnglishDigits(e.target.value))}
                                    onBlur={formik.handleBlur}
                                    className={`w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white ${formik.errors.shipping_cost && formik.touched.shipping_cost
                                        ? 'border-red-500'
                                        : 'border-gray-300 dark:border-gray-600'
                                        }`}
                                    placeholder="مثال: ۳۵,۰۰۰"
                                />
                                {formik.errors.shipping_cost && formik.touched.shipping_cost && (
                                    <p className="text-red-600 text-sm mt-1">{formik.errors.shipping_cost}</p>
                                )}
                            </div>
                            <div className='flex items-center w-full'>
                                <button
                                    type="submit"
                                    className="w-1/2 flex items-center justify-center py-3 bg-green-1 text-white font-medium rounded-xl transition"
                                >
                                    {formik.isSubmitting && <Loader2 className="animate-spin mr-2 h-4 w-4" />}
                                    تایید نهایی
                                </button>

                                <button
                                    type="button"
                                    onClick={rejectInvoice}
                                    className="w-1/2 py-3 text-red-700 font-medium rounded-xl transition"
                                >
                                    رد فاکتور
                                </button>
                            </div>
                        </form>
                    )
                }

                {
                    data?.status === 4 && (
                        <DialogBuyer
                            buttonStyle="bg-green-1 hover:bg-green-1 text-white"
                            content="در صورت ارسال تمامی کتاب ها کلیک کنید."
                            endOfUrl={`/payment/invoices/${data.id}/send-books/`}
                            title="تایید ارسال کتاب"
                            truePost="مبلغ با موفقیت آزاد شد"
                        />
                    )
                }
            </div>

            <HistoryOfBuy invoice={data} />
        </div>
    )
}
