import { openGraphImage } from "@/lib/utils"
import { Mail, Send } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "تماس با ما",
  description:
    "برای ارتباط با تیم رواق می‌توانید از ایمیل و تلگرام استفاده کنید. سوالات، پیشنهادات و همکاری‌های خود را با ما در میان بگذارید.",
  keywords: [
    "تماس با رواق",
    "پشتیبانی رواق",
    "ایمیل رواق",
    "تلگرام رواق",
    "ارتباط با تیم رواق",
    "پشتیبانی سایت رواق",
    "ارتباط با ما"
  ],
  openGraph: {
    title: "تماس با ما | رواق",
    description:
      "برای ارتباط با تیم رواق می‌توانید از ایمیل و تلگرام استفاده کنید.",
    url: "https://rwagh.ir/contact",
    siteName: "رواق",
    locale: "fa_IR",
    type: "website",
    images: [openGraphImage]
  },
  alternates: { canonical: 'https://rwagh.ir/contact' },
  robots: {
    index: true,
    follow: true
  }
}

export default function ContactPage() {
  return (
    <div dir="rtl" className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-center mb-8">تماس با ما</h1>

      <p className="text-center text-gray-600 dark:text-gray-300 mb-10">
        برای ارتباط با تیم «رواق»، می‌توانید از روش‌های زیر استفاده کنید:
      </p>

      <div className="grid gap-6">
        {/* ایمیل */}
        <a
          href="mailto:support@rwagh.ir"
          className="flex items-center gap-4 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition p-5"
        >
          <div className="p-3 bg-blue-500 text-white rounded-full">
            <Mail size={20} />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
              ایمیل
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              support@rwagh.ir
            </p>
          </div>
        </a>

        {/* تلگرام */}
        <a
          href="tg://resolve?domain=Rwagh_Ketab"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition p-5"
        >
          <div className="p-3 bg-sky-500 text-white rounded-full">
            <Send size={20} />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
              تلگرام
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Rwagh_support@
            </p>
          </div>
        </a>
      </div>
    </div>
  )
}
