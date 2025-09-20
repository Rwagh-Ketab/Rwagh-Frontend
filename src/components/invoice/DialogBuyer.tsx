import BASE_URL from '@/const/config'
import axios from 'axios'
import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { Dialog, DialogContent, DialogFooter, DialogTrigger } from '../ui/dialog'
import { Button } from '../ui/button'

function DialogBuyer({ title, buttonStyle, truePost, content, endOfUrl }: { truePost: string, buttonStyle: string, title: string, content: string, endOfUrl: string }) {
    const [open, setOpen] = useState(false)
    const [loading, setLoading] = useState(false)

    const sendPost = async () => {
        setLoading(true)
        await axios.post(`${BASE_URL}${endOfUrl}`).then(() => {
            toast.success(truePost)
        }).catch(() => {
            toast.error('خطا در انجام عملیات')
        }).finally(() => {
            setOpen(false)
            setLoading(false)
        })
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className={`w-1/2 ${buttonStyle}`}>{title}</Button>
            </DialogTrigger>

            <DialogContent>
                <p>{content}</p>

                <DialogFooter>
                    <div className="flex justify-center items-center w-full gap-2">
                        <Button className="w-1/2" disabled={loading} onClick={sendPost}>
                            تایید
                        </Button>
                        <Button
                            className="w-1/2"
                            disabled={loading}
                            onClick={() => setOpen(false)}
                            variant="outline"
                        >
                            انصراف
                        </Button>
                    </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>

    )
}

export default DialogBuyer