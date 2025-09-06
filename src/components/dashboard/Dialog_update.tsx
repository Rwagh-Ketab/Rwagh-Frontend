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
})

export function Dialog_update({
  first_name,
  last_name,
  setData,
}: {
  first_name?: string
  last_name?: string
  setData: React.Dispatch<
    React.SetStateAction<{
      first_name: string
      last_name: string
      phone_number: string
    } | undefined>
  >
}) {
  const [loading, setLoading] = useState(false)
  const [errors_, setError] = useState<string[]>()
  const { access } = useContext(AppContext)
  const [open, setOpen] = useState(false)

  const formik = useFormik({
    initialValues: {
      first_name: first_name || "",
      last_name: last_name || "",
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true)
      setError(undefined)

      try {
        const res = await axios.patch(`${BASE_URL}/account/me/`, values, {
          headers: {
            Authorization: `Bearer ${access}`,
            "Content-Type": "application/json",
          },
        })

        setData({
          first_name: res.data.first_name,
          last_name: res.data.last_name,
          phone_number: res.data.phone_number,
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
            رفتن به  →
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
