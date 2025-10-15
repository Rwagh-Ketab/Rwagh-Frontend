'use client'

import React, { useContext, useState } from 'react'
import axios, { AxiosError } from 'axios'
import toast from 'react-hot-toast'
import BASE_URL from '@/const/config'
import { invoice } from '../types/Invoices'
import { AppContext } from '@/context/AppContext'
import toPersianDigits from '@/toPersionDigit'
import DialogBuyer from './DialogBuyer'
import { CheckCircle, Clock, HelpCircle, Loader2, Package, Truck, XCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'
import HistoryOfBuy from './HistoryOfBuy'

export default function BuyerInvoice({ data }: { data: invoice | null }) {
    const { access } = useContext(AppContext)
    const [loadingButton, setLoadingButton] = useState(false)
    const router = useRouter()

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

    // اضافه کردن helper function برای تشخیص محیط
    const getClientType = (): number => {
        // اگر در WebView اندروید هستیم، از interface استفاده کن
        if (typeof window !== 'undefined' && 
            (window as any).RwaghApp && 
            typeof (window as any).RwaghApp.getClientType === 'function') {
            return (window as any).RwaghApp.getClientType();
        }
        // در غیر این صورت (وب مستقیم)، WEB برمی‌گردان
        return 1;
    };

    const pay = async () => {
        setLoadingButton(true);
        try {
            // تشخیص نوع کلاینت
            const clientType = getClientType();
            
            const headers = {
                Authorization: `Bearer ${access}`,
                'X-Rwagh-Client': clientType // هدر مهم برای بک‌اند
            };

            await axios.post(`${BASE_URL}/payment/create/`, {
                invoice_id: data?.id
            }, { 
                headers 
            }).then(({ data }) => {
                router.push(data.payment_url);
            });
        } catch (err) {
            const axiosErr = err as AxiosError;
            if (axiosErr.response?.status === 400) {
                toast.error('شما آدرس یا کدپستی ثبت نکردید.');
                router.push('/dashboard');
            } else {
                console.error(err);
            }
        } finally {
            setLoadingButton(false); // حتماً loading را reset کنید
        }
    };

    const handleClick = async () => {
        switch (data?.status) {
            case 1:
                // toast('در انتظار تایید فروشنده', { icon: '⏳' })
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

    if (!data) {
        return (
            <div className="text-center py-10 text-gray-500 dark:text-gray-400">
                فاکتوری یافت نشد
            </div>
        )
    }

    return (
        <div className='flex flex-col max-w-2xl gap-2 mx-auto'>
            <div className="flex flex-col bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg p-6 space-y-6">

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
                        <span className='text-sm'>{Number(data.shipping_cost).toLocaleString('fa-IR')} تومان </span>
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

                {
                    data.status !== 5 ? (
                        data.status < 3 && <button
                            onClick={handleClick}
                            disabled={loadingButton}
                            className="w-full py-3 flex items-center justify-center bg-green-1 text-white font-medium rounded-xl transition disabled:opacity-50"
                        >
                            {loadingButton && <Loader2 className="animate-spin mr-2 h-5 w-5" />}
                            {data.status === 2 ? 'پرداخت' : data.status === 1 ? 'در انتظار تایید فروشنده' : data.status === 3 ? 'رد شده' : 'مشاهده وضعیت'}
                        </button>
                    ) : (
                        <div className="flex gap-2">
                            <DialogBuyer
                                buttonStyle="bg-green-1 text-white flex-1"
                                truePost="مبلغ با موفقیت آزاد شد"
                                content="درصورت دریافت صحیح کتاب ها تایید کنید تا مبلغ برای فروشنده آزاد شود."
                                title="تایید دریافت کتاب"
                                endOfUrl={`/payment/invoices/${data.id}/confirm-delivery/`}
                            />
                            <DialogBuyer
                                buttonStyle="text-red-600 flex-1 bg-white hover:bg-white hover:dark:bg-red-100 dark:bg-red-100"
                                truePost="درخواست شما ثبت شد"
                                content="درصورت به وجود آمدن هرمشکلی در ارسال یا دریافت کتاب ابتدا با فروشنده صحبت کنید و اگر مشکل حل نشد به پشتیبانی ارجاغ دهید."
                                title="ارجاع به پشتیبانی"
                                endOfUrl={`/payment/invoices/${data.id}/refer-to-support/`}
                            />
                        </div>
                    )
                }
            </div >

            <HistoryOfBuy invoice={data} />
        </div>
    )
}
