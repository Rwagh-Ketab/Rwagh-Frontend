"use client";

import React, { useContext, useState } from "react";
import {
    Drawer,
    DrawerTrigger,
    DrawerContent,
    DrawerTitle,
    DrawerDescription,
} from "@/components/ui/drawer";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import axios from "axios";
import BASE_URL from "@/const/config";
import { toast } from "sonner";
import { AppContext } from "@/context/AppContext";

export default function DrawerReport({ id_book }: { id_book: number }) {
    const [open, setOpen] = useState(false)
    const { access } = useContext(AppContext)
    const issues = [
        "عنوان یا توضیحات نادرست یا گمراه‌کننده",
        "تصویر نامناسب یا بی‌ربط",
        "محتوای توهین‌آمیز یا نامناسب",
        "قیمت غیرمنطقی یا مشکوک",
        "کتاب تقلبی یا نسخه غیرقانونی",
        "اطلاعات اشتباه درباره وضعیت کتاب",
        "رفتار نامناسب فروشنده",
        "آگهی در دسته اشتباه ثبت شده"
    ];

    const send_report = async (text: string) => {
        await axios.post(`${BASE_URL}/bookcase/submit-report/`,
            {
                book: id_book,
                reason: text
            },
            { headers: { Authorization: `Bearer ${access}` } }
        ).then(({ data }) => {
            toast.success(data.detail)
            setOpen(false)
        }).catch(() => {
            toast.error("باید ابتدا وارد شوید.");
        })
    }

    return (
        <div className="">
            <Drawer open={open} onOpenChange={setOpen}>
                <DrawerTrigger asChild>
                    <AlertTriangle className="text-yellow-400" size={20}/>
                </DrawerTrigger>

                <DrawerContent className="p-6">
                    <div className="text-right mb-4">
                        <DrawerTitle>گزارش خطا</DrawerTitle>
                        <DrawerDescription>
                            چه مشکلی را مشاهده میکنید؟
                        </DrawerDescription>
                    </div>

                    <div className="flex flex-col gap-2">
                        {issues.map((issue, index) => (
                            <div key={index}>
                                <button onClick={() => send_report(issue)} className="flex justify-between p-2 border-b w-full">
                                    <h4 className="text-[10px]">{issue}</h4>
                                    <ArrowLeft size={12} />
                                </button>
                            </div>
                        ))}
                    </div>
                </DrawerContent>
            </Drawer>
        </div>
    );
}
