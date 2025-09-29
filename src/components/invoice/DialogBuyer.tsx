import BASE_URL from '@/const/config'
import axios from 'axios'
import React, { useContext, useState } from 'react'
import toast from 'react-hot-toast'
import { Dialog, DialogContent, DialogFooter, DialogTrigger } from '../ui/dialog'
import { Button } from '../ui/button'
import { AppContext } from '@/context/AppContext'

function DialogBuyer({ title, buttonStyle, truePost, content, endOfUrl }: { truePost: string, buttonStyle: string, title: string, content: string, endOfUrl: string }) {
    const [open, setOpen] = useState(false)
    const [loading, setLoading] = useState(false)
    const { access } = useContext(AppContext)

    const sendPost = async () => {
        setLoading(true)
        await axios.post(`${BASE_URL}${endOfUrl}`, {}, {
            headers: { Authorization: `Bearer ${access}` }
        }).then(() => {
            toast.success(truePost)
            window.location.reload()
        }).catch((error) => {
            toast.error(error.response.data.detail)
            console.log(error);

        }).finally(() => {
            setOpen(false)
            setLoading(false)
        })
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className={`w-full ${buttonStyle}`}>{title}</Button>
            </DialogTrigger>

            <DialogContent>
                <p>{content}</p>

                <DialogFooter>
                    <Button className="w-full hover:bg-green-1" disabled={loading} onClick={sendPost}>
                        تایید
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>

    )
}

export default DialogBuyer