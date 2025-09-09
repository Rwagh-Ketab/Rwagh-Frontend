'use client'
import BuyerInvoice from '@/components/invoice/BuyerInvoice'
import SellerInvoice from '@/components/invoice/SellerInvoice'
import { invoice } from '@/components/types/Invoices'
import BASE_URL from '@/const/config'
import { AppContext } from '@/context/AppContext'
import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'

function Invoice({ id }: { id: string }) {
    const [data, setData] = useState<{ invoiceData: invoice | undefined, loading: boolean, error: boolean }>({ invoiceData: undefined, loading: true, error: false })
    const { access } = useContext(AppContext)

    useEffect(() => {
        const fetchData = async () => {
            await axios.get(`${BASE_URL}/payment/invoices/${id}/`, { headers: { Authorization: `Bearer ${access}` } }).then(({ data }) => {
                setData(state => ({ ...state, invoiceData: data }))
                console.log(data);
            }).catch((err) => {
                setData(state => ({ ...state, error: err }))
            })
        }

        fetchData()
    }, [access])

    return data.invoiceData?.tag == 'seller'
        ? <SellerInvoice data={data.invoiceData} />
        : <BuyerInvoice data={data.invoiceData} />
}

export default Invoice