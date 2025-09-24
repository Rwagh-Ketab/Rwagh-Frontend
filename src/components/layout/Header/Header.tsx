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
  SheetTrigger,
} from "@/components/ui/sheet";
import { useTheme } from "next-themes";
import {
  Moon,
  Sun,
  Home,
  Search,
  ShoppingCart,
  List,
  MoveLeft,
  ShoppingBag,
  Phone,
  Gift,
  Percent,
  BookOpen,
  Receipt,
  LogIn,
  ChevronRight,
  ChevronLeft,
  Wallet,
  LogOut,
  Headset,
  FileText,
  BookOpenCheck,
  Store,
  LogInIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { category } from "@/app/(root)/post/category";
import Head from "next/head";
import Image from "next/image";
import LOGO from '../../../assets/iconTransparent.png'
import NotificationPopover from "./NotificationPopover";
import { UserPopover } from "@/components/dashboard/UserPopover";
import ShowUserdata_phonenumber_image_name from "@/components/ui/showUserdata_phonenumber_image_name";
import CategoryPopover from "./categoryPopover";
import PostShabaAccount from "@/components/dashboard/PostShabaAccount";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { setAccess, access, setUser, user } = useContext(AppContext);
  const [openCategories, setOpenCategories] = useState(false);
  const { theme, setTheme } = useTheme();
  const [searchTerm, setSearchTerm] = useState('')
  const router = useRouter();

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
      setUser(data)
    });
  }

  useEffect(() => {
    if (access)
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
  ];

  if (!access) {
    navLinks.unshift({ href: '/login', icon: <LogIn size={18} />, text: 'ورود به رواق' });
  }

  // تابع برای خروج کاربر
  const handleLogout = () => {
    localStorage.removeItem("refresh");
    localStorage.removeItem('access')
    setAccess('');
    setUser({ first_name: '', last_name: '', phone_number: '', postal_code: '', address_line: '', profile: '', balance: '', telegram_id: '', eitaa_id: '', show_phone_number: true });
    setOpen(false);
    router.push("/");
  };

  return (
    <div>
      <Head>
        <meta name="description" content="خرید محصولات و کتاب‌های دیجیتال در رواق" />
        <meta name="keywords" content="کتاب، آموزش، محصولات دیجیتال، رواق" />
        <link rel="canonical" href="https://yourdomain.com/" />
        <meta property="og:title" content="خانه | رواق" />
        <meta property="og:description" content="خرید محصولات و کتاب‌های دیجیتال در رواق" />
        <meta property="og:url" content="https://yourdomain.com/" />
        <meta property="og:type" content="website" />
      </Head>
      <header className="relative bg-green-1 backdrop-blur border-b min-h-[30px] md:min-h-[120px] md:mb-10">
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
                      className="h-6 w-6 text-gray-300"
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
                  <SheetContent side="right" className="w-60 sm:w-80">
                    <div className="w-full flex justify-between items-center relative">
                      <h4 className="text-[12px] mt-3 px-4 font-medium text-right">لیست دسته بندی</h4>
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
                            className="flex items-center gap-2 text-[12px] text-gray-700 dark:text-gray-200 px-4 py-1 mx-1 rounded-full transition hover:bg-gray-200 dark:hover:bg-gray-800 hover:text-black dark:hover:text-white whitespace-nowrap"
                          >
                            {item.display_name}
                          </Link>
                        ))}
                      </div>
                      <button
                        className="flex items-center justify-between px-4 py-2 rounded-md hover:bg-muted transition text-[12px] w-full"
                      >
                      </button>
                    </ScrollArea>
                  </SheetContent>
                  :
                  <SheetContent side="right" className="min-h-full w-65 p-4">
                    <ScrollArea dir="rtl" className="h-[calc(100vh-2rem)]">
                      <div className="flex flex-col gap-4">

                        {/* هدر */}
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <button onClick={() => setOpen(false)}>
                              <ChevronRight size={18} className="text-gray-500" />
                            </button>
                            <Link href="/" className="text-xl font-bold" onClick={() => setOpen(false)}>
                              رواق
                            </Link>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                          >
                            <Moon className="dark:hidden" />
                            <Sun className="hidden dark:inline-block" />
                          </Button>
                        </div>

                        {!access &&
                          <>
                            <Link href="/login" onClick={() => setOpen(false)} className="flex items-center gap-2">
                              <LogInIcon size={18} />
                              <span className="text-[12px]">ورود به رواق</span>
                            </Link>
                            <Separator />
                          </>
                        }

                        {/* اطلاعات کاربر */}
                        {access && (
                          <>
                            <Link href={'/dashboard'} onClick={() => { setOpen(false) }} className="flex justify-between items-center w-full mb-2">
                              {user &&
                                <ShowUserdata_phonenumber_image_name user={{ first_name: user?.first_name, last_name: user?.last_name, phone_number: user?.phone_number, profile: user?.profile }} />}
                              <ChevronLeft className="text-gray-500" size={20} />
                            </Link>

                            {/* موجودی حساب */}
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-2">
                                <Wallet size={18} />
                                <h2 className="text-[12px] font-medium">موجودی حساب</h2>
                              </div>
                              {user &&
                                <h2 className="text-[12px] text-gray-400">(موجودی {Number(user.balance).toLocaleString('fa-IR')} تومان)</h2>}
                            </div>

                            {user && Number(user.balance) > 5000 && <PostShabaAccount />}

                            <NotificationPopover setOpenSheet={setOpen} />

                            <Separator />
                          </>
                        )}

                        {/* لینک‌ها */}
                        <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2">
                          <Store size={18} />
                          <span className="text-[12px]">بازارچه</span>
                        </Link>

                        <Link href="/search" onClick={() => setOpen(false)} className="flex items-center gap-2">
                          <BookOpen size={18} />
                          <span className="text-[12px]">همه کتاب‌ها</span>
                        </Link>

                        <button onClick={() => setOpenCategories(true)} className="flex items-center gap-2">
                          <List size={18} />
                          <span className="text-[12px]">دسته‌بندی‌ها</span>
                        </button>

                        <Separator />

                        {access && <>
                          <Link href="/dashboard/mybook" onClick={() => setOpen(false)} className="flex items-center gap-2">
                            <BookOpenCheck size={18} />
                            <span className="text-[12px]">کتاب‌های من</span>
                          </Link>

                          <Link href="/cart" onClick={() => setOpen(false)} className="flex items-center gap-2">
                            <ShoppingCart size={18} />
                            <span className="text-[12px]">سبد خرید</span>
                          </Link>

                          <Link href="/invoices" onClick={() => setOpen(false)} className="flex items-center gap-2">
                            <Receipt size={18} />
                            <span className="text-[12px]">سفارش‌های من</span>
                          </Link>

                          <Separator /></>}

                        <Link href="/article" onClick={() => setOpen(false)} className="flex items-center gap-2">
                          <FileText size={18} />
                          <span className="text-[12px]">معرفی کتاب</span>
                        </Link>

                        <Link href="/contact" onClick={() => setOpen(false)} className="flex items-center gap-2">
                          <Headset size={18} />
                          <span className="text-[12px]">ارتباط با پشتیبانی</span>
                        </Link>

                        {access && <button
                          onClick={handleLogout}
                          className="flex items-center gap-2"
                        >
                          <LogOut size={18} />
                          <span className="text-[12px]">خروج از حساب کاربری</span>
                        </button>}
                      </div>
                    </ScrollArea>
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
                {/* {[
                  { title: 'بازارچه', icon: <Home size={16} color="#AFB9BD" />, to: '/' },
                  { title: 'همه کتاب ها', icon: <ShoppingCart size={16} color="#AFB9BD" />, to: '/search' },
                  { title: 'معرفی', icon: <Users size={16} color="#AFB9BD" />, to: '/article' },
                  { title: 'تماس با پشتیبانی', icon: <Phone size={16} color="#AFB9BD" />, to: '/contact' },
                ].map((item, index) => (
                  <Link href={item.to} key={index} className="flex justify-center items-center gap-1">
                    <div>{item.icon}</div>
                    <h2 className="text-[#23404C] dark:text-gray-100">{item.title}</h2>
                  </Link>
                ))} */}

                <Link href={'/'} className="flex justify-center items-center gap-1">
                  <Home size={16} color="#AFB9BD" />
                  <h2 className="text-[#23404C] dark:text-gray-100">بازارچه</h2>
                </Link>

                <CategoryPopover />

                <Link href={'/contact'} className="flex justify-center items-center gap-1">
                  <Phone size={16} color="#AFB9BD" />
                  <h2 className="text-[#23404C] dark:text-gray-100">تماس با پشتیبانی</h2>
                </Link>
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
              <div className="w-full md:w-[663px] flex border-2 rounded-4xl justify-center">
                <div className="flex-1 flex">
                  <input
                    type="text"
                    placeholder="جست‌و‌جو در رواق"
                    value={searchTerm}
                    className="w-full text-[#EDE7D1] dark:text-white text-[13px] bg-transparent outline-none pr-4 placeholder:text-gray-100 dark:placeholder:text-gray-400"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter')
                        if (searchTerm) {
                          router.push(`/search?query=${searchTerm}`)
                          setSearchTerm('')
                        }
                    }}
                    onChange={(e) => {
                      setSearchTerm(e.target.value)
                    }}
                  />
                </div>

                <div className="flex justify-center items-center text-[#EDE7D1]">
                  <button className="p-3" onClick={() => {
                    if (searchTerm)
                      router.push(`/search?query=${searchTerm}`)
                  }}>
                    <Search size={20} />
                  </button>
                </div>
              </div>
              {/* آیکون‌های سمت چپ */}
              <div className="gap-5 hidden md:flex justify-between items-center">
                <NotificationPopover setOpenSheet={setOpen} />
                <Link href={'/cart'} className="p-1 rounded-xl border-[1px] border-[#FAF9F6] dark:border-gray-700 w-[32px] h-[32px] flex justify-center items-center ">
                  <ShoppingBag color="#FAF9F6" size={20} />
                </Link>
                <UserPopover userData={user} setUserData={setUser} handleLogout={handleLogout} />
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

      {/* <div className="w-full h-10 bg-red-300 bg-cream dark:bg-black"></div> */}

      <Toaster position="top-left" />
      <Buttons_Main />
    </div>
  );
}