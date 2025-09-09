import type { Metadata } from "next"
import Dashboard from "./Dashboard"

export const metadata: Metadata = {
  title: "داشبورد",
  description:
    "داشبورد رواق، جایی برای مدیریت کتاب‌ها، مقالات و فعالیت‌های شما. سریع و ساده به محتوای شخصی‌سازی شده خود دسترسی پیدا کنید.",
  keywords: [
    "داشبورد رواق",
    "مدیریت کتاب",
    "مدیریت مقالات",
    "پروفایل کاربری",
    "رواق"
  ],
  openGraph: {
    title: "داشبورد",
    description:
      "مرکز مدیریت محتوای شما در رواق. کتاب‌ها، مقالات و فعالیت‌های شخصی خود را در داشبورد دنبال کنید.",
    url: "https://rwagh.ir/dashboard",
    siteName: "رواق",
    locale: "fa_IR",
    type: "website",
  },
  alternates: {
    canonical: "https://rwagh.ir/dashboard",
  },
}

async function Page() {
  return <Dashboard />
}

export default Page
