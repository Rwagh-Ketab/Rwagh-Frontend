'use client'
import BASE_URL from '@/const/config'
import { AppContext } from '@/context/AppContext'
import axios from 'axios'
import { useContext, useEffect } from 'react'

export default function Page() {
    const { access } = useContext(AppContext)

    useEffect(() => {
        const fetch_data = async () => {
            await axios.get(`${BASE_URL}/payment/invoices/`, {
                headers: {
                    Authorization: `Bearer ${access}`
                }
            })
                .then(({ data }) => {
                    console.log(data);
                }).catch((err) => {
                    console.log(err);
                })
        }

        fetch_data()
    }, [access])

    return (
        <div>page</div>
    )
} 