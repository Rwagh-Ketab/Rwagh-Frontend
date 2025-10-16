'use client'

import UpdateShabaAccount from '@/components/dashboard/UpdateShabaAccount'
import BASE_URL from '@/const/config'
import { AppContext } from '@/context/AppContext'
import toPersianDigits from '@/toPersianDigit'
import React, { useContext, useEffect, useState } from 'react'
import UpdateShabaNumber from './UpdateShabaNumber'
import UpdateAccountHolderName from './UpdateAccountHolderName'
import { Separator } from '@/components/ui/separator'
import Refresh from './Refresh'

type Withdrawal = {
    id: number
    amount: number
    shaba_number: string
    account_holder_name: string
    status: number
    paid_at: string
    transaction_id: string | null
    created_at: string
    updated_at: string
}

function Page() {
    const { access, user } = useContext(AppContext)
    const [data, setData] = useState<Withdrawal[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (!access) {
            setError('لطفا ابتدا وارد شوید.')
            setLoading(false)
            return
        }

        const fetchData = async () => {
            try {
                setLoading(true)
                setError(null)
                const res = await fetch(`${BASE_URL}/account/withdrawals/`, {
                    headers: { Authorization: `Bearer ${access}` },
                })
                const result: Withdrawal[] = await res.json()
                setData(result)

            } catch (err) {
                setError((err as Error).message)
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [access])

    if (loading)
        return <div className="p-6 text-center text-gray-600 dark:text-gray-300">⏳ در حال بارگذاری...</div>

    if (error)
        return <div className="p-6 text-center text-red-500 dark:text-red-400">{error}</div>

    return (
        <div className="max-w-2xl mx-auto p-4 space-y-4">
            {/* Header */}

            <div className='flex justify-between items-center'>
                <div className='flex items-center gap-3'>
                    <Refresh />
                    {user &&
                        <h2 className="">موجودی {Number(user.balance).toLocaleString('fa-IR')} تومان</h2>}
                </div>
                <UpdateShabaAccount />
            </div>
            <Separator />

            <div className="space-y-1">
                <div className="flex justify-between items-center mx-3">
                    <h4 className="text-gray-500 font-medium">شماره شبا</h4>
                    <UpdateShabaNumber />
                </div>
                <p className="border-b border-border p-2 rounded-sm">
                    IR {toPersianDigits(user?.shaba_number || '') || "—"}
                </p>
            </div>

            <div className="space-y-1">

                <div className="flex justify-between items-center mx-3">
                    <h4 className="text-gray-500 font-medium">نام صاحب حساب</h4>
                    <UpdateAccountHolderName />
                </div>
                <p className="border-b border-border p-2 rounded-sm">
                    {user?.account_holder_name || "—"}
                </p>
            </div>
            {/* Empty State */}
            {data.length === 0 ? (
                <div className="text-center text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 p-6 rounded-xl">
                    <h4>
                        درصورتی که موجودی حساب شما بیشتر از ۵٬۰۰۰ تومان باشد، می‌توانید درخواست برداشت از حساب کاربری ثبت کنید.
                    </h4>
                </div>
            ) : (
                <ul className="space-y-4">
                    {data.map((item) => (
                        <li
                            key={item.id}
                            className="bg-white dark:bg-gray-900 p-5 border border-gray-100 dark:border-gray-700 
                            hover:shadow-xl hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-200"
                        >
                            {/* مبلغ */}
                            <div className="flex justify-between text-lg font-semibold">
                                <span className="text-gray-700 dark:text-gray-300">💰 مبلغ:</span>
                                <span className="text-green-600 dark:text-green-400">
                                    {Number(item.amount).toLocaleString('fa-IR')} تومان
                                </span>
                            </div>

                            {/* شبا و نام */}
                            <div className="mt-3 space-y-1 text-gray-700 dark:text-gray-300 text-sm">
                                <div className="flex justify-between">
                                    <span>🏦 شماره شبا:</span>
                                    <span className="font-mono">IR{toPersianDigits(item.shaba_number)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>👤 صاحب حساب:</span>
                                    <span>{item.account_holder_name}</span>
                                </div>
                            </div>


                            {item.paid_at && (
                                <div className="mt-2 flex justify-between text-gray-600 dark:text-gray-400 text-sm">
                                    <span>📅 تاریخ پرداخت:</span>
                                    <span>

                                        {new Date(item.paid_at).toLocaleString('fa-IR', {
                                            year: 'numeric',
                                            month: '2-digit',
                                            day: '2-digit',
                                            hour: '2-digit',
                                            minute: '2-digit',
                                            second: '2-digit',
                                        })}
                                    </span>
                                </div>
                            )}

                            {/* وضعیت */}
                            <div className="mt-4 flex justify-between items-center">
                                <span className="text-gray-700 dark:text-gray-400">وضعیت:</span>
                                <div
                                    className={`px-3 flex gap-1 py-1 rounded-full text-xs font-bold ${item.status === 1
                                        ? 'bg-yellow-100 dark:bg-yellow-800/30 text-yellow-700 dark:text-yellow-300'
                                        : 'bg-green-100 dark:bg-green-800/30 text-green-700 dark:text-green-300'
                                        }`}>
                                    <span
                                    >
                                        {item.status === 1 ? '⏳ در حال بررسی' : '✅ تسویه شده'}
                                    </span>
                                    <span>
                                        {new Date(item.created_at).toLocaleString('fa-IR', {
                                            year: 'numeric',
                                            month: '2-digit',
                                            day: '2-digit',
                                            hour: '2-digit',
                                            minute: '2-digit',
                                            second: '2-digit',
                                        })}
                                    </span>

                                </div>
                            </div>



                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default Page
