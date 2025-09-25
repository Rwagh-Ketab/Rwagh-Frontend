"use client"

import {
    Dialog,
    DialogContent,
    DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { AppContext } from "@/context/AppContext"
import { useFormik } from "formik"
import { useContext, useState } from "react"
import axios, { AxiosError } from "axios"
import BASE_URL from "@/const/config"
import Image from "next/image"
import loading_svg from "../../assets/loading.svg"
import { DialogTrigger } from "@radix-ui/react-dialog"
import { PenLine } from "lucide-react"
import Checkbox from "@mui/material/Checkbox"
import { Label } from "../ui/label"
import EitaaIcon from "@/lib/EitaaIcon"
import TelegramIcon from "@/lib/TelegramIcon"


export default function UpdateNameDialog() {
    const { access, user, setUser } = useContext(AppContext)
    const [loading, setLoading] = useState(false)
    const [errors_, setError] = useState<string[]>()
    const [open, setOpen] = useState(false)

    const formik = useFormik({
        initialValues: {
            show_phone_number: user?.show_phone_number || false,
            eitaa_id: user?.eitaa_id || '',
            telegram_id: user?.telegram_id || ''
        },
        enableReinitialize: true,
        onSubmit: async (values) => {
            // console.log(values);

            setLoading(true)
            setError(undefined)
            try {
                await axios.patch(`${BASE_URL}/account/me/`, values, {
                    headers: { Authorization: `Bearer ${access}` },
                })
                setUser((prev) => prev ? { ...prev, show_phone_number: values.show_phone_number, telegram_id: values.telegram_id, eitaa_id: values.eitaa_id } : null)
                setOpen(false)
            } catch (error) {
                const err = error as AxiosError<Record<string, string[]>>
                const allErrors: string[] = []
                for (const key in err.response?.data) allErrors.push(...err.response?.data[key])
                setError(allErrors)
            } finally {
                setLoading(false)
            }
        },
    })

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <PenLine size={15} color="#556B2F" />
            </DialogTrigger>
            <DialogContent className="sm:max-w-md rtl text-right">
                <h1 className="text-center">راه های ارتباطی</h1>
                <form onSubmit={formik.handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                        <div className='flex justify-between items-center w-full'>
                            <Label htmlFor="show-phone-number" className="pr-2 text-xl text-gray-800 dark:text-gray-300">نمایش شماره تلفن</Label>
                            <div className="dark:bg-gray-700 rounded-full l">
                                <Checkbox
                                    checked={formik.values.show_phone_number}
                                    onChange={(e) => formik.setFieldValue('show_phone_number', e.target.checked)}
                                    className="bg-green-1"
                                    color="success"
                                />
                            </div>
                        </div>
                        {formik.touched.telegram_id && formik.errors.telegram_id && (
                            <p className="text-sm text-red-500">{formik.errors.telegram_id}</p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <div className="relative">
                            <Input
                                dir="ltr"
                                id="telegram_id"
                                name="telegram_id"
                                value={formik.values.telegram_id}
                                onChange={formik.handleChange}
                                placeholder="ایدی تلگرام"
                            />
                            <div className="absolute right-2 top-2">
                                <TelegramIcon size={20} />
                            </div>
                        </div>
                        {formik.touched.telegram_id && formik.errors.telegram_id && (
                            <p className="text-sm text-red-500">{formik.errors.telegram_id}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <div className="relative">
                            <Input
                                dir="ltr"
                                id="eitaa_id"
                                name="eitaa_id"
                                value={formik.values.eitaa_id}
                                onChange={formik.handleChange}
                                placeholder="آیدی ایتا"
                            />

                            <div className="absolute right-2 top-2">
                                <EitaaIcon size={20} />
                            </div>
                        </div>
                        {formik.touched.eitaa_id && formik.errors.eitaa_id && (
                            <p className="text-sm text-red-500">{formik.errors.eitaa_id}</p>
                        )}
                    </div>

                    {errors_ && errors_.map((err, idx) => (
                        <p key={idx} className="text-sm text-red-500">{err}</p>
                    ))}

                    <DialogFooter>
                        <Button type="submit" disabled={loading} className="bg-green-1 hover:bg-green-1 text-white w-full">
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <Image src={loading_svg} alt="Loading" className="w-4 h-4 animate-spin" />
                                    ذخیره...
                                </span>
                            ) : "ذخیره"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
