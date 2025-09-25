'use client'

import UpdateShabaAccount from '@/components/dashboard/UpdateShabaAccount'
import BASE_URL from '@/const/config'
import { AppContext } from '@/context/AppContext'
import toPersianDigits from '@/toPersianDigit'
import React, { useContext, useEffect, useState } from 'react'

type Withdrawal = {
    id: number
    amount: number
    shaba_number: string
    account_holder_name: string
    status: number
    payment_date: string | null
    transaction_id: string | null
    created_at: string
    updated_at: string
}

function Page() {
    const { access ,user} = useContext(AppContext)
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
        return <div className="p-6 text-center text-gray-600">⏳ در حال بارگذاری...</div>
    if (error)
        return <div className="p-6 text-center text-red-500">{error}</div>

    return (
        <div className="max-w-2xl mx-auto p-4 space-y-6">
            <div className='flex justify-between items-center'>
                <h1 className="text-2xl font-bold text-center text-gray-800">
                    درخواست‌های برداشت از حساب
                </h1>
                {user && Number(user.balance) > 5000 && <UpdateShabaAccount />}
            </div>

            {data.length === 0 ? (
                <div>
                    <h4 className="text-center text-gray-500">درصورت اینکه موجودی حساب شما بیشتراز 5,000 تومان باشد میتوانید درخواست برداشت از حساب کاربری ثبت کنید.</h4>
                </div>
            ) : (
                <ul className="space-y-4">
                    {data.map((item) => (
                        <li
                            key={item.id}
                            className="bg-white shadow-md rounded-xl p-4 border border-gray-100 hover:shadow-lg transition-shadow"
                        >
                            {/* مبلغ */}
                            <div className="flex justify-between text-lg font-semibold">
                                <span>💰 مبلغ:</span>
                                <span className="text-green-600">
                                    {Number(item.amount).toLocaleString('fa-IR')} تومان
                                </span>
                            </div>

                            {/* شبا و نام */}
                            <div className="mt-3 space-y-1 text-gray-700 text-sm">
                                <div className="flex justify-between">
                                    <span>🏦 شماره شبا:</span>
                                    <span className="font-mono">{toPersianDigits(item.shaba_number)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>👤 صاحب حساب:</span>
                                    <span>{item.account_holder_name}</span>
                                </div>
                            </div>

                            {/* وضعیت */}
                            <div className="mt-4 flex justify-between items-center">
                                <span>وضعیت:</span>
                                <span
                                    className={`px-3 py-1 rounded-full text-xs font-bold ${item.status === 1
                                        ? 'bg-yellow-100 text-yellow-700'
                                        : 'bg-green-100 text-green-700'
                                        }`}
                                >
                                    {item.status === 1 ? 'در حال بررسی' : '✅ تسویه شده'}
                                </span>
                            </div>

                            {/* تاریخ پرداخت */}
                            {item.payment_date && (
                                <div className="mt-2 flex justify-between text-gray-600 text-sm">
                                    <span>📅 تاریخ پرداخت:</span>
                                    <span>
                                        {new Date(item.payment_date).toLocaleDateString('fa-IR')}
                                    </span>
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default Page
