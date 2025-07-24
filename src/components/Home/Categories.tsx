'use client'
import BASE_URL from "@/const/config";
import axios from "axios";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";

import 'swiper/css';
import 'swiper/css/free-mode';
import Link from "next/link";

export default function Categories() {
    const [data, set_data] = useState<{ id: number, title: string }[]>([
        { id: 1, title: "واژه‌نامه‌ عمومی و تخصصی" },
        { id: 2, title: "دائره‌المعارف" },
        { id: 3, title: "فرهنگ‌ شرح‌حال" },
        { id: 4, title: "کتابشناسی‌" },
        { id: 5, title: "اطلس‌" },
        { id: 6, title: "سالنامه‌" },
        { id: 7, title: "چکیده‌ نامه‌" },
        { id: 8, title: "کتاب مدرسه" },
        { id: 9, title: "کتاب کمک آموزشی" },
        { id: 10, title: "کتاب کنکور" },
        { id: 11, title: "کتاب دانشگاهی" },
        { id: 12, title: "هنری" },
        { id: 13, title: "انگیزشی" },
        { id: 14, title: "مجموعه اشعار" },
        { id: 15, title: "زندگینامه" },
        { id: 16, title: "مجموعه خاطرات" },
        { id: 17, title: "داستانی" }
    ]);

    useEffect(() => {
        const fetch_data = async () => {
            await axios.get(`${BASE_URL}/bookcase/categories/`)
                .then(({ data }) => {
                    set_data(data)
                })
        };
        fetch_data();
    }, [])


    return (
        <div className="w-full py-2 bg-white dark:bg-black sticky top-0 z-30 border-b dark:border-b-gray-800 border-gray-200 dark:border-gray-700">
            <Swiper
                modules={[FreeMode]}
                freeMode={true}
                slidesPerView="auto"
                spaceBetween={0}
                className="!flex !p-0"
            >
                {data.map((item) => (
                    <SwiperSlide
                        key={item.id}
                        className="!w-fit !m-0 !p-0"
                    >
                        <Link
                            href={`/category/${item.id}`}
                            className="text-sm text-gray-700 dark:text-gray-200 px-4 py-1 mx-1 rounded-full transition-all duration-300 hover:bg-gray-200 dark:hover:bg-gray-800 hover:text-black dark:hover:text-white whitespace-nowrap"
                        >
                            {item.title}
                        </Link>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}
