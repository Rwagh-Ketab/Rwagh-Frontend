"use client"

import {
  Dialog,
  DialogClose,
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

const nameSchema = Yup.object().shape({
  first_name: Yup.string()
    .required("نام الزامی است")
    .min(3, "نام باید حداقل ۳ کاراکتر باشد")
    .max(20, "نام نمی‌تواند بیشتر از ۲۰ کاراکتر باشد"),
})

export default function UpdateNameDialog() {
  const { access, user, setUser } = useContext(AppContext)
  const [loading, setLoading] = useState(false)
  const [errors_, setError] = useState<string[]>()
  const [open, setOpen] = useState(false)

  const formik = useFormik({
    initialValues: {
      first_name: user?.first_name || "",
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
        setUser((prev) => prev ? { ...prev, first_name: values.first_name } : null)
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
        <Pen size={15} color="#556B2F" />
      </DialogTrigger>
      <DialogContent className="sm:max-w-md rtl text-right">
        <h1 className="text-center">تغییر نام کاربری</h1>
        <form onSubmit={formik.handleSubmit} className="space-y-5">
          <div className="space-y-2">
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
