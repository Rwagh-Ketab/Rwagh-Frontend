// seller-invoice.tsx
'use client'

import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../../context/AppContext'
import Image from 'next/image'
import Link from 'next/link'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import { useRouter } from 'next/navigation'
import BASE_URL from '@/const/config'
import EmptyComponent from '@/assets/Empty/Empty'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { toPersianNumber } from '@/convertNumberToPersion'
import { Store } from 'lucide-react'

interface Order {
    id: number
    total_price: number
    buyer: {
        first_name: string
        last_name: string
    }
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

function SellerInvoicePage() {
    const { access } = useContext(AppContext)
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState<Order[]>([])
    const [confirmDialogOpen, setConfirmDialogOpen] = useState(false)
    const [selectedOrderId, setSelectedOrderId] = useState<number | null>(null)
    const router = useRouter()

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true)
            try {
                const res = await axios.get(`${BASE_URL}/payment/seller-invoices/`, {
                    headers: {
                        ...(access && { Authorization: `Bearer ${access}` }),
                    },
                })
                setData(res.data)
            } catch (err) {
                console.error(err)
            } finally {
                setLoading(false)
            }
        }
        fetchData()
    }, [access])

    const rejectInvoice = async (id: number) => {
        setLoading(true)
        try {
            await axios.post(
                `${BASE_URL}/payment/invoices/${id}/action/`,
                { action: 'reject' },
                {
                    headers: {
                        ...(access && { Authorization: `Bearer ${access}` }),
                    },
                }
            )
            setData(prev => prev.map(order =>
                order.id === id ? { ...order, status: 3, status_display: 'رد پیش فاکتور' } : order
            ))
        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="w-full max-w-4xl mx-auto p-4 flex flex-col gap-6">
            {loading ? (
                <div className="space-y-4">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="p-4 border rounded-2xl shadow animate-pulse dark:bg-gray-800 bg-white flex gap-4">
                            <div className="w-24 h-32 bg-gray-300 dark:bg-gray-700 rounded-xl" />
                            <div className="flex-1 space-y-2">
                                <div className="w-1/2 h-4 bg-gray-300 dark:bg-gray-600 rounded" />
                                <div className="w-1/3 h-3 bg-gray-200 dark:bg-gray-500 rounded" />
                                <div className="w-1/4 h-3 bg-gray-200 dark:bg-gray-500 rounded" />
                            </div>
                        </div>
                    ))}
                </div>
            ) : data.length === 0 ? (
                <div className="w-full flex justify-center items-center">
                    <EmptyComponent />
                </div>
            ) : (
                data.map(order => (
                    <div key={order.id} className="dark:bg-gray-800 dark:border-gray-700 border rounded-3xl p-3 bg-white space-y-4 transition-all duration-300">
                        <div className="relative flex justify-between">
                            <div className="absolute top-5 z-30 left-5">
                                <h2 className="text-xl font-bold text-[#00A693] text-[13px] p-2 rounded-2xl px-4 bg-gray-300">
                                    {toPersianNumber(order.total_price).toLocaleString()} تومان
                                </h2>
                            </div>
                            <div className="flex gap-3 items-center bg-white dark:bg-gray-800 rounded-2xl p-4 sm:p-6">
                                <Store size={25} />
                                <div className="flex flex-col text-[12px]">
                                    <span>{order.buyer.first_name} {order.buyer.last_name}</span>
                                </div>
                            </div>
                        </div>

                        <Swiper
                            modules={[Navigation]}
                            navigation={{
                                nextEl: `.next-${order.id}`,
                                prevEl: `.prev-${order.id}`,
                            }}
                            dir="rtl"
                            spaceBetween={16}
                            slidesPerView={1.1}
                            breakpoints={{
                                640: { slidesPerView: 1.1 },
                                768: { slidesPerView: 2 },
                                1024: { slidesPerView: 3 },
                            }}
                            className="relative"
                        >
                            {order.cart.items.map(item => (
                                <SwiperSlide key={item.id}>
                                    <div className="group flex flex-col items-center p-4 rounded bg-white dark:bg-gray-900 shadow-md hover:shadow-xl transition-all duration-300">
                                        <Link href={`/book/${item.book.id}`}>
                                            <div className="w-24 h-32 relative rounded-xl overflow-hidden border border-gray-300 dark:border-gray-700">
                                                <Image
                                                    src={item.book.front_image}
                                                    alt={item.book.title}
                                                    fill
                                                    className="object-cover rounded-xl"
                                                />
                                            </div>
                                        </Link>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        {order.status === 1 ? (
                            <div className="flex justify-end gap-4">
                                <Button onClick={() => router.push(`/cart/seller-invoices/${order.id}`)} className="text-[#00A693] bg-green-100">
                                    قبول پیش‌فاکتور
                                </Button>
                                <Button onClick={() => {
                                    setSelectedOrderId(order.id)
                                    setConfirmDialogOpen(true)
                                }} className="text-[#C81D11] bg-red-200 dark:bg-red-400">
                                    رد پیش‌فاکتور
                                </Button>
                            </div>
                        ) : (
                            <div className="text-sm font-semibold text-right text-green-600">
                                {order.status_display}
                            </div>
                        )}
                    </div>
                ))
            )}

            <Dialog open={confirmDialogOpen} onOpenChange={setConfirmDialogOpen}>
                <DialogContent className="text-right">
                    <DialogHeader>
                        <DialogTitle className="text-sm text-red-600">آیا از رد کردن این پیش‌فاکتور اطمینان دارید؟</DialogTitle>
                    </DialogHeader>
                    <DialogFooter className="flex gap-2 justify-end">
                        <Button variant="outline" onClick={() => setConfirmDialogOpen(false)}>
                            انصراف
                        </Button>
                        <Button className="bg-red-600 text-white hover:bg-red-700" onClick={() => {
                            if (selectedOrderId) rejectInvoice(selectedOrderId)
                            setConfirmDialogOpen(false)
                        }}>
                            تأیید رد
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export default SellerInvoicePage
