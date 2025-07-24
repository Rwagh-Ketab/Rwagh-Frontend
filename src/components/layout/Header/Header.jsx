"use client";

import Link from "next/link";
import React, { useState, useEffect, useContext } from "react";
import { AppContext } from "../../../context/AppContext";
import Buttons_Main from "./Buttons";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faCartShopping,
  faUser,
  faMagnifyingGlass,
  faPlusCircle,
} from "@fortawesome/free-solid-svg-icons";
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
import { Moon, Sun } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";

export default function Header() {
  const [loading, setLoading] = useState(true);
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
        console.log(data);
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
        {
          refresh: localStorage.getItem("refresh"),
        },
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
    { href: "/", icon: faHouse, text: "خانه" },
    { href: "/search", icon: faMagnifyingGlass, text: "جستجو" },
    { href: "/cart", icon: faCartShopping, text: "سبد خرید" },
    { href: "/dashboard", icon: faUser, text: "پروفایل" },
  ];

  return (
    <div className="">
      <header className=" px-3 top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex gap-3 justify-center items-center">
            <Link href="/" className="order-2">
              <h2 className="text-xl">رواق</h2>
            </Link>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-full h-10 w-10 md:relative hidden md:flex order-1"
              aria-label="Toggle theme"
            >
              <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <Sun className="absolute h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </div>
          <Input
            className="mx-3 md:w-1/3"
            placeholder="جستجوی کتاب"
            onKeyDown={(e) => {
              if (e.key == "Enter") {
                console.log(e.target.value);
              }
            }}
          />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center px-2 py-1 justify-center gap-2 text-sm font-medium rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <FontAwesomeIcon icon={link.icon} className="w-4 h-4" />
                <span className="text-[12px] mt-1">{link.text}</span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {/* Mobile Menu Trigger */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="4" x2="20" y1="12" y2="12" />
                    <line x1="4" x2="20" y1="6" y2="6" />
                    <line x1="4" x2="20" y1="18" y2="18" />
                  </svg>
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[350px]">
                <SheetHeader>
                  <SheetTitle className="text-right">
                    <div className="flex justify-between w-full items-center">
                      <h3>منو</h3>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() =>
                          setTheme(theme === "dark" ? "light" : "dark")
                        }
                        className="relative rounded-full h-10 w-10"
                        aria-label="Toggle theme"
                      >
                        <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                        <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                        <span className="sr-only">Toggle theme</span>
                      </Button>
                    </div>
                  </SheetTitle>
                </SheetHeader>
                <div className="grid gap-4 py-4 px-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
                    >
                      <FontAwesomeIcon icon={link.icon} className="w-4 h-4" />
                      <span>{link.text}</span>
                    </Link>
                  ))}
                  {access && (
                    <Link
                      href="/post"
                      className="flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
                    >
                      <FontAwesomeIcon
                        icon={faPlusCircle}
                        className="w-4 h-4"
                      />
                      <span>افزودن کتاب جدید</span>
                    </Link>
                  )}
                </div>
                {access ? (
                  <Button
                    onClick={logout}
                    variant="outline"
                    className="mt-4 mx-3"
                  >
                    خروج از حساب کاربری
                  </Button>
                ) : (
                  <Button
                    className="mt-4 mx-3"
                    onClick={() => {
                      router.push("/login");
                    }}
                  >
                    ورود / ثبت‌‌‌نام
                  </Button>
                )}
              </SheetContent>
            </Sheet>

            {/* Auth Button */}
            {access ? (
              <Button
                onClick={logout}
                variant="destructive"
                size="sm"
                className="hidden md:flex bg-red-800"
              >
                خروج
              </Button>
            ) : loading ? (
              <Button
                variant=""
                size="sm"
                className="hidden md:inline-flex opacity-25 mx-3 mt-4"
                disabled
                onClick={() => {
                  router.push("/login");
                }}
              >
                ورود / ثبت‌‌‌نام
              </Button>
            ) : (
              <Button
                variant=""
                size="sm"
                className="hidden md:flex"
                onClick={() => {
                  router.push("/login");
                }}
              >
                ورود / ثبت‌‌‌نام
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
