'use client'
import { Button } from '@/components/ui/button'
import BASE_URL from '@/const/config'
import { AppContext } from '@/context/AppContext'
import axios from 'axios'
import { RefreshCcw } from 'lucide-react'
import React, { useContext, useState } from 'react'
import toast from 'react-hot-toast'

function Refresh() {
    const { access, setUser } = useContext(AppContext)
    const [loading, setLoading] = useState(false)

    const handleClick = async () => {
        setLoading(true)
        await axios.get(`${BASE_URL}/account/me/`, {
            headers: { Authorization: `Bearer ${access}` }
        }).then(({ data }) => {
            console.log(data);
            setUser(data)

            toast.success('بروزرسانی انجام شد!')
        }).finally(() => {
            setLoading(false)
        });
    }
    return (
        <Button size={'icon'} onClick={handleClick} disabled={loading}>
            <RefreshCcw />
        </Button>
    )
}

export default Refresh