'use client'

import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import Image from "next/image"
import Link from "next/link"
import { User, PhoneCall, MapPin, Mail, BookOpen, ArrowRight, Receipt, BookCheck } from "lucide-react"
import toPersianDigits from "@/toPersionDigit"
import { Dialog_update } from "@/components/dashboard/Dialog_update"
import { useContext } from "react"
import { AppContext } from "@/context/AppContext"
import { Button } from "../ui/button"

export function UserPopover({
    userData,
    setUserData,
    handleLogout
}: {
    handleLogout: () => void,
    userData: {
        first_name: string
        last_name: string
        phone_number: string
        address_line: string
        postal_code: string
        profile: string
    }
    setUserData: React.Dispatch<
        React.SetStateAction<{
            first_name: string
            phone_number: string
            last_name: string
            profile: string
            address_line: string
            postal_code: string
        }>
    >
}) {
    const { access } = useContext(AppContext)

    return (
        <Popover>
            {/* Trigger (click to open) */}
            <PopoverTrigger asChild>
                <div className="p-1 rounded-xl border-[1px] border-[#FAF9F6] dark:border-gray-700 w-[32px] h-[32px] flex justify-center items-center ">
                    <User color="#FAF9F6" size={20} /> </div>
            </PopoverTrigger>

            {/* Popover Content */}
            {access ? (
                <PopoverContent className="w-80 p-5 rounded-xl text-[15px]">
                    {/* User Info */}
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-14 h-14 bg-green-1 rounded-full flex items-center justify-center text-white">
                            {userData?.profile ? (
                                <Image
                                    alt="عکس"
                                    src={userData.profile}
                                    width={56}
                                    height={56}
                                    className="rounded-full"
                                />
                            ) : (
                                <User size={22} />
                            )}
                        </div>
                        <div>
                            <h3 className="font-semibold text-base">
                                {userData?.first_name} {userData?.last_name}
                            </h3>
                            <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                                <p>خوش آمدید</p>
                                <Dialog_update
                                    address_line={userData?.address_line}
                                    first_name={userData?.first_name}
                                    last_name={userData?.last_name}
                                    postal_code={userData?.postal_code}
                                    profile={userData?.profile}
                                    setData={setUserData}
                                />
                            </div>
                        </div>
                    </div>

                    <Separator className="my-3" />

                    {/* User Details + Links */}
                    <div className="space-y-3 text-[15px] leading-relaxed">
                        {userData?.phone_number && (
                            <div className="flex items-center gap-2">
                                <PhoneCall size={16} className="text-green-1" />
                                <span>{toPersianDigits(userData.phone_number)}</span>
                            </div>
                        )}

                        {userData?.address_line && (
                            <div className="flex items-center gap-2">
                                <MapPin size={16} className="text-green-1" />
                                <span>{userData.address_line}</span>
                            </div>
                        )}

                        {userData?.postal_code && (
                            <div className="flex items-center gap-2">
                                <Mail size={16} className="text-green-1" />
                                <span>کد پستی: {toPersianDigits(userData.postal_code)}</span>
                            </div>
                        )}

                        <Link href="/dashboard/mybook" className="flex items-center gap-2 hover:underline">
                            <BookOpen size={16} className="text-green-1" />
                            <span className="font-medium">کتاب‌های من</span>
                            <ArrowRight size={12} />
                        </Link>

                        <Link href="/invoices" className="flex items-center gap-2 hover:underline">
                            <Receipt size={16} className="text-green-1" />
                            <span className="font-medium">فاکتورهای من</span>
                            <ArrowRight size={12} />
                        </Link>

                        <Link href="/dashboard/mybook" className="flex items-center gap-2 hover:underline">
                            <BookCheck size={16} className="text-green-1" />
                            <span className="font-medium">افزودن کتاب جدید</span>
                            <ArrowRight size={12} />
                        </Link>

                        <Button variant="destructive" onClick={handleLogout} className="w-full mt-2 text-base">
                            خروج
                        </Button>
                    </div>
                </PopoverContent>
            ) : (
                <PopoverContent className="p-4">
                    <Link href={'/login'}>
                    <Button className="bg-green-1 text-lg w-full">ثبت نام / ورود</Button>
                    </Link>
                </PopoverContent>
            )}
        </Popover>
    )
}
