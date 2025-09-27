"use client"

import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { AppContext } from "@/context/AppContext"
import { useFormik } from "formik"
import { SetStateAction, useContext, useState } from "react"
import * as Yup from "yup"
import axios from "axios"
import BASE_URL from "@/const/config"
import Image from "next/image"
import loading_svg from "../../assets/loading.svg"
import { ArrowDown01Icon } from "lucide-react"
import toPersianDigits from "@/toPersianDigit"

const nameSchema = Yup.object().shape({
    shaba_number: Yup.string().required("شماره شبا الزامی است"),
    account_holder_name: Yup.string().required("نام صاحب حساب الزامی است"),
})

export default function UpdateShabaAccount() {
    const { access, user } = useContext(AppContext)
    const [loading, setLoading] = useState(false)
    const [errors_, setError] = useState<string[]>()
    const [open, setOpen] = useState(false)

    const formik = useFormik({
        initialValues: {
            shaba_number: user?.shaba_number || '',
            account_holder_name: user?.account_holder_name || ''
        },
        enableReinitialize: true,
        validationSchema: nameSchema,
        onSubmit: async (values) => {
            setLoading(true)
            setError(undefined)
            try {
                if (!(user?.shaba_number == values.shaba_number && user.account_holder_name == values.account_holder_name))
                    await axios.patch(`${BASE_URL}/account/me/`, values, {
                        headers: { Authorization: `Bearer ${access}` },
                    })

                await axios.post(`${BASE_URL}/account/withdrawals/`, {}, {
                    headers: { Authorization: `Bearer ${access}` },
                })

                window.location.reload()
                setOpen(false)
            } catch (err: unknown) {
                if (axios.isAxiosError(err) && err.response?.data) {
                    const data = err.response.data as SetStateAction<string[] | undefined>
                    console.log(data);
                    setError(data)
                } else {
                    setError(["خطای غیرمنتظره رخ داده است"])
                }
            } finally {
                setLoading(false)
            }
        },
    })

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <div>
                    <Button
                        className="flex w-full items-center gap-2 transition-colors p-1 border border-gray-300 dark:border-gray-700 dark:hover:bg-gray-700"
                        variant="ghost"
                    >
                        <h2 className="text-[15px] font-medium text-gray-900 dark:text-gray-100">برداشت</h2>
                        <ArrowDown01Icon className="w-5 h-5 text-gray-800 dark:text-gray-200" />
                    </Button>
                </div>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md rtl text-right p-6 rounded-xl shadow-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                <h1 className="text-xl font-bold text-center mb-2 text-gray-800 dark:text-gray-100">
                    ثبت اطلاعات حساب
                </h1>

                <form onSubmit={formik.handleSubmit} className="space-y-4">
                    <div className="space-y-1">
                        <label htmlFor="shaba_number" className="text-gray-700 dark:text-gray-300 font-medium">
                            شماره شبا
                        </label>
                        <Input
                            id="shaba_number"
                            name="shaba_number"
                            placeholder="IRXXXXXXXXXXXXXX"
                            value={toPersianDigits(formik.values.shaba_number)}
                            onChange={formik.handleChange}
                            className="border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-md"
                        />
                        {formik.touched.shaba_number && formik.errors.shaba_number && (
                            <p className="text-sm text-red-500">{formik.errors.shaba_number}</p>
                        )}
                    </div>

                    <div className="space-y-1">
                        <label htmlFor="account_holder_name" className="text-gray-700 dark:text-gray-300 font-medium">
                            نام صاحب حساب
                        </label>
                        <Input
                            id="account_holder_name"
                            name="account_holder_name"
                            placeholder="مثلاً محمد رضایی"
                            value={toPersianDigits(formik.values.account_holder_name)}
                            onChange={formik.handleChange}
                            className="border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-md"
                        />
                        {formik.touched.account_holder_name && formik.errors.account_holder_name && (
                            <p className="text-sm text-red-500">{formik.errors.account_holder_name}</p>
                        )}
                    </div>

                    {errors_ && errors_.map((err, idx) => (
                        <p key={idx} className="text-sm text-red-500">{err}</p>
                    ))}

                    <p className="text-xs text-gray-600 dark:text-gray-400 text-center leading-relaxed">
                        ⏳ تا ۴۸ ساعت کاری طول می‌کشد تا پول به حساب واریز شود.
                        <br /> پس از واریز، تا ۷۲ ساعت نمی‌توانید درخواست جدید ثبت کنید.
                    </p>

                    <DialogFooter>
                        <Button
                            type="submit"
                            disabled={loading}
                            className="bg-green-1 hover:bg-green-2 dark:hover:bg-green-3 text-white w-full py-2 rounded-md transition"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <Image src={loading_svg} alt="Loading" className="w-4 h-4 animate-spin" />
                                    ذخیره...
                                </span>
                            ) : "ارسال اطلاعات و ثبت درخواست"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
