import React from "react";
import { Hammer } from "lucide-react";
import Link from "next/link";

export default function Page() {
    return (
        <div
            dir="rtl"
            className="min-h-svh grid place-items-center"
        >
            <section className="px-6 py-8 text-center">
                <div
                    className="mx-auto mb-6 inline-flex size-16 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-black/5 dark:bg-neutral-800 dark:ring-white/10"
                    aria-hidden
                >
                    <div>
                        <Hammer className="size-8" />
                    </div>
                </div>

                <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                    این بخش در حال پیاده‌سازی است
                </h1>
                <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
                    به‌زودی این قسمت آماده می‌شود. در این فاصله می‌توانید بازگردید یا به صفحه‌ی اصلی بروید.
                </p>

                <div className="mt-6 flex items-center justify-center gap-3">
                    <Link
                        href="/"
                        className="inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium bg-white ring-1 ring-black/10 hover:bg-neutral-50 shadow-sm transition dark:bg-neutral-800 dark:ring-white/10 dark:hover:bg-neutral-700"
                    >
                        صفحه‌ی اصلی
                    </Link>
                </div>

                <div className="mt-8 mx-auto w-64 h-2 rounded-full bg-neutral-200 overflow-hidden dark:bg-neutral-700">
                    <div className="h-full w-1/3 animate-pulse bg-neutral-900/80 dark:bg-neutral-100/80" />
                </div>

                <p className="mt-6 text-[10px] text-neutral-400 dark:text-neutral-500">
                    نسخه ۰٫۱
                </p>
            </section>
        </div>
    );
}