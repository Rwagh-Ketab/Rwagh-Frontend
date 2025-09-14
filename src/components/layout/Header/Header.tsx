"use client";

import Link from "next/link";
import React, { useState, useEffect, useContext } from "react";
import { AppContext } from "../../../context/AppContext";
import Buttons_Main from "./Buttons";
import axios from "axios";
import { Toaster } from "react-hot-toast";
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
  Users,
  List,
  MoveLeft,
  ShoppingBag,
  Info,
  Phone,
  Gift,
  Percent,
  MapPin,
  Mail,
  PhoneCall,
  BookOpen,
  Receipt,
  ArrowRight,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { category } from "@/app/post/category";
import Head from "next/head";
import Image from "next/image";
import LOGO from '../../../assets/iconTransparent.png'
import NotificationPopover from "./NotificationPopover";
import toPersianDigits from "@/toPersionDigit";
import { Dialog_update } from "@/components/dashboard/Dialog_update";
import { UserPopover } from "@/components/dashboard/UserPopover";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { setAccess, access } = useContext(AppContext);
  const [openCategories, setOpenCategories] = useState(false);
  const { theme, setTheme } = useTheme();
  const [saerchTerm, setSearchTerm] = useState('')
  const router = useRouter();
  const [userData, setUserData] = useState<{ first_name: string, phone_number: string, last_name: string, profile: string, address_line: string, postal_code: string }>({ first_name: '', last_name: '', phone_number: '', postal_code: '', address_line: '', profile: '' })

  const fetchRefreshToken = async () => {
    try {
      const refreshResponse = await axios.post(`${BASE_URL}/auth/refresh/`, {
        refresh: localStorage.getItem("refresh"),
      });

      const data = refreshResponse.data;
      localStorage.setItem("refresh", data.refresh);
      setAccess(data.access)
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  const fetchUserData = async () => {
    await axios.get(`${BASE_URL}/account/me/`, {
      headers: { Authorization: `Bearer ${access}` }
    }).then(({ data }) => {
      setUserData(data)
    });
  }

  useEffect(() => {
    fetchUserData()
  }, [access])


  useEffect(() => {
    if (localStorage.getItem("refresh")) {
      fetchRefreshToken();
    }

    const handleResize = () => {
      if (window.innerWidth > 760)
        setOpen(false)
    }
    window.addEventListener('resize', handleResize)

    return () =>
      window.removeEventListener('resize', handleResize)
  }, []);

  const navLinks = [
    { href: "/", icon: <Home size={18} />, text: "خانه" },
    { href: "/search", icon: <Search size={18} />, text: "جستجو" },
    { href: "/cart", icon: <ShoppingCart size={18} />, text: "سبد خرید" },
    { href: "/dashboard", icon: <User size={18} />, text: "پروفایل" },
  ];

  // تابع برای خروج کاربر
  const handleLogout = () => {
    localStorage.removeItem("refresh");
    setAccess('');
    setUserData({ first_name: '', last_name: '', phone_number: '', postal_code: '', address_line: '', profile: '' });
    setOpen(false);
    router.push("/");
  };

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
      <header className="relative bg-[#556B2F] backdrop-blur border-b min-h-[30px] md:min-h-[120px]">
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
                  <SheetContent side="right" className="w-72 sm:w-80">
                    <SheetHeader>
                      <SheetTitle className="text-right flex justify-between items-center text">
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

                    {/* بخش اطلاعات کاربر */}
                    {access && (
                      <div className="mt-4 p-4 rounded-lg">
                        <div className="flex justiy-between w-full">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-12 h-12 bg-green-1 rounded-full flex items-center justify-center text-white">
                              {userData.profile ?
                                <Image alt="عکس" src={userData.profile} width={48} height={48} className="rounded-full" />
                                : <User size={20} />
                              }
                            </div>
                            <div>
                              <h3 className="font-medium text-sm">{userData.first_name} {userData.last_name}</h3>
                              <div className="text-xs text-gray-500 dark:text-gray-400 flex justify-center items-center gap-1">
                                <p>خوش آمدید</p>
                                <Dialog_update address_line={userData.address_line} first_name={userData.first_name} last_name={userData.last_name} postal_code={userData.postal_code} profile={userData.profile} setData={setUserData} />
                              </div>
                            </div>
                          </div>
                        </div>

                        <Separator className="my-2" />

                        <div className="space-y-2 text-xs">
                          {userData.phone_number && (
                            <div className="flex items-center gap-2">
                              <PhoneCall size={14} className="text-green-1" />
                              <span>{toPersianDigits(userData.phone_number)}</span>
                            </div>
                          )}

                          {userData.address_line && (
                            <div className="flex items-center gap-2">
                              <MapPin size={14} className="text-green-1" />
                              <span>{userData.address_line}</span>
                            </div>
                          )}

                          {userData.postal_code && (
                            <div className="flex items-center gap-2">
                              <Mail size={14} className="text-green-1" />
                              <span>کد پستی: {toPersianDigits(userData.postal_code)}</span>
                            </div>
                          )}

                          <Link href={'/dashboard/mybook'} onClick={() => { setOpen(false) }} className="flex items-center gap-2">
                            <BookOpen size={14} className="text-green-1" />
                            <span>کتابهای من</span>
                            <ArrowRight size={10} />
                          </Link>


                          <Link href={'/invoices'} onClick={() => { setOpen(false) }} className="flex items-center gap-2">
                            <Receipt size={14} className="text-green-1" />
                            <span>فاکتورهای من</span>
                            <ArrowRight size={10} />
                          </Link>

                        </div>
                      </div>
                    )}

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
                    </div>
                    <div className="mt-6 mx-3">
                      {!access ? (
                        <Button
                          onClick={() => {
                            router.push("/login");
                            setOpen(false);
                          }}
                          className="w-full  bg-[#00A693] hover:bg-[#008974]"
                        >
                          ورود / ثبت‌نام
                        </Button>)
                        : (
                          <Button
                            onClick={handleLogout}
                            className="w-full mt-3 bg-red-600 hover:bg-red-700 text-white text-xs"
                            size="sm"
                          >
                            خروج از حساب
                          </Button>)
                      }
                    </div>
                  </SheetContent>
                }
              </Sheet>
            </div>
          </div>

          {/* بقیه کد بدون تغییر */}
          <div className="absolute hidden md:flex w-full top-[95px] justify-center right-0">
            <div className="h-[52px] w-[949px] flex justify-between mx-auto bg-[#FFFFFF] dark:bg-[#1f2937] rounded-3xl px-5">
              {/* منو سمت راست */}
              <div className="flex gap-7 justify-center items-center">
                {[
                  { title: 'خانه', icon: <Home size={16} color="#AFB9BD" />, to: '/' },
                  { title: 'کتابها درهرجا', icon: <ShoppingCart size={16} color="#AFB9BD" />, to: '/search' },
                  { title: 'معرفی', icon: <Users size={16} color="#AFB9BD" />, to: '/article' },
                  { title: 'درباره ما', icon: <Info size={16} color="#AFB9BD" />, to: '/about' },
                  { title: 'تماس ما', icon: <Phone size={16} color="#AFB9BD" />, to: '/contact' },
                ].map((item, index) => (
                  <Link href={item.to} key={index} className="flex justify-center items-center gap-1">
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
          <div className="w-full flex items-center md:mt-[32px] justify-center">
            <div className="w-full gap-4 flex justify-between items-center">
              {/* لوگو و سوییچ دارک‌مود */}
              <div className="relative">
                <Link href="/" className="text-xl font-bold text-[#EDE7D1] dark:text-white flex justify-center items-center">
                  <Image alt="logo" src={LOGO} width={100} height={100} className="w-[53px] md:w-[45px] h-[45px] rounded-full" />
                  <h3 className="text-[16px]">رواق</h3>
                </Link>
              </div>

              {/* کادر جستجو */}
              <div className="w-full md:w-[663px] flex border border-[#FAF9F6] dark:border-gray-700 rounded-xl justify-center ">
                <div className="flex-1 flex ">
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
                <NotificationPopover />
                <Link href={'/cart'} className="p-1 rounded-xl border-[1px] border-[#FAF9F6] dark:border-gray-700 w-[32px] h-[32px] flex justify-center items-center ">
                  <ShoppingBag color="#FAF9F6" size={20} />
                </Link>
                <UserPopover userData={userData} setUserData={setUserData} handleLogout={handleLogout} />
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
      <div className="w-full h-10 bg-red-300 bg-cream dark:bg-black"></div>

      <Toaster position="top-left" />
      <Buttons_Main />
    </div>
  );
}