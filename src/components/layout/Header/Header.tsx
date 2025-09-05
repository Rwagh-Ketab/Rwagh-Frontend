"use client";

import Link from "next/link";
import React, { useState, useEffect, useContext } from "react";
import { AppContext } from "../../../context/AppContext";
import Buttons_Main from "./Buttons";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import BASE_URL from "../../../const/config";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useTheme } from "next-themes";
import {
  Moon,
  Sun,
  Home,
  Search,
  ShoppingCart,
  User,
  BookPlus,
  Users,
  List,
  MoveLeft,
  ShoppingBag,
  Info,
  Phone,
  Gift,
  Percent,
  Bell,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { category } from "@/app/post/category";
import Head from "next/head";
import Image from "next/image";
import LOGO from '../../../assets/iconTransparent.png'
import { Hover } from "./HoverCard";
import { notifications } from "@/components/types/notification";
import toPersianDigits from "@/toPersionDigit";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [notification, setNotification] = useState<notifications>([])
  const [unreadNotificationCount, setUnreadNotificationCount] = useState<number>(0)
  const { setAccess, access } = useContext(AppContext);
  const [openCategories, setOpenCategories] = useState(false);
  const [openNotification, setOpenNotification] = useState(false);
  const { theme, setTheme } = useTheme();
  const [saerchTerm, setSearchTerm] = useState('')
  const router = useRouter();

  const fetchUserData = async () => {
    await axios
      .post(`${BASE_URL}/auth/refresh/`, {
        refresh: localStorage.getItem("refresh"),
      })
      .then((res) => {
        const data = res.data;
        localStorage.setItem("refresh", data.refresh);
        setAccess(data.access);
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

        setNotification(data.results)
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

  const fetchUnreadNotificationCount = async () => {
    await axios
      .get(`https://api.rwagh.ir/api/v1/notification/unread_notifications_count/`, {
        headers: {
          Authorization: `Bearer ${access}`
        }
      })
      .then(({ data }) => {
        setUnreadNotificationCount(data.unread_count)
      })
  };

  useEffect(() => {
    fetchUserData();

    const handleResize = () => {
      if (window.innerWidth > 760)
        setOpen(false)
    }
    window.addEventListener('resize', handleResize)

    return () =>
      window.removeEventListener('resize', handleResize)
  }, []);

  useEffect(() => {
    if (access) {
      fetchNotifications();
      fetchUnreadNotificationCount();
      fetchMarkNotification();
    }
  }, [access])


  const logout = async () => {
    try {
      await axios.post(
        `${BASE_URL}/auth/logout/`,
        { refresh: localStorage.getItem("refresh") },
        {
          headers: {
            ...(access && { Authorization: `Bearer ${access}` }),
            "Content-Type": "application/json",
          },
        }
      );
      localStorage.removeItem("refresh");
      setAccess('');
      toast.success("!با موفقیت خارج شدید");
    } catch { }
  };

  const navLinks = [
    { href: "/", icon: <Home size={18} />, text: "خانه" },
    { href: "/search", icon: <Search size={18} />, text: "جستجو" },
    { href: "/cart", icon: <ShoppingCart size={18} />, text: "سبد خرید" },
    { href: "/dashboard", icon: <User size={18} />, text: "پروفایل" },
  ];

  return (
    <div>
      <Head>
        <title>خانه | رواق</title>
        <meta name="description" content="خرید محصولات و کتاب‌های دیجیتال در رواق" />
        <meta name="keywords" content="کتاب، آموزش، محصولات دیجیتال، رواق" />
        <link rel="canonical" href="https://yourdomain.com/" />
        <meta property="og:title" content="خانه | رواق" />
        <meta property="og:description" content="خرید محصولات و کتاب‌های دیجیتال در رواق" />
        <meta property="og:url" content="https://yourdomain.com/" />
        <meta property="og:type" content="website" />
      </Head>
      <header className="relative bg-[#556B2F] md:mb-10 backdrop-blur border-b min-h-[30px] md:min-h-[120px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo & Theme Toggle */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden"
                    onClick={() => setOpen(true)}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-[#00A693]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 6h16M4 12h16M4 18h16"
                      />
                    </svg>
                  </Button>
                </SheetTrigger>
                {openCategories
                  ?
                  <SheetContent side="right" className="w-72 sm:w-80">
                    <div className="w-full flex justify-between items-center relative">
                      <h4 className="text-sm mt-3 px-4 font-medium text-right">لیست دسته بندی</h4>
                      <button className="text-[20px] absolute top-4 left-5" onClick={() => { setOpenCategories(false) }}><MoveLeft size={15} /></button>
                    </div>
                    <Separator />
                    <ScrollArea className="min-h-screen">
                      <div className="mt-4 space-y-2" dir="rtl">
                        {category.map((item) => (
                          <Link
                            key={item.value}
                            href={`/search?category=${item.value}`}
                            onClick={() => {
                              setOpenCategories(false)
                              setOpen(false)
                            }}
                            className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-200 px-4 py-1 mx-1 rounded-full transition hover:bg-gray-200 dark:hover:bg-gray-800 hover:text-black dark:hover:text-white whitespace-nowrap"
                          >
                            {item.display_name}
                          </Link>
                        ))}
                      </div>
                      <button
                        className="flex items-center justify-between px-4 py-2 rounded-md hover:bg-muted transition text-sm w-full"
                      >
                      </button>
                    </ScrollArea>
                  </SheetContent>
                  :
                  openNotification ?
                    <SheetContent side="right" className="w-72 sm:w-80">
                      <div className="w-full flex justify-between items-center relative">
                        <h4 className="text-sm mt-3 px-4 font-medium text-right">نوتیفیکیشن‌ها</h4>
                        <button className="text-[20px] absolute top-4 left-5" onClick={() => { setOpenNotification(false) }}><MoveLeft size={15} /></button>
                      </div>
                      <Separator />
                      <ScrollArea className="min-h-screen">
                        <div className="" dir="rtl">
                          <div className="max-h-full overflow-y-auto space-y-2 mx-2">
                            {
                              notification.length > 0 ? (
                                notification.map((n) => (
                                  <Link
                                    key={n.id}
                                    href={n.link.includes('/book') ? n.link : '/invoices?invoiceId=3'}
                                    onClick={() => setOpen(false)}
                                    className={`block rounded-lg p-2 border transition
                                ${n.is_read ? "bg-gray-100 dark:bg-gray-800 border-gray-300" : "bg-blue-50 dark:bg-blue-900 border-blue-300"}`}
                                  >
                                    <p className="text-sm font-medium">{n.message}</p>
                                    <div className="flex justify-between items-center mt-1 text-xs text-gray-500 dark:text-gray-400">
                                      <span>{n.type == 'invoice_seller' ? "خریدار" : n.type == 'invoice_buyer' ? 'فروشنده' : 'کتاب'}</span>
                                      <span>{toPersianDigits(new Date(n.created_at).toLocaleDateString("fa-IR"))}</span>
                                    </div>
                                  </Link>
                                ))
                              ) : (
                                <p className="text-sm text-center text-gray-500">هیچ نوتیفیکیشنی ندارید</p>
                              )
                            }
                          </div>

                        </div>
                        <button
                          className="flex items-center justify-between px-4 py-2 rounded-md hover:bg-muted transition text-sm w-full"
                        >
                        </button>
                      </ScrollArea>
                    </SheetContent>
                    : <SheetContent side="right" className="w-72 sm:w-80">
                      <SheetHeader>
                        <SheetTitle className="text-right flex justify-between items-center">
                          <Link href={'/'} onClick={() => {
                            setOpen(false)
                          }}>رواق
                          </Link>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() =>
                              setTheme(theme === "dark" ? "light" : "dark")
                            }
                          >
                            <Moon className="dark:hidden" />
                            <Sun className="hidden dark:inline-block" />
                          </Button>
                        </SheetTitle>
                      </SheetHeader>
                      <div className="mt-4 flex flex-col gap-3">
                        {navLinks.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => {
                              setOpen(false);
                            }}
                            className="flex items-center gap-2 px-4 py-2 rounded-md hover:bg-muted transition text-sm"
                          >
                            {link.icon}
                            {link.text}
                          </Link>
                        ))}

                        <button
                          className="flex items-center gap-2 px-4 py-2 rounded-md hover:bg-muted transition text-sm" onClick={() => { setOpenCategories(true) }}>
                          <List className="w-4 h-4" />
                          <span>دسته بندی</span>
                        </button>

                        {access &&
                          <button
                            className="flex items-center gap-2 px-4 py-2 rounded-md hover:bg-muted transition text-sm" onClick={() => { setOpenNotification(true) }}>
                            <Bell className="w-4 h-4" />
                            <span>نوتیفیکیشن‌ها</span>
                          </button>
                        }


                        {access && (
                          <Link
                            onClick={() => {
                              setOpen(false);
                            }}
                            href="/post"
                            className="flex items-center  gap-2 px-4 py-2 rounded-md hover:bg-muted transition text-sm text-[#00A693]"
                          >
                            <BookPlus size={18} />
                            افزودن کتاب جدید
                          </Link>
                        )}
                      </div>
                      <div className="mt-6 mx-3">
                        {access ? (
                          <Button
                            onClick={() => {
                              logout();
                              setOpen(false);
                            }}
                            variant="destructive"
                            className="w-full bg-[#CB1D11] hover:bg-[#a8170e]"
                          >
                            خروج از حساب
                          </Button>
                        ) : (
                          <Button
                            onClick={() => {
                              router.push("/login");
                              setOpen(false);
                            }}
                            className="w-full  bg-[#00A693] hover:bg-[#008974]"
                          >
                            ورود / ثبت‌نام
                          </Button>
                        )}
                      </div>
                    </SheetContent>
                }
              </Sheet>

              {/* {access ? (
                <Button
                  onClick={logout}
                  size="sm"
                  className="hidden md:flex bg-[#CB1D11] hover:bg-[#a8170e] text-white"
                >
                  خروج
                </Button>
              ) : loading ? (
                <Button disabled size="sm" className="hidden  md:flex opacity-50">
                  ورود / ثبت‌نام
                </Button>
              ) : (
                <Button
                  onClick={() => router.push("/login")}
                  size="sm"
                  className="hidden  md:flex bg-[#00A693] hover:bg-[#008974] text-white"
                >
                  ورود / ثبت‌نام
                </Button>
              )} */}
            </div>

          </div>

          <div className="absolute hidden md:flex w-full top-[95px] justify-center right-0">
            <div className="h-[52px] w-[949px] flex justify-between mx-auto bg-[#FFFFFF] dark:bg-[#1f2937] shadow-2xl rounded-3xl px-5">
              {/* منو سمت راست */}
              <div className="flex gap-7 justify-center items-center">
                {[
                  { title: 'خانه', icon: <Home size={16} color="#AFB9BD" /> },
                  { title: 'محصولات', icon: <ShoppingCart size={16} color="#AFB9BD" /> },
                  { title: 'معرفی', icon: <Users size={16} color="#AFB9BD" /> },
                  { title: 'درباره ما', icon: <Info size={16} color="#AFB9BD" /> },
                  { title: 'تماس ما', icon: <Phone size={16} color="#AFB9BD" /> },
                ].map((item, index) => (
                  <Link href={'/'} key={index} className="flex justify-center items-center gap-1">
                    <div>{item.icon}</div>
                    <h2 className="text-[#23404C] dark:text-gray-100">{item.title}</h2>
                  </Link>
                ))}
              </div>

              {/* منو سمت چپ */}
              <div className="flex gap-3 justify-center items-center">
                {[
                  { title: 'هدایای رواق', icon: <Gift color="#BE3B48" size={16} /> },
                  { title: 'جشنواره تخفیفات', icon: <Percent color="#BE3B48" size={16} /> },
                ].map((item, index) => (
                  <Link href={'/develop'} key={index} className="flex justify-center items-center gap-1">
                    <div>{item.icon}</div>
                    <h2 className="text-[#23404C] dark:text-gray-100">{item.title}</h2>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* نوار بالا شامل لوگو، دارک‌مود، جستجو و آیکون‌ها */}
          <div className="w-full flex items-center md:mt-[32px]">
            <div className="w-full gap-4 flex justify-between">
              {/* لوگو و سوییچ دارک‌مود */}
              <div className="relative">
                <Link href="/" className="text-xl font-bold text-[#EDE7D1] dark:text-white flex justify-center items-center">
                  <Image alt="logo" src={LOGO} width={100} height={100} className="w-[53px] md:w-[45px] h-[45px] rounded-full" />
                  <h3 className="text-[16px]">رواق</h3>
                </Link>
              </div>

              {/* کادر جستجو */}
              <div className="w-full md:w-[663px] flex border border-[#FAF9F6] dark:border-gray-700 rounded-xl justify-center items-center">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="جستجومحصولات"
                    className="w-full text-[#EDE7D1] dark:text-white text-[12px] bg-transparent outline-none pr-4 placeholder:text-[#EDE7D1] dark:placeholder:text-gray-400"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter')
                        if (saerchTerm)
                          router.push(`/search?query=${saerchTerm}`)
                    }}
                    onChange={(e) => {
                      setSearchTerm(e.target.value)
                    }}
                  />
                </div>
                <div className="flex justify-center items-center">
                  {/* <select
                    className="w-[120px] outline-none hidden md:flex text-[#EDE7D1] dark:text-gray-300 text-[12px] dark:border-gray-700 border-x border-[#] py-[13px] px-[12px] appearance-none bg-transparent"
                    onChange={(e) => {
                      const selectedValue = e.target.value;
                      if (selectedValue) {
                        router.push(`/search?category=${selectedValue}`);
                      }
                    }}
                  >
                    <option
                      value=""
                      className="text-gray-800 dark:text-gray-100 bg-white dark:bg-gray-700"
                    >
                      انتخاب دسته بندی
                    </option>
                    {category.map((item, index) => (
                      <option
                        value={item.value}
                        key={index}
                        className="text-gray-800 dark:text-gray-100 bg-white dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
                      >
                        {item.display_name}
                      </option>
                    ))}
                  </select> */}
                  <button className="p-3" onClick={() => {
                    if (saerchTerm)
                      router.push(`/search?query=${saerchTerm}`)
                  }}>
                    <Search size={20} color="#FAF9F6" />
                  </button>
                </div>
              </div>

              {/* آیکون‌های سمت چپ */}
              <div className="gap-5 hidden md:flex justify-between items-center">
                <Hover notification={notification} unreadCount={unreadNotificationCount} />
                <Link href={'/cart'} className="p-1 rounded-xl border-[1px] border-[#FAF9F6] dark:border-gray-700 w-[32px] h-[32px] flex justify-center items-center ">
                  <ShoppingBag color="#FAF9F6" size={20} />
                </Link>
                <Link href={'/dashboard'} className="p-1 rounded-xl border-[1px] border-[#FAF9F6] dark:border-gray-700 w-[32px] h-[32px] flex justify-center items-center ">
                  <User color="#FAF9F6" size={20} />
                </Link>
                <Button
                  variant="link"
                  size="icon"
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="p-1 rounded-xl border-[1px] border-[#FAF9F6] dark:border-gray-700 w-[32px] h-[32px] flex justify-center items-center "
                >
                  <Moon className="dark:hidden " color="#FAF9F6" />
                  <Sun className="hidden dark:inline-block" color="#FAF9F6" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <Toaster position="top-left" />
      <Buttons_Main />
    </div>
  );
}
