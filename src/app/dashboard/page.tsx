"use client"

import { UpdateAddressLineDialog, UpdatePostalCodeDialog } from "@/components/dashboard/UpdateAddressDialog"
import UpdateNameDialog from "@/components/dashboard/UpdateNameDialog"
import UpdatePhoneNumber from "@/components/dashboard/UpdatePhoneNumber"
import { AppContext } from "@/context/AppContext"
import toPersianDigits from "@/toPersianDigit"
import Link from "next/link"
import { useContext } from "react"

export default function UserInfo() {
    const { user } = useContext(AppContext)
    if (!user)
        return (
            <div className="flex items-center justify-center min-h-screen bg-white dark:bg-gray-900 px-4">
                <div className="text-center space-y-4">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                        برای مشاهده این صفحه، ابتدا وارد حساب کاربری خود شوید
                    </h3>
                    <Link
                        href="/login"
                        className="inline-block px-6 py-2 bg-green-1 text-white rounded-lg shadow hover:bg-green-1 transition text-sm"
                    >
                        ورود / عضویت
                    </Link>
                </div>
            </div>
        );

    return (
        <div className="min-h-screen flex flex-col items-center gap-6 px-4">
            {/* عنوان صفحه */}
            <h2 className="text-2xl font-bold text-foreground mt-10">
                اطلاعات حساب کاربری
            </h2>

            {/* کارت اطلاعات کاربر */}
            <div className="p-6 rounded-2xl bg-card shadow-md space-y-6">
                <p className="text-sm text-muted-foreground text-center">
                    اطلاعات ثبت شده شما در اینجا نمایش داده می‌شود.
                </p>

                <div className="space-y-5">
                    {/* نام */}
                    <div className="space-y-1">
                        <div className="flex justify-between items-center mx-3">
                            <h4 className="text-gray-500 font-medium">نام</h4>
                            <UpdateNameDialog />
                        </div>
                        <p className="border-b border-border p-2 rounded-sm bg-background">
                            {user?.first_name || "—"}
                        </p>
                    </div>


                    <div className="space-y-1">

                        <div className="flex justify-between items-center mx-3">
                            <h4 className="text-gray-500 font-medium">شماره تلفن</h4>
                            <UpdatePhoneNumber />
                        </div>
                        <p className="border-b border-border p-2 rounded-sm bg-background">
                            {toPersianDigits(user?.phone_number ? user?.phone_number : '') || "—"}
                        </p>
                    </div>

                    {/* آدرس */}
                    <div className="space-y-1">
                        <div className="flex justify-between items-center mx-3">
                            <h4 className="text-gray-500 font-medium">آدرس</h4>
                            <UpdateAddressLineDialog />
                        </div>
                        <p className="border-b border-border p-2 rounded-sm bg-background">
                            {user?.address_line || "—"}
                        </p>
                    </div>

                    {/* کد پستی */}
                    <div className="space-y-1"><div className="flex justify-between items-center mx-3">
                        <h4 className="text-gray-500 font-medium">کدپستی</h4>
                        <UpdatePostalCodeDialog />
                    </div>
                        <p className="border-border p-2 rounded-sm bg-background">
                            {toPersianDigits(user?.postal_code ? user?.postal_code : '—') || "—"}
                        </p>
                    </div>
                </div>
            </div>


            {/* <UpdateShabaAccount /> */}
            {/* دکمه حذف حساب */}
            {/* <div className="flex flex-col items-center gap-2 mt-4">
                <h4 className="text-[13px] text-muted-foreground">
                    می‌خواهی حساب کاربری‌ات را حذف کنی؟
                </h4>
                <button className="text-sm text-red-600 hover:text-white bg-transparent hover:bg-red-500 px-4 py-2 rounded-xl text-[12px] transition-all duration-300">
                    حذف حساب کاربری
                </button>
            </div> */}
        </div>
    )
}
