import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AppContext } from "@/context/AppContext"
import { useFormik } from "formik"
import { useState, useContext } from "react"
import * as Yup from "yup"
import axios, { AxiosError } from "axios"
import loading_svg from "../../assets/loading.svg"
import BASE_URL from "@/const/config"
import Image from "next/image"


const validationSchema = Yup.object().shape({
    first_name: Yup.string()
        .required("نام الزامی است")
        .min(3, "نام باید حداقل ۳ کاراکتر باشد")
        .max(20, "نام نمی‌تواند بیشتر از ۲۰ کاراکتر باشد"),
    last_name: Yup.string()
        .required("نام خانوادگی الزامی است")
        .min(3, "نام خانوادگی باید حداقل ۳ کاراکتر باشد")
        .max(20, "نام خانوادگی نمی‌تواند بیشتر از ۲۰ کاراکتر باشد"),
})

export function Dialog_update({
    first_name,
    last_name,
    setData
}: {
    first_name?: string
    last_name?: string
    setData: React.Dispatch<React.SetStateAction<{
        first_name: string
        last_name: string
        phone_number: string
    } | undefined>>
}) {
    const [loading, setLoading] = useState(false)
    const [errors_, setError] = useState<string[]>()
    const { access } = useContext(AppContext)
    const [open, setOpen] = useState(false)

    const formik = useFormik({
        initialValues: {
            first_name: first_name,
            last_name: last_name,
        },
        enableReinitialize: true,
        validationSchema,
        onSubmit: async (values) => {
            console.log(values);

            setLoading(true)
            try {
                await axios.patch(`${BASE_URL}/account/me/`, values, {
                    headers: {
                        Authorization: `Bearer ${access}`,
                        "Content-Type": "application/json",
                    },
                }).then((res) => {
                    console.log(res.data);
                    setData({ first_name: res.data.first_name, last_name: res.data.last_name, phone_number: res.data.phone_number })
                    setOpen(false)
                })
            } catch (error) {
                const err = error as AxiosError<Record<string, string[]>>
                const errors_value = err.response?.data
                const allErrors: string[] = []

                for (const key in errors_value) {
                    if (Object.prototype.hasOwnProperty.call(errors_value, key)) {
                        allErrors.push(...errors_value[key])
                    }
                }

                setError(allErrors)
            } finally {
                setLoading(false)
            }
        },
    })

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild className="text-right" style={{ direction: 'rtl' }}>
                <Button variant="outline" className="">تکمیل پروفایل و بروزرسانی</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>تغییر پروفایل</DialogTitle>
                    <DialogDescription>
                        اطلاعات خود را در فرم زیر وارد کرده و ذخیره کنید.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={formik.handleSubmit} className="space-y-4">
                    <div className="grid gap-3">
                        <Label htmlFor="first_name">نام</Label>
                        <Input
                            id="first_name"
                            name="first_name"
                            value={formik.values.first_name}
                            onChange={formik.handleChange}
                        />
                        {formik.touched.first_name && formik.errors.first_name && (
                            <p className="text-sm text-red-500">{formik.errors.first_name}</p>
                        )}
                    </div>
                    <div className="grid gap-3">
                        <Label htmlFor="last_name">نام خانوادگی</Label>
                        <Input
                            id="last_name"
                            name="last_name"
                            value={formik.values.last_name}
                            onChange={formik.handleChange}
                        />
                        {formik.touched.last_name && formik.errors.last_name && (
                            <p className="text-sm text-red-500">{formik.errors.last_name}</p>
                        )}
                    </div>

                    {errors_ && (
                        <div className="text-red-500 space-y-1 text-sm">
                            {errors_.map((err, idx) => (
                                <p key={idx}>{err}</p>
                            ))}
                        </div>
                    )}

                    <DialogFooter className="pt-4">
                        <DialogClose asChild>
                            <Button variant="outline" type="button">
                                انصراف
                            </Button>
                        </DialogClose>
                        <Button type="submit" disabled={loading} className="bg-[#00A693]">
                            {loading ? (
                                <>
                                    <Image src={loading_svg} alt="Loading" className="w-5 h-5" />
                                    <h2>ذخیره تغییرات</h2>
                                </>
                            ) : (
                                "ذخیره تغییرات"
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
