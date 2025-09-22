import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { List, MoveLeft } from "lucide-react";
import Link from "next/link";
import { category } from "@/app/(root)/post/category";
import { PopoverClose } from "@radix-ui/react-popover";
import { useState } from "react";

const CategoryPopover = () => {
    const [open, setOpen] = useState(false)
    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <div
                    className="flex justify-center items-center gap-1 cursor-pointer"
                    onMouseEnter={() => setOpen(true)} // Simulate click on hover
                >
                    <List size={16} color="#AFB9BD" />
                    <h2 className="text-[#23404C] dark:text-gray-100">لیست دسته بندی ها</h2>
                </div>
            </PopoverTrigger>
            <PopoverContent
                className="w-80 p-0"
                align="start"
                side="bottom"
                onMouseLeave={() => setOpen(false)}
            >
                {/* Header */}
                <div className="w-full flex justify-between items-center relative p-4 pb-2">
                    <h4 className="text-[12px] font-medium text-right">لیست دسته بندی</h4>
                    <PopoverClose className="text-[20px] absolute top-4 left-4 cursor-pointer">
                        <MoveLeft size={15} />
                    </PopoverClose>
                </div>

                <Separator />

                {/* Categories List */}
                <ScrollArea className="h-80">
                    <div className="mt-4 space-y-2 p-2" dir="rtl">
                        {category.map((item) => (
                            <Link
                                key={item.value}
                                href={`/search?category=${item.value}`}
                                className="flex items-center gap-2 text-[12px] text-gray-700 dark:text-gray-200 px-4 py-2 mx-1 rounded-full transition hover:bg-gray-200 dark:hover:bg-gray-800 hover:text-black dark:hover:text-white whitespace-nowrap"
                            >
                                {item.display_name}
                            </Link>
                        ))}
                    </div>
                </ScrollArea>
            </PopoverContent>
        </Popover>
    );
};

export default CategoryPopover;