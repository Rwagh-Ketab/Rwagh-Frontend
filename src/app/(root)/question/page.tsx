import type { Metadata } from "next"
import QuestionPage from "./QuestionPage"
import { openGraphImage } from "@/lib/utils"

export const metadata: Metadata = {
  title: "قوانین و مقررات",
  description: "قوانین و مقررات استفاده از پلتفرم رواق برای خرید و فروش کتاب‌های دست دوم. لطفاً قبل از ثبت‌نام و انجام معامله این قوانین را مطالعه کنید.",
  keywords: ["قوانین رواق", "خرید کتاب دست دوم", "فروش کتاب دست دوم", "پلتفرم کتاب", "کتاب‌خوانی"],
  openGraph: {
    title: "قوانین و مقررات",
    description: "قوانین پلتفرم رواق برای خرید و فروش کتاب‌های دست دوم.",
    url: "https://rwagh.ir/rules",
    siteName: "رواق",
    locale: "fa_IR",
    type: "article",
    images: [openGraphImage]
  },
  alternates: {
    canonical: "https://rwagh.ir/rules",
  },
}

export default function Page() {
  return <QuestionPage />
}
