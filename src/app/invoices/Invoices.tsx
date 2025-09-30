'use client'
import axios from 'axios'
import Link from 'next/link'
import { useContext, useEffect, useState } from 'react'
import BASE_URL from '@/const/config'
import { Tbook } from '@/types/Book'
import toPersianDigits from '@/toPersianDigit'
import { invoice } from '@/components/types/Invoices'
import { AppContext } from '@/context/AppContext'

const Infinite = () => {
    const [posts, setPosts] = useState<invoice[]>([])
    const [loading, setLoading] = useState(true)
    const [url, setUrl] = useState(`${BASE_URL}/payment/invoices/?page=1&page_size=10`)
    const { access } = useContext(AppContext)

    // Function to fetch posts
    const fetchPosts = async () => {
        try {
            const { data } = await axios.get(url,
                {
                    headers: {
                        ...(access && { Authorization: `Bearer ${access}` })
                    }
                }
            )

            setPosts(prevPosts => {
                const newResults = data.results.filter(
                    (item: Tbook) => !prevPosts.some(prev => prev.id === item.id)
                )
                return [...prevPosts, ...newResults]
            })


            if (data.next != null) {
                setUrl(data.next)
            }
            else
                setUrl('')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        setLoading(true)
        fetchPosts()
    }, [access])

    // useEffect(() => {
    //     const handleScroll = () => {
    //         if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100 && !loading && url.length > 0) {
    //             setLoading(true)
    //             fetchPosts()
    //         }
    //     }
    //     window.addEventListener('scroll', handleScroll)
    //     return () => window.removeEventListener('scroll', handleScroll)
    // }, [loading])
    if (posts.length === 0) {
        return (
            <div className="w-full h-screen flex flex-col justify-center items-center bg-gray-50 dark:bg-gray-900">
                <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg text-center">
                    
                    <p className="text-gray-700 dark:text-gray-200 text-lg md:text-xl font-medium">
                        هنوز سفارشی ثبت نکردید
                    </p>
                </div>
            </div>
        )
    }


    return (
        <div className="p-6 max-w-4xl mx-auto min-h-screen bg-gray-50 dark:bg-black transition-colors duration-200">
            <div className="flex justify-between items-center mb-8 pt-4">
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white">لیست فاکتورها</h1>
                {posts.length > 0 && (
                    <span className="text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">
                        {toPersianDigits(posts.length.toString())} فاکتور
                    </span>
                )}
            </div>

            {posts.length === 0 ? (
                <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-2xl shadow-sm">
                    <div className="text-gray-400 dark:text-gray-500 mb-4">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-16 w-16 mx-auto"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                            />
                        </svg>
                    </div>
                    <h3 className="text-lg font-medium text-gray-600 dark:text-gray-300">
                        فاکتوری یافت نشد
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 mt-2">
                        هنوز هیچ فاکتوری ثبت نشده است
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    {posts.map((invoice, index) => (
                        <Link
                            href={`/invoices/${invoice.id}`}
                            key={index}
                            className="block w-full bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-6 text-left border border-gray-100 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-800"
                        >
                            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 relative">
                                {/* بخش اطلاعات سمت چپ */}
                                <div className="flex-1 space-y-2 ">
                                    <div className="flex items-center gap-3 flex-wrap">
                                        <span
                                            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${invoice.tag === "seller"
                                                ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                                                : "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                                }`}
                                        >
                                            {invoice.tag === "seller" ? "فروشنده" : "خریدار"}
                                        </span>
                                        <span className="text-sm text-gray-500 dark:text-gray-400">
                                            شماره:{" "}
                                            <span className="font-medium text-gray-900 dark:text-white">
                                                {toPersianDigits(invoice.id.toString())}
                                            </span>
                                        </span>
                                    </div>

                                    <div className="text-sm text-gray-600 dark:text-gray-300 flex justify-between">
                                        <span className="text-lg font-bold text-gray-900 dark:text-white">
                                            {toPersianDigits(invoice.total_price.toLocaleString())} تومان
                                        </span>
                                        <div className="flex justify-center items-center">
                                            <h3> وضعیت :</h3>
                                            <span
                                                className={`font-medium ${invoice.status_display === "پرداخت شده"
                                                    ? "text-green-1"
                                                    : "text-yellow-600 dark:text-yellow-400"
                                                    }`}
                                            >
                                                {invoice.status_display}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* بخش قیمت سمت راست */}
                                <div className="flex items-end absolute left-0 top-0">
                                    <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                        تاریخ:{" "}
                                        {toPersianDigits(
                                            new Date(invoice.created_at).toLocaleDateString("fa-IR")
                                        )}
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
            {url.length > 0 && !loading && <button className='mx-auto w-full text-center bg-cream-1 text-green-1 my-2' onClick={() => {
                fetchPosts();
                setLoading(true)
                window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
            }}>مشاهده بیشتر نتایج</button>}
        </div>
    )
}

export default Infinite
