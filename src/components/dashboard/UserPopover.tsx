'use client'

import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import Image from "next/image"
import Link from "next/link"
import { BookOpen, Receipt, ChevronLeft, Wallet, LogOut, User2 } from "lucide-react"
import toPersianDigits from "@/toPersionDigit"
import { useContext } from "react"
import { AppContext } from "@/context/AppContext"
import { Button } from "../ui/button"
import { User } from "@/types/User"

export function UserPopover({
	userData,
	handleLogout
}: {
	handleLogout: () => void,
	userData: User | null
	setUserData: React.Dispatch<
		React.SetStateAction<User | null>
	>
}) {
	const { access } = useContext(AppContext)

	return (
		<Popover>
			{/* Trigger (click to open) */}
			<PopoverTrigger asChild>
				<div className="p-1 rounded-xl border-[1px] border-[#FAF9F6] dark:border-gray-700 w-[32px] h-[32px] flex justify-center items-center ">
					<User2 color="#FAF9F6" size={20} /> </div>
			</PopoverTrigger>

			{/* Popover Content */}
			{access ? (<PopoverContent className="w-80 p-5 rounded-2xl shadow-xl bg-white dark:bg-gray-900 text-[15px]">

				{/* User Info */}
				<Link href={'/dashboard'} className="flex items-center justify-between mb-5">
					<div  className="flex items-center gap-3">
						<div className="size-[40px] bg-green-500 rounded-full flex items-center justify-center overflow-hidden">
							{userData?.profile ? (
								<Image
									alt="عکس"
									src={userData.profile}
									width={40}
									height={40}
									className="rounded-full object-cover"
								/>
							) : (
								<User2 size={22} className="text-white" />
							)}
						</div>
						<div>
							<h3 className="text-[16px] font-semibold">
								{userData?.first_name} {userData?.last_name}
							</h3>
							<p className="text-sm text-gray-500 dark:text-gray-400">
								{toPersianDigits(userData?.phone_number && userData?.phone_number || '')}
							</p>
						</div>
					</div>
					<ChevronLeft className="text-gray-400 w-5 h-5" />
				</Link>

				{/* User Details + Links */}
				<div className="space-y-3 text-[14px] sm:text-[15px] leading-relaxed">

					{/* موجودی حساب */}
					<div className="flex justify-between items-center px-1 py-2">
						<div className="flex items-center gap-2">
							<Wallet className=" w-5 h-5" />
							<h2 className="text-[15px]">موجودی حساب</h2>
						</div>
						<h2 className="text-sm text-gray-400">(موجودی 0 تومان)</h2>
					</div>

					<Separator className="border-gray-200" />

					{/* کتاب‌های من */}
					<Link
						href="/dashboard/mybook"
						className="flex items-center gap-2 rounded-xl hover:bg-gray-100 transition-colors px-1 py-2 dark:hover:text-black"
					>
						<BookOpen className=" w-5 h-5" />
						<h2 className="text-[15px] font-medium">کتاب‌های من</h2>
					</Link>

					{/* سفارش‌ها */}
					<Link
						href="/invoices"
						className="flex items-center gap-2 rounded-xl hover:bg-gray-100 transition-colors px-1 py-2 dark:hover:text-black"
					>
						<Receipt className="w-5 h-5" />
						<h2 className="text-[15px] font-medium">سفارش‌های من</h2>
					</Link>

					<Separator className="border-gray-200" />

					{/* خروج از حساب */}
					<button
						onClick={handleLogout}
						className="flex items-center gap-2 rounded-xl hover:bg-gray-100 transition-colors w-full text-left px-1 py-2 dark:hover:text-black"
					>
						<LogOut className="w-5 h-5" />
						<h2 className="text-[15px] font-medium">خروج از حساب کاربری</h2>
					</button>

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
