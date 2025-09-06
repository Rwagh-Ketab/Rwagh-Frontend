'use client'
import { notifications } from "@/components/types/notification"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { AppContext } from "@/context/AppContext"
import axios from "axios"
import { Bell } from "lucide-react"
import Link from "next/link"
import { useContext, useEffect, useState } from "react"

export default function NotificationPopover() {

  const [notifications, setNotifications] = useState<notifications>([])
  const [unreadCount, setUnreadCount] = useState<number>(0)
  const { access } = useContext(AppContext)
  const [width, setWidth] = useState<number>(typeof window !== "undefined" ? window.innerWidth : 0)

  const fetchUnreadNotificationCount = async () => {
    await axios
      .get(`https://api.rwagh.ir/api/v1/notification/unread_notifications_count/`, {
        headers: {
          Authorization: `Bearer ${access}`
        }
      })
      .then(({ data }) => {
        console.log('unreadNotife', data);

        console.log(data);

        setUnreadCount(data.unread_count)
      })
  };

  const fetchMarkNotification = async () => {
    await axios
      .post(`https://api.rwagh.ir/api/v1/notification/mark-as-read/`, {}, {
        headers: {
          Authorization: `Bearer ${access}`
        }
      })
      .then(({ data }) => {
        console.log(data);
      })
  };

  const fetchNotifications = async () => {
    await axios
      .get(`https://api.rwagh.ir/api/v1/notification/notifications/`, {
        headers: {
          Authorization: `Bearer ${access}`
        }
      })
      .then(({ data }) => {
        console.log('notifications');
        console.log(data);

        setNotifications(data)
      })
  };

  useEffect(() => {
    if (access) {
      fetchNotifications();
      fetchUnreadNotificationCount();
    }
  }, [access])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 640) {
        setWidth(400)
      } else {
        setWidth(window.innerWidth)
      }
    }

    window.addEventListener("resize", handleResize)

    // مقدار اولیه همون لحظه آپدیت بشه
    handleResize()

    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  const [open, setOpen] = useState(false)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          className="relative md:p-1 rounded-xl md:border-[1px] md:border-[#FAF9F6] md:dark:border-gray-700 md:size-[32px] flex md:justify-center md:items-center "
          onClick={() => {
            setUnreadCount(0);
            setOpen(true)
            fetchMarkNotification();
          }}
        >
          <Bell className="text-black md:text-[#FAF9F6]" size={20} />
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


      <PopoverContent className="p-2 space-y-2" style={{ width: `${width - 15}px ` }}>
        <h4 className="text-sm font-bold border-b pb-2">اعلان‌ها</h4>
        <div className="max-h-80 overflow-y-auto space-y-2 overflow-hidden">
          {notifications.length > 0 ? (
            notifications.map((n) => (
              <Link
                key={n.id}
                onClick={() => { setOpen(false) }}
                href={
                  n.link.includes("/book")
                    ? n.link
                    : `/invoices?invoiceId=${n.link}`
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
