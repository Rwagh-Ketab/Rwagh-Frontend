'use client'

import toPersianDigits from '@/toPersianDigit'
import { Check, Copy, LogIn } from 'lucide-react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-hot-toast'

export default function PaymentResultPage() {
    const searchParams = useSearchParams()
    const [copyRefId, setCopyRefId] = useState(false)

    const status = searchParams.get('status')
    const refId = searchParams.get('ref_id')
    const already = searchParams.get('already') === 'true'
    const invoice = searchParams.get('invoice')

    let message = ''
    let messageColor = 'text-gray-700'

    if (status === 'success') {
        if (already) {
            message = `پرداخت قبلاً انجام شده است.`
            messageColor = 'text-blue-600'
        } else {
            message = `پرداخت با موفقیت انجام شد.`
            messageColor = 'text-green-600'
        }
    } else if (status === 'cancelled') {
        message = 'تراکنش لغو شد.'
        messageColor = 'text-yellow-600'
    } else if (status === 'failded') {
        message = 'تراکنش ناموفق بود.'
        messageColor = 'text-red-600'
    } else {
        message = 'وضعیت تراکنش نامشخص است.'
        messageColor = 'text-gray-600'
    }

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(refId ? refId : '')
            setCopyRefId(true)
        } catch {
            toast.error('کپی کردن انجام نشد ❌')
        }
    }

    useEffect(() => {
        if (status === 'success') {
            toast.success(already ? 'پرداخت قبلاً انجام شده بود' : 'پرداخت با موفقیت انجام شد')
        } else if (status === 'cancelled') {
            toast('تراکنش لغو شد', { icon: '⚠️' })
        } else if (status === 'failded') {
            toast.error('تراکنش ناموفق بود')
        }
    }, [status, already])

    return (
        <div className="flex flex-col items-center justify-center mt-10 px-4">
            <div className="bg-white dark:bg-neutral-800 shadow-xl rounded-2xl p-8 max-w-md w-full border border-gray-200 dark:border-neutral-700 flex flex-col">
                <h1 className={`text-2xl font-extrabold mb-4 ${messageColor}`}>
                    {message}
                </h1>

                {refId && (
                    <button onClick={handleCopy} className="text-sm text-gray-500 dark:text-gray-400 mb-4 flex items-center gap-1">
                        {copyRefId ? <Check size={15} className="text-gray-500 dark:text-gray-400" /> : <Copy size={15} className="text-gray-500 dark:text-gray-400" />}
                        <h3 className="text-[14px] dark:text-gray-400">
                            {`کد رهگیری ${toPersianDigits(refId)}`}
                        </h3>
                    </button>
                )}

                {invoice && (
                    <Link
                        href={invoice}
                        className="text-sm text-gray-500 dark:text-gray-400 mb-4 flex items-center gap-1"
                    >
                        <LogIn size={15} className="text-gray-500 dark:text-gray-400" />
                        <h3>مشاهده فاکتور</h3>
                    </Link>
                )}

                {/* متن انگیزشی */}
                {status === 'success' && (
                    <p className="mt-4 text-sm text-gray-600 dark:text-gray-400 leading-relaxed font-bold">
                        از خرید شما سپاسگزاریم 🌱
                        محصولات جدید و تخفیف‌های ویژه در راه‌اند، حتماً دوباره سر بزنید!
                    </p>
                )}

                <Link href={'/'} className='bg-green-1 w-full text-white mt-3 py-2 rounded-2xl text-center'>بازگشت به صفحه اصلی</Link>
            </div>
        </div>
    )
}