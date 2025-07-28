'use client'
import { invoices } from '@/components/types/Invoices'
import BASE_URL from '@/const/config'
import { AppContext } from '@/context/AppContext'
import axios from 'axios'
import { useContext, useEffect, useState } from 'react'
import toPersianDigits from '@/toPersionDigit'
import SellerInvoice from '@/components/invoice/SellerInvoice'
import BuyerInvoice from '@/components/invoice/BuyerInvoice'

export default function InvoiceList() {
    const [data, setData] = useState<invoices>([])
    const { access } = useContext(AppContext)
    const [id, setId] = useState(-1)

    useEffect(() => {
        const fetch_data = async () => {
            try {
                const { data } = await axios.get(`${BASE_URL}/payment/invoices/`, {
                    headers: {
                        Authorization: `Bearer ${access}`
                    }
                })
                setData(data)
            } catch (err) {
                console.error(err)
            }
        }

        fetch_data()
    }, [access])

    return (
        id >= 0 ? (
            data[id].tag == 'seller' ? <SellerInvoice data={data[id]} setId={setId}/> :<BuyerInvoice data={data[id]} setId={setId}/>
        ) : (
            <div className="p-4 max-w-4xl mx-auto">
                <h1 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">لیست فاکتورها</h1>
                <div className="space-y-4 w-full">
                    {data.map((invoice, index) => (
                        <button
                            onClick={() => setId(index)}
                            key={index}
                            className="relative w-full bg-white dark:bg-gray-800 rounded p-4 gap-4 flex"
                        >
                            <div className='flex flex-col'>
                                <p className="text-sm flex-start text-gray-500 dark:text-gray-300">
                                    شماره فاکتور: <span className="font-bold text-gray-900 dark:text-white">{invoice.id}</span>
                                </p>
                                <p className="text-sm mt-1 text-gray-600 dark:text-gray-400">
                                    وضعیت: <span className="font-medium">{invoice.status_display}</span>
                                </p>
                            </div>
                            <div className="text-[12px] absolute top-5 left-5 flex flex-wrap items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                <span className="font-medium">
                                    {invoice.tag === 'seller' ? 'فروشنده' : 'خریدار'}
                                </span>
                                <span>|</span>
                                <span>
                                    قیمت کل: <span className="font-medium">{toPersianDigits(invoice.total_price.toLocaleString())} تومان</span>
                                </span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        )
    )
}
