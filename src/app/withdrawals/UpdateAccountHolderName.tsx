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
import { PenBox } from "lucide-react"

const nameSchema = Yup.object().shape({
    holder_name: Yup.string()
        .required("شماره شبا الزامی است")
})

export default function UpdateAccountHolderName() {
    const { access, user, setUser } = useContext(AppContext)
    const [loading, setLoading] = useState(false)
    const [errors_, setError] = useState<string[]>()
    const [open, setOpen] = useState(false)

    const formik = useFormik({
        initialValues: {
            holder_name: user?.account_holder_name || "",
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
                setUser((prev) => prev ? { ...prev, account_holder_name: values.holder_name } : null)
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
                <PenBox size={15} color="#556B2F" />
            </DialogTrigger>
            <DialogContent className="sm:max-w-md rtl text-right">
                <h1 className="text-center">تغییر نام صاحب حساب</h1>
                <form onSubmit={formik.handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                        <Input
                            id="holder_name"
                            name="holder_name"
                            value={formik.values.holder_name}
                            onChange={formik.handleChange}
                        />
                        {formik.touched.holder_name && formik.errors.holder_name && (
                            <p className="text-sm text-red-500">{formik.errors.holder_name}</p>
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
