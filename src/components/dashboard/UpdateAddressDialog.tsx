"use client"

import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { AppContext } from "@/context/AppContext"
import { useFormik } from "formik"
import { useContext, useState } from "react"
import * as Yup from "yup"
import axios, { AxiosError } from "axios"
import BASE_URL from "@/const/config"
import Image from "next/image"
import loading_svg from "../../assets/loading.svg"
import { PenBox } from "lucide-react"
import { DialogTrigger } from "@radix-ui/react-dialog"

const addressSchema = Yup.object().shape({
    address_line: Yup.string().max(250, "آدرس نمی‌تواند بیشتر از ۲۵۰ کاراکتر باشد.").required('آدرس الزارمی است.'),
    postal_code: Yup.string().matches(/^\d{10}$/, "کد پستی باید دقیقا ۱۰ رقم باشد.").required('کدپستی الزامی است.'),
})

export default function UpdateAddressDialog() {
    const { access, user, setUser } = useContext(AppContext)
    const [loading, setLoading] = useState(false)
    const [errors_, setError] = useState<string[]>()
    const [open, setOpen] = useState(false)

    const formik = useFormik({
        initialValues: {
            address_line: user?.address_line || "",
            postal_code: user?.postal_code || "",
        },
        enableReinitialize: true,
        validationSchema: addressSchema,
        onSubmit: async (values) => {
            setLoading(true)
            setError(undefined)
            try {
                await axios.patch(`${BASE_URL}/account/me/`, values, {
                    headers: { Authorization: `Bearer ${access}` },
                })
                setUser((prev) => prev ? { ...prev, ...values } : null)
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
            <DialogTrigger>
                <PenBox size={15} color="#556B2F" />
            </DialogTrigger>
            <DialogContent className="sm:max-w-md rtl text-right">
                <DialogHeader>
                    <DialogTitle className="text-2xl text-foreground">ویرایش آدرس</DialogTitle>
                    <DialogDescription className="text-muted-foreground">
                        آدرس و کد پستی خود را وارد کنید.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={formik.handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                        <Label htmlFor="address_line">آدرس</Label>
                        <Input
                            id="address_line"
                            name="address_line"
                            value={formik.values.address_line}
                            onChange={formik.handleChange}
                        />
                        {formik.touched.address_line && formik.errors.address_line && (
                            <p className="text-sm text-red-500">{formik.errors.address_line}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="postal_code">کد پستی</Label>
                        <Input
                            id="postal_code"
                            name="postal_code"
                            value={formik.values.postal_code}
                            onChange={formik.handleChange}
                        />
                        {formik.touched.postal_code && formik.errors.postal_code && (
                            <p className="text-sm text-red-500">{formik.errors.postal_code}</p>
                        )}
                    </div>

                    {errors_ && errors_.map((err, idx) => (
                        <p key={idx} className="text-sm text-red-500">{err}</p>
                    ))}

                    <DialogFooter>
                        <Button type="submit" disabled={loading} className="bg-[#00A693] text-white w-[50%]">
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <Image src={loading_svg} alt="Loading" className="w-4 h-4 animate-spin" />
                                    ذخیره...
                                </span>
                            ) : "ذخیره"}
                        </Button>
                        <DialogClose asChild>
                            <Button variant="outline" type="button" className="w-[50%]">انصراف</Button>
                        </DialogClose>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
