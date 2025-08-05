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
  Globe,
  FileText,
  BookOpen,
  Calendar,
  Book,
  Award,
  Star,
  Users,
  Music,
  Coffee,
  Feather,
  Archive,
  File,
  List,
  MoveLeft,
  ShoppingBag,
  Info,
  Phone,
  Gift,
  Percent,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { setAccess, access } = useContext(AppContext);
  const [openCategories, setOpenCategories] = useState(false);
  const { theme, setTheme } = useTheme();
  const [saerchTerm, setSearchTerm] = useState('')
  const router = useRouter();

  const categories = [
    { id: 1, title: "واژه‌نامه‌ عمومی و تخصصی", icon: <Home size={16} /> },
    { id: 2, title: "دائره‌المعارف", icon: <Globe size={16} /> },
    { id: 3, title: "فرهنگ‌ شرح‌حال", icon: <FileText size={16} /> },
    { id: 4, title: "کتابشناسی‌", icon: <BookOpen size={16} /> },
    { id: 5, title: "اطلس‌", icon: <Globe size={16} /> },
    { id: 6, title: "سالنامه‌", icon: <Calendar size={16} /> },
    { id: 7, title: "چکیده‌نامه‌", icon: <FileText size={16} /> }, // تغییر از FileText2 به FileText
    { id: 8, title: "کتاب مدرسه", icon: <Book size={16} /> },
    { id: 9, title: "کتاب کمک آموزشی", icon: <Award size={16} /> },
    { id: 10, title: "کتاب کنکور", icon: <Star size={16} /> },
    { id: 11, title: "کتاب دانشگاهی", icon: <Users size={16} /> },
    { id: 12, title: "هنری", icon: <Music size={16} /> },
    { id: 13, title: "انگیزشی", icon: <Coffee size={16} /> },
    { id: 14, title: "مجموعه اشعار", icon: <Feather size={16} /> },
    { id: 15, title: "زندگینامه", icon: <Archive size={16} /> },
    { id: 16, title: "مجموعه خاطرات", icon: <File size={16} /> },
    { id: 17, title: "داستانی", icon: <FileText size={16} /> },
  ];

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

  useEffect(() => {
    fetchUserData();
  }, []);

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
      <header className="relative bg-[#556B2F] backdrop-blur border-b min-h-[30px] md:min-h-[120px] mb-10">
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
                        {categories.map((item) => (
                          <Link
                            key={item.id}
                            href={`/search?category=${item.id}`}
                            onClick={() => {
                              setOpenCategories(false)
                              setOpen(false)
                            }}
                            className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-200 px-4 py-1 mx-1 rounded-full transition hover:bg-gray-200 dark:hover:bg-gray-800 hover:text-black dark:hover:text-white whitespace-nowrap"
                          >
                            {item.icon}
                            {item.title}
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
                  <div key={index} className="flex justify-center items-center gap-1">
                    <div>{item.icon}</div>
                    <h2 className="text-[#23404C] dark:text-gray-100">{item.title}</h2>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* نوار بالا شامل لوگو، دارک‌مود، جستجو و آیکون‌ها */}
          <div className="w-full flex items-center md:mt-[32px]">
            <div className="w-full gap-4 flex justify-between">
              {/* لوگو و سوییچ دارک‌مود */}
              <div className="flex justify-center items-center">
                <Link href="/" className="text-xl font-bold text-[#EDE7D1] dark:text-white">
                  رواق
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="hidden md:flex h-10 w-10 text-[#EDE7D1] dark:text-white"
                >
                  <Moon className="dark:hidden" />
                  <Sun className="hidden dark:inline-block" />
                </Button>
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
                  <select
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
                    {categories.map((item, index) => (
                      <option
                        value={item.id}
                        key={index}
                        className="text-gray-800 dark:text-gray-100 bg-white dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
                      >
                        {item.title}
                      </option>
                    ))}
                  </select>
                  <button className="p-3" onClick={()=>{
                    if(saerchTerm)
                      router.push(`/search?query=${saerchTerm}`)
                  }}>
                    <Search size={20} color="#FAF9F6" />
                  </button>
                </div>
              </div>

              {/* آیکون‌های سمت چپ */}
              <div className="gap-5 hidden md:flex justify-between items-center">
                <Link href={'/cart'} className="p-1 rounded-xl border-[1px] border-[#FAF9F6] dark:border-gray-700 w-[32px] h-[32px] flex justify-center items-center ">
                  <ShoppingBag color="#FAF9F6"  size={20}/>
                </Link>
                <Link href={'/dashboard'} className="p-1 rounded-xl border-[1px] border-[#FAF9F6] dark:border-gray-700 w-[32px] h-[32px] flex justify-center items-center ">
                  <User color="#FAF9F6"  size={20}/>
                </Link>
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
