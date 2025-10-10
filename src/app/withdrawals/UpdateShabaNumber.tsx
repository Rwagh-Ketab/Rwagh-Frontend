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
import * as Yup from "yup"
import axios, { AxiosError } from "axios"
import BASE_URL from "@/const/config"
import Image from "next/image"
import loading_svg from "../../assets/loading.svg"
import { DialogTrigger } from "@radix-ui/react-dialog"
import { Pen } from "lucide-react"
import toPersianDigits from "@/toPersianDigit"

const nameSchema = Yup.object().shape({
    shaba_number: Yup.string()
        .required("شماره شبا الزامی است")
})

export default function UpdateShabaNumber() {
    const { access, user, setUser } = useContext(AppContext)
    const [loading, setLoading] = useState(false)
    const [errors_, setError] = useState<string[]>()
    const [open, setOpen] = useState(false)

    const formik = useFormik({
        initialValues: {
            shaba_number: user?.shaba_number || "",
        },
        enableReinitialize: true,
        validationSchema: nameSchema,
        onSubmit: async (values) => {
            setLoading(true)
            setError(undefined)
            try {
                await axios.patch(`${BASE_URL}/account/me/`, values, {
                    headers: { Authorization: `Bearer ${access}` },
                })
                setUser((prev) => prev ? { ...prev, shaba_number: values.shaba_number } : null)
                setOpen(false)
            } catch (error) {
                const err = error as AxiosError<Record<string, string[]>>
                const allErrors: string[] = []
                for (const key in err.response?.data) allErrors.push(...err.response?.data[key])
                setError(allErrors)
            } 
        },
    })

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Pen size={15} color="#556B2F" />
            </DialogTrigger>
            <DialogContent className="sm:max-w-md rtl text-right">
                <h1 className="text-center">تغییر شماره شبا</h1>
                <form onSubmit={formik.handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                        <Input
                            id="shaba_number"
                            name="shaba_number"
                            value={toPersianDigits(formik.values.shaba_number)}
                            onChange={formik.handleChange}
                        />
                        {formik.touched.shaba_number && formik.errors.shaba_number && (
                            <p className="text-sm text-red-500">{formik.errors.shaba_number}</p>
                        )}
                    </div>

                    {errors_ && errors_.map((err, idx) => (
                        <p key={idx} className="text-sm text-red-500">{err}</p>
                    ))}

                    <DialogFooter>
                        <Button type="submit" disabled={loading} className="bg-green-1 hover:bg-green-1 text-white w-full">
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <Image src={loading_svg} alt="Loading" width={4} height={4} className="animate-spin" />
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
