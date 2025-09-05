'use client'
import { notifications } from "@/components/types/notification"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Bell } from "lucide-react"
import Link from "next/link"

export default function NotificationPopover({
  notification,
  unreadCount,
  setUnreadCount
}: {
  notification: notifications
  unreadCount: number
  setUnreadCount : React.Dispatch<React.SetStateAction<number>>
}) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          className="relative p-1 rounded-xl border-[1px] border-[#FAF9F6] dark:border-gray-700 size-[32px] flex justify-center items-center "
          onClick={() => {
            setUnreadCount(0);
          }}
        >
          <Bell color="#FAF9F6" size={20} />
          {unreadCount > 0 && (
            <span
              className="absolute -top-1.5 -right-1.5 flex items-center justify-center 
                w-5 h-5 rounded-full bg-red-600 text-white dark:text-white 
                text-[11px] font-medium leading-none"
            >
              {unreadCount.toLocaleString("fa-IR")}
            </span>
          )}
        </button>
      </PopoverTrigger>

      <PopoverContent className="w-96 p-2 space-y-2" align="end">
        <h4 className="text-sm font-bold border-b pb-2">اعلان‌ها</h4>
        <div className="max-h-80 overflow-y-auto space-y-2">
          {notification.length > 0 ? (
            notification.map((n) => (
              <Link
                key={n.id}
                href={
                  n.link.includes("/book")
                    ? n.link
                    : "/invoices?invoiceId=3"
                }
                className={`block rounded-lg p-2 border transition
                  ${n.is_read
                    ? "bg-gray-100 dark:bg-gray-800 border-gray-300"
                    : "bg-blue-50 dark:bg-blue-900 border-blue-300"
                  }`}
              >
                <p className="text-sm font-medium">{n.message}</p>
                <div className="flex justify-between items-center mt-1 text-xs text-gray-500 dark:text-gray-400">
                  <span>
                    {n.type == "invoice_seller"
                      ? "خریدار"
                      : n.type == "invoice_buyer"
                        ? "فروشنده"
                        : "کتاب"}
                  </span>
                  <span>
                    {new Date(n.created_at).toLocaleDateString("fa-IR")}
                  </span>
                </div>
              </Link>
            ))
          ) : (
            <p className="text-sm text-center text-gray-500">
              هیچ اعلانی ندارید
            </p>
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}
