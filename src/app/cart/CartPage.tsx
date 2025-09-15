
'use client'

import axios from "axios"
import { useContext, useEffect, useState } from "react"
import { AppContext } from "../../context/AppContext"
import Image from "next/image"
import { ArrowLeft, Store, Trash2 } from 'lucide-react'
import Link from "next/link"
import loading_img from '../../assets/loading.svg'
import BASE_URL from "@/const/config"
import EmptyComponent from "@/assets/Empty/Empty"

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import toPersianDigits from "@/toPersionDigit"
import toast from "react-hot-toast"
import { useRouter } from "next/navigation"
import Head from "next/head"

export interface CartItem {
    id: number;
    book: Book;
}

export interface Book {
    id: number;
    created_by: User;
    title: string;
    author: string;
    sale_price: number;
    province: string;
    front_image_details: {
        id: number,
        image: string
    };
    back_image_details: {
        id: number,
        image: string
    };
    description: string;
    created_at: string;
    updated_at: string;
    publisher: string | null;
    publish_year: number | null;
    real_price: number | null;
    condition: string | null;
    translator: string | null;
    page_number: number | null;
    user_anonymous: boolean;
    status: number;
    category: number;
}

export interface User {
    id: number;
    first_name: string;
    last_name: string;
    phone_number: string;
    eitaa_id: string | null;
    telegram_id: string | null;
}

export interface Order {
    id: number;
    buyer: number;
    created_at: string;
    total_price: number;
    items: CartItem[];
    seller: {
        id: number
        first_name: string,
        last_name: string,
        phone_number: string
    },
    is_invoiced: boolean;
}

function Cart() {
    const { access } = useContext(AppContext)
    const [data, setData] = useState<Order[]>([])
    const [loading, setLoading] = useState(true)
    const [loading_button, set_loading_button] = useState(false)

    // Dialog control
    const [confirmDialogOpen, setConfirmDialogOpen] = useState(false)
    const [selectedOrderId, setSelectedOrderId] = useState<number | null>(null)
    const [selectedSellerPhone, setSelectedSellerPhone] = useState<string>('')
    const router = useRouter()

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get(`${BASE_URL}/cart/`, {
                    headers: {
                        'Content-Type': 'application/json',
                        ...(access && { Authorization: `Bearer ${access}` })
                    }
                });
                setData(response.data)
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [access])

    const delete_book_in_cart = async (book_id: number) => {
        try {
            await axios.post(`${BASE_URL}/cart/remove/`, {
                book_id
            }, {
                headers: {
                    'Content-Type': 'application/json',
                    ...(access && { Authorization: `Bearer ${access}` })
                }
            })
            setData(prevData =>
                prevData.map(order => {
                    const filteredItems = order.items.filter(item => item.book.id !== book_id);
                    const removedItem = order.items.find(item => item.book.id === book_id);
                    const newTotalPrice = removedItem
                        ? order.total_price - removedItem.book.sale_price
                        : order.total_price;

                    if (filteredItems.length > 0) {
                        return {
                            ...order,
                            items: filteredItems,
                            total_price: newTotalPrice
                        };
                    } else {
                        return null;
                    }
                }).filter(order => order !== null) as Order[]
            )
        } finally {
            setLoading(false)
        }
    }

    const add_to_invoice = async (cart_id: number) => {
        set_loading_button(true)
        console.log(cart_id);

        await axios.post(`${BASE_URL}/cart/invoice/${cart_id}/`, {
            "address_id": 4
        }, {
            headers: { Authorization: `Bearer ${access}` }
        }).then((res) => {
            console.log(res);
            toast.success('سبدت به فروشنده اضافه شد!', { duration: 4000 })
            router.push('/invoices')
        }).catch((error) => {
            console.log(error);
            toast.error(error.response.data.detail + 'برای ثبت ادرس میتوانید به داشبورد رفته و مشخصات فردی را تغییر دهید', { duration: 7000 })
            router.push('/dashboard')
        }).finally(() => {
            set_loading_button(false)
        })
    }

    // useEffect(() => {
    //     if (success)
    //         setData(prevData =>
    //             prevData.map(order =>
    //                 order.id === select_cart_id
    //                     ? { ...order, is_invoiced: true }
    //                     : order
    //             )
    //         );
    // }, [success])

    return (
        <div className="w-full max-w-4xl mx-auto p-4 flex flex-col gap-6 min-h-screen">
            <Head>
                <title>سبد خرید | رواق</title>
                <meta name="description" content="مشاهده سبد خرید شما در رواق." />
                <meta name="robots" content="noindex, follow" />
                <link rel="canonical" href="https://rwagh.ir/cart" />
            </Head>
            {loading ? (
                <div className="space-y-4">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="p-4 border rounded-2xl shadow animate-pulse dark:bg-gray-800 bg-white flex gap-4">
                            <div className="w-24 h-32 bg-gray-300 dark:bg-gray-700 rounded-xl"></div>
                            <div className="flex-1 space-y-2">
                                <div className="w-1/2 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
                                <div className="w-1/3 h-3 bg-gray-200 dark:bg-gray-500 rounded"></div>
                                <div className="w-1/4 h-3 bg-gray-200 dark:bg-gray-500 rounded"></div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div>
                    {data.length === 0 ? (
                        <div className="w-full h-screen flex flex-col justify-center items-center text-center gap-4">
                            <EmptyComponent />
                            <h3 className="text-lg font-medium text-gray-700 dark:text-gray-300">
                                هنوز سبدی ندارید
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                برای شروع خرید، به صفحه اصلی سر بزنید
                            </p>
                        </div>

                    ) : (
                        data.map((order) => (
                            <div key={order.id} className="dark:bg-gray-800 dark:border-gray-700 border rounded-3xl p-3 bg-white space-y-4 transition-all duration-300">
                                <div className="relative flex justify-between">
                                    <div className="absolute top-5 z-30 left-5 flex justify-between">
                                        <h2 className="text-xl font-bold text-[#00A693] text-[13px] p-2 rounded-2xl px-4 bg-gray-300 dark:bg-gray-700">
                                            <span className="">{Number(order.total_price).toLocaleString('fa-IR')}</span> تومان
                                        </h2>
                                    </div>
                                    <div className="flex gap-3 justify-center items-center bg-white dark:bg-gray-800 rounded-2xl p-4 sm:p-6 transition-all duration-300">
                                        <Link href={`/book/${order.id}/${order.seller.id}?first_name=${order.seller.first_name}&last_name=${order.seller.last_name}`}>
                                            <Store size={25} />
                                        </Link>
                                        <div className="flex flex-col gap-0 space-y-2 text-[12px]">
                                            <span>{order.seller.first_name} {order.seller.last_name}</span>
                                            <span className="text-gray-500 dark:text-gray-400">{Number(data.length).toLocaleString('fa-IR')} کتاب</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="grid grid-cols-4 ml-10 md:grid-cols-7">
                                    {order.items.map((item, index) => (
                                        <div key={index} className="p-4 relative">
                                            <Link href={`/book/${item.book.id}`}>
                                                <div className="">
                                                    <div className="w-24 h-32 relative rounded-xl overflow-hidden shrink-0 border border-gray-300 dark:border-gray-700 group-hover:scale-105 transition-transform duration-300">
                                                        <Image
                                                            src={item.book.front_image_details.image}
                                                            alt={item.book.title}
                                                            fill
                                                            className="object-cover rounded-xl"
                                                        />
                                                    </div>
                                                </div>
                                            </Link>
                                            <button
                                                onClick={() => delete_book_in_cart(item.book.id)}
                                                className="absolute top-2 right-2 text-red-500 hover:text-red-700 transition-colors duration-200 p-2 rounded-full bg-red-50 dark:bg-red-900 hover:bg-red-100 dark:hover:bg-red-800"
                                                title="حذف از سبد خرید"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    ))}
                                </div>

                                <div className="w-full flex justify-between bg-gray-300 dark:bg-gray-700 p-2 rounded-3xl">
                                    {order.is_invoiced ? (
                                        <h3 className={`${loading_button && 'opacity-40'} dark:text-gray-400 text-gray-700 w-full flex gap-2 px-3 py-1 rounded-full font-medium`}>
                                            پیش فاکتور اضافه شد!
                                            {loading_button && <Image alt="صبرکنید..." className="w-3" src={loading_img} />}
                                        </h3>
                                    ) : (
                                        <button
                                            onClick={() => {
                                                setSelectedOrderId(order.id)
                                                setSelectedSellerPhone(order.seller.phone_number)
                                                setConfirmDialogOpen(true)
                                            }}
                                            className={`${loading_button && 'opacity-40'}  dark:text-gray-400 text-gray-700 w-full  flex gap-2 px-3 py-1 rounded-full font-medium`}
                                        >
                                            افزودن به پیش فاکتور
                                            {loading_button && <Image alt="صبرکنید..." className="w-3" src={loading_img} />}
                                        </button>
                                    )}
                                    <span className="ml-2 p-1 border-2 border-gray-200 dark:border-gray-500 rounded-full">
                                        <ArrowLeft size={20} className="text-gray-600 dark:text-gray-400" />
                                    </span>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}

            {/* ✅ Dialog for confirming invoice addition */}
            <Dialog open={confirmDialogOpen} onOpenChange={setConfirmDialogOpen} modal={false}>
                <DialogContent className="text-right">
                    <DialogHeader>
                        <DialogTitle className="text-right text-red-600 text-sm">
                            قبل از افزودن به پیش‌فاکتور، لطفاً با شماره فروشنده هماهنگ کنید:
                        </DialogTitle>
                    </DialogHeader>
                    <div className="text-sm font-medium text-gray-800 dark:text-gray-300">
                        📞 {toPersianDigits(selectedSellerPhone)}
                    </div>
                    <DialogFooter className="flex gap-2 justify-end mt-4">
                        <Button variant="outline" onClick={() => setConfirmDialogOpen(false)}>
                            انصراف
                        </Button>
                        <Button
                            className="bg-green-600 text-white hover:bg-green-700"
                            onClick={() => {
                                if (selectedOrderId) {
                                    add_to_invoice(selectedOrderId)
                                }
                                setConfirmDialogOpen(false)
                            }}
                        >
                            تأیید و افزودن
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

        </div>
    )
}

export default Cart
