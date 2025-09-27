'use client'

import React, { useContext, useState, useMemo } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import BASE_URL from '@/const/config'
import { invoice } from '../types/Invoices'
import { AppContext } from '@/context/AppContext'
import toPersianDigits from '@/toPersionDigit'
import DialogBuyer from './DialogBuyer'
import { ArrowLeft, CheckCircle, Clock, Hash, HelpCircle, Loader2, MapPin, Package, Truck, User, XCircle } from 'lucide-react'
import { Separator } from '../ui/separator'

export default function BuyerInvoice({ data }: { data: invoice | null }) {
    const { access } = useContext(AppContext)
    const [loadingButton, setLoadingButton] = useState(false)

    type Status =
        | "پیش فاکتور"
        | "در انتظار پرداخت"
        | "رد پیش فاکتور"
        | "پرداخت شده"
        | "ارسال شده"
        | "تحویل شده"
        | "منقضی شده"
        | "ارجاع به پشتیبانی";
    const statutsNumberToString = [
        "پیش فاکتور",
        "در انتظار پرداخت",
        "رد پیش فاکتور",
        "پرداخت شده",
        "ارسال شده",
        "تحویل شده",
        "منقضی شده",
        "ارجاع به پشتیبانی",]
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
        <div className="flex flex-col max-w-2xl mx-auto bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg p-6 space-y-4">

            <header className='flex gap-1 w-full items-center justify-center'>
                <span className=' text-center'>فاکتور شماره</span>
                <span>{toPersianDigits(data.id.toString())}#</span>
            </header>

            <Separator />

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

            <div className='w-full text-[14px]'>
                <span >ادرس : </span>
                <span>{data.address_line}</span>
            </div>


            <div className='w-full text-[14px]'>
                <span>کدپستی:</span>
                <span>{toPersianDigits(data.postal_code)}</span>
            </div>

            <Separator />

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

            <Separator />

            <div className='w-full flex text-[14px]' >
                <div className='w-1/2'>
                    <h4>هزینه ارسال</h4>
                </div>
                <div className="w-1/2">
                    <span className='text-sm'>{Number(data.shipping_cost).toLocaleString('fa-IR')} تومان </span>
                </div>
            </div>

            <Separator />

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
            <div className="border rounded p-4  bg-white">
                <h2 className="font-semibold mb-4">روند معامله</h2>
                <div className="grid grid-cols-3 gap-2 md:flex">
                    {statusSteps.map((step, idx) => {
                        const isActive = step.key === data.status_display;
                        return (
                            <div key={idx} className="flex flex-col items-center text-center w-full">
                                <div
                                    className={`flex items-center justify-center rounded-full w-10 h-10 mb-2 ${isActive ? "bg-green-1 text-white" : "bg-gray-200 text-gray-600"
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

            {/* تاریخچه تغییر وضعیت‌ها */}
            {/* <div className="border rounded p-4 bg-white">
                <h2 className="font-semibold mb-4">تاریخچه وضعیت‌ها</h2>
                {data.history.map((h, idx) => (
                    <div key={idx} className="mb-3">
                        <div className="text-sm flex items-center gap-2">
                            <strong>{statutsNumberToString[+h.from_status - 1]}</strong> <ArrowLeft size={15} /> <strong>{statutsNumberToString[+h.to_status - 1]}</strong>
                        </div>
                        <p className="text-xs text-gray-500">
                            {new Date(h.changed_at).toLocaleString("fa-IR")}
                        </p>
                        <Separator className="my-2" />
                    </div>
                ))}
            </div> */}


            {/* Action */}
            {
                data.status !== 5 ? (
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
                )
            }
        </div >
    )
}
