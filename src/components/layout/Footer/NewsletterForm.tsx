"use client"

import { useFormik } from "formik"
import * as Yup from "yup"
import { Send } from "lucide-react"
import toast from "react-hot-toast"
import axios from "axios"
import BASE_URL from "@/const/config"
import { useState } from "react"

export default function NewsletterForm() {
    const [loading, setLoading] = useState(false)

    const formik = useFormik({
        initialValues: {
            email: "",
        },
        validationSchema: Yup.object({
            email: Yup.string()
                .email("ایمیل معتبر نیست")
                .required("ایمیل الزامی است"),
        }),
        onSubmit: async (values, { resetForm }) => {
            setLoading(true)
            try {
                await axios.post(`${BASE_URL}/rwagh/newsletter/subscribe/`, {
                    email: values.email
                }).then(() => {
                    toast.success('با موفقیت ثبت شد!')
                })
                resetForm()
            } catch {
                toast.error('خطایی رخ داده! بعدا دوباره امتحان کنید.')
            } finally {
                setLoading(false)
            }
        },
    })

    return (
        <form onSubmit={formik.handleSubmit} className="w-full space-y-2">
            <h3 className="text-[#23404C] dark:text-gray-300 text-[16px]">
                عضویت در خبرنامه
            </h3>

            <div className="relative border border-gray-300 dark:border-gray-600 rounded-lg w-full pl-10 py-2 bg-white dark:bg-gray-700">
                <input
                    type="text"
                    name="email"
                    placeholder="ایمیل خود را وارد کنید ..."
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="text-[10.5px] outline-none text-gray-600 dark:text-gray-300 dark:placeholder-gray-400 pr-2 w-full bg-transparent"
                />
                <button
                    disabled={loading}
                    type="submit"
                    className="absolute top-3 left-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white transition"
                >
                    <Send size={18} />
                </button>
            </div>

            {formik.touched.email && formik.errors.email && (
                <p className="text-xs text-red-500">{formik.errors.email}</p>
            )}
        </form>
    )
}
