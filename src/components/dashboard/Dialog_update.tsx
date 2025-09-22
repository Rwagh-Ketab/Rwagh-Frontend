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
import { Pen } from "lucide-react"

const validationSchema = Yup.object().shape({
  first_name: Yup.string()
    .required("نام الزامی است")
    .min(3, "نام باید حداقل ۳ کاراکتر باشد")
    .max(20, "نام نمی‌تواند بیشتر از ۲۰ کاراکتر باشد"),
  address_line: Yup
    .string()
    .max(250, "آدرس نمی‌تواند بیشتر از ۲۵۰ کاراکتر باشد."),
  postal_code: Yup
    .string()
    .matches(/^\d{10}$/, "کد پستی باید دقیقا ۱۰ رقم باشد.")
})

export function Dialog_update() {
  const [loading, setLoading] = useState(false)
  const [errors_, setError] = useState<string[]>()
  const { access, user, setUser } = useContext(AppContext)
  const [open, setOpen] = useState(false)

  const formik = useFormik({
    initialValues: {
      first_name: user?.first_name || "",
      postal_code: user?.postal_code || '',
      address_line: user?.address_line || ""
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

        setUser(pre => {
          if (pre)
            return {
              first_name: values.first_name,
              last_name: '',
              phone_number: res.data.phone_number,
              postal_code: values.postal_code,
              address_line: values.address_line,
              profile: pre.profile,
              balance: pre.balance
            }
          else
            return {
              first_name: values.first_name,
              last_name: '',
              phone_number: res.data.phone_number,
              postal_code: values.postal_code,
              address_line: values.address_line,
              profile: '',
              balance: '0'
            }
        }
        )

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
        <Pen size={15} color="#556B2F" />
      </DialogTrigger>

      <DialogContent className="sm:max-w-md rtl text-right">

        <DialogHeader>
          <DialogTitle className="text-2xl text-foreground text-right">ویرایش اطلاعات</DialogTitle>
          <DialogDescription className="text-muted-foreground text-right">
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

          <DialogFooter className="pt-4 gap-2 flex-row-reverse text-right w-full">
            <Button type="submit" disabled={loading} className="bg-[#00A693] text-white hover:bg-[#00998a] w-[50%]">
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
              <Button variant="outline" type="button" className="w-[50%]">
                انصراف
              </Button>
            </DialogClose>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog >
  )
}
