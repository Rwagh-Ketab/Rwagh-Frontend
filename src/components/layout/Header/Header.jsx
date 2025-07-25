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
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";

export default function Header() {
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const { setAccess, access } = useContext(AppContext);
  const { theme, setTheme } = useTheme();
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
      .finally(() => {
        setLoading(false);
      });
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
      setAccess(null);
      toast.success("!با موفقیت خارج شدید");
    } catch {}
  };

  const navLinks = [
    { href: "/", icon: <Home size={18} />, text: "خانه" },
    { href: "/search", icon: <Search size={18} />, text: "جستجو" },
    { href: "/cart", icon: <ShoppingCart size={18} />, text: "سبد خرید" },
    { href: "/dashboard", icon: <User size={18} />, text: "پروفایل" },
  ];

  return (
    <div>
      <header className="bg-white dark:bg-black/80 backdrop-blur border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo & Theme Toggle */}
          <div className="flex items-center gap-4">
            <Link href="/" className="text-xl font-bold text-[#00A693]">
              رواق
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="hidden md:flex h-10 w-10 text-[#00A693]"
            >
              <Moon className="dark:hidden" />
              <Sun className="hidden dark:inline-block" />
            </Button>
          </div>

          {/* Search Box */}
          <Input
            placeholder="جستجوی کتاب"
            className="hidden md:block w-1/3 rounded-md"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                console.log(e.currentTarget.value);
              }
            }}
          />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#00A693] transition"
              >
                {link.icon}
                <span>{link.text}</span>
              </Link>
            ))}
          </nav>

          {/* Buttons */}
          <div className="flex items-center gap-3">
            {/* Mobile Menu */}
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
              <SheetContent side="left" className="w-72 sm:w-80">
                <SheetHeader>
                  <SheetTitle className="text-right flex justify-between items-center">
                    <span>منو</span>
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
                      className="flex  items-center gap-2 px-4 py-2 rounded-md hover:bg-muted transition text-sm"
                    >
                      {link.icon}
                      {link.text}
                    </Link>
                  ))}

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
            </Sheet>

            {/* Desktop Auth Buttons */}
            {access ? (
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
            )}
          </div>
        </div>
      </header>

      <Toaster position="top-left" />
      <Buttons_Main />
    </div>
  );
}
