'use client'

import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import { BookOpen, Receipt, ChevronLeft, Wallet, LogOut, User2, BookCheck } from "lucide-react"
import { useContext, useState } from "react"
import { AppContext } from "@/context/AppContext"
import { Button } from "../ui/button"
import { User } from "@/types/User"
import ShowUserdata_phonenumber_image_name from "../ui/showUserdata_phonenumber_image_name"
import PostShabaAccount from "./PostShabaAccount"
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

	const [open, setOpen] = useState(false)

	return (
		<Popover open={open} onOpenChange={setOpen}>
			{/* Trigger (click to open) */}
			<PopoverTrigger asChild>
				<div onMouseEnter={() => setOpen(true)} className="p-1 rounded-xl border-[1px] border-[#FAF9F6] dark:border-gray-700 w-[32px] h-[32px] flex justify-center items-center ">
					<User2 color="#FAF9F6" size={20} />
				</div>
			</PopoverTrigger>

			{/* Popover Content */}
			{access ? (<PopoverContent
				onMouseLeave={() => setOpen(false)} className="w-80 p-5 rounded-2xl shadow-xl bg-white dark:bg-gray-900 text-[15px]">

				{/* User Info */}
				<Link href={'/dashboard'} className="flex items-center justify-between mb-5">
					{userData &&
						<ShowUserdata_phonenumber_image_name user={{ first_name: userData?.first_name, last_name: userData?.last_name, phone_number: userData?.phone_number, profile: userData?.profile }} />}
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
						{userData &&
							<h2 className="text-sm text-gray-400">(موجودی {Number(userData.balance).toLocaleString('fa-IR')} تومان)</h2>}
					</div>

					{userData && Number(userData.balance) > 5000 && <PostShabaAccount />}

					<Separator className="border-gray-200" />

					{/* کتاب‌های من */}
					<Link
						href="/dashboard/mybook"
						className="flex items-center gap-2 rounded-xl hover:bg-gray-100 transition-colors px-1 py-2 dark:hover:text-black"
					>
						<BookCheck className="w-5 h-5" />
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
					<Link
						href="/post"
						className="flex items-center gap-2 rounded-xl hover:bg-gray-100 transition-colors px-1 py-2 dark:hover:text-black"
					>
						<BookOpen className=" w-5 h-5" />
						<h2 className="text-[15px] font-medium">افزودن کتاب جدید</h2>
					</Link>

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
				<PopoverContent
					onMouseLeave={() => setOpen(false)} className="p-4">
					<Link href={'/login'}>
						<Button className="bg-green-1 text-lg w-full">ثبت نام / ورود</Button>
					</Link>
				</PopoverContent>
			)}
		</Popover>
	)
}
