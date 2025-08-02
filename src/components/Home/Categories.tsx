'use client'
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";

import 'swiper/css';
import 'swiper/css/free-mode';
import Link from "next/link";

// ایمپورت آیکون‌ها
import { Home, BookOpen, FileText, Globe, Calendar, Book, Award, Star, Users, Music, Coffee, Feather, Archive, File } from "lucide-react";

export default function Categories() {
    const data = [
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
                            className="flex items-center justify-center gap-2 text-sm text-gray-700 dark:text-gray-200 px-4 py-1 mx-1 rounded-full transition-all duration-300 hover:bg-gray-200 dark:hover:bg-gray-800 hover:text-black dark:hover:text-white whitespace-nowrap"
                        >
                            {item.icon}
                            <h3 className="mt-1">
                                {item.title}</h3>
                        </Link>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}