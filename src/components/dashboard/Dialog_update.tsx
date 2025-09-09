"use client"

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
import BASE_URL from "@/const/config"
import Image from "next/image"
import loading_svg from "../../assets/loading.svg"
import { Card, CardContent, CardHeader } from "../ui/card"

const validationSchema = Yup.object().shape({
  first_name: Yup.string()
    .required("نام الزامی است")
    .min(3, "نام باید حداقل ۳ کاراکتر باشد")
    .max(20, "نام نمی‌تواند بیشتر از ۲۰ کاراکتر باشد"),
  last_name: Yup.string()
    .required("نام خانوادگی الزامی است")
    .min(3, "نام خانوادگی باید حداقل ۳ کاراکتر باشد")
    .max(20, "نام خانوادگی نمی‌تواند بیشتر از ۲۰ کاراکتر باشد"),
  address_line: Yup
    .string()
    .max(250, "آدرس نمی‌تواند بیشتر از ۲۵۰ کاراکتر باشد."),
  postal_code: Yup
    .string()
    .matches(/^\d{10}$/, "کد پستی باید دقیقا ۱۰ رقم باشد.")
})

export function Dialog_update({
  first_name,
  last_name,
  setData,
  postal_code,
  address_line
}: {
  first_name?: string
  last_name?: string
  setData: React.Dispatch<
    React.SetStateAction<{
      first_name: string
      last_name: string
      phone_number: string
      address_line: string
      postal_code: string
    } | undefined>
  >
  postal_code?: string
  address_line?: string
}) {
  const [loading, setLoading] = useState(false)
  const [errors_, setError] = useState<string[]>()
  const { access } = useContext(AppContext)
  const [open, setOpen] = useState(false)

  const formik = useFormik({
    initialValues: {
      first_name: first_name || "",
      last_name: last_name || "",
      postal_code: postal_code || '',
      address_line: address_line || ""
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true)
      setError(undefined)

      console.log(values);


      try {
        const res = await axios.patch(`${BASE_URL}/account/me/`, values, {
          headers: {
            Authorization: `Bearer ${access}`,
            "Content-Type": "application/json",
          },
        })

        console.log(res);

        setData({
          first_name: values.first_name,
          last_name: values.last_name,
          phone_number: res.data.phone_number,
          postal_code: values.postal_code,
          address_line: values.address_line
        })

        setOpen(false)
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
    <Dialog open={open} onOpenChange={setOpen} modal={false}>
      <DialogTrigger asChild>
        <Card className="cursor-pointer hover:shadow-md transition duration-200 rounded">
          <CardHeader>
            <p className="text-sm text-muted-foreground font-medium">بروزرسانی مشخصات فردی</p>
          </CardHeader>
          <CardContent className="text-blue-600 dark:text-blue-400 font-semibold">
            رفتن به بروزرسانی →
          </CardContent>
        </Card>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md rtl text-right">
        <DialogHeader>
          <DialogTitle className="text-2xl text-foreground">ویرایش اطلاعات</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            لطفاً اطلاعات مورد نظر را وارد کرده و روی ذخیره کلیک کنید.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={formik.handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="first_name" className="text-foreground">
              نام
            </Label>
            <Input
              id="first_name"
              name="first_name"
              value={formik.values.first_name}
              onChange={formik.handleChange}
              className="bg-background border-muted text-foreground"
              placeholder="مثلاً محمد"
            />
            {formik.touched.first_name && formik.errors.first_name && (
              <p className="text-sm text-red-500">{formik.errors.first_name}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="last_name" className="text-foreground">
              نام خانوادگی
            </Label>
            <Input
              id="last_name"
              name="last_name"
              value={formik.values.last_name}
              onChange={formik.handleChange}
              className="bg-background border-muted text-foreground"
              placeholder="مثلاً رضایی"
            />
            {formik.touched.last_name && formik.errors.last_name && (
              <p className="text-sm text-red-500">{formik.errors.last_name}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="address_line" className="text-foreground">
              آدرس
            </Label>
            <Input
              id="address_line"
              name="address_line"
              value={formik.values.address_line}
              onChange={formik.handleChange}
              className="bg-background border-muted text-foreground"
              placeholder="مثلاً یزد، خیابان ..."
            />
            {formik.touched.address_line && formik.errors.address_line && (
              <p className="text-sm text-red-500">{formik.errors.address_line}</p>
            )}
          </div>

          {/* کد پستی */}
          <div className="space-y-2">
            <Label htmlFor="postal_code" className="text-foreground">
              کد پستی
            </Label>
            <Input
              id="postal_code"
              name="postal_code"
              value={formik.values.postal_code}
              onChange={formik.handleChange}
              className="bg-background border-muted text-foreground"
              placeholder="مثلاً ۸۹۱۴۵۶۷۸۹۰"
            />
            {formik.touched.postal_code && formik.errors.postal_code && (
              <p className="text-sm text-red-500">{formik.errors.postal_code}</p>
            )}
          </div>


          {errors_ && (
            <div className="text-sm text-red-500 space-y-1">
              {errors_.map((err, idx) => (
                <p key={idx}>{err}</p>
              ))}
            </div>
          )}

          <DialogFooter className="pt-4 gap-2 flex-row-reverse">
            <Button type="submit" disabled={loading} className="bg-[#00A693] text-white hover:bg-[#00998a]">
              {loading ? (
                <span className="flex items-center gap-2">
                  <Image src={loading_svg} alt="Loading" className="w-4 h-4 animate-spin" />
                  در حال ذخیره...
                </span>
              ) : (
                "ذخیره تغییرات"
              )}
            </Button>
            <DialogClose asChild>
              <Button variant="outline" type="button">
                انصراف
              </Button>
            </DialogClose>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
