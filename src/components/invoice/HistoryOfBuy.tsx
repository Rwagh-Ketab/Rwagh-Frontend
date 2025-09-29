import React from 'react'
import { invoice } from '../types/Invoices';
import { Separator } from '../ui/separator';
import { ArrowLeft } from 'lucide-react';

function HistoryOfBuy({ invoice }: { invoice: invoice }) {

    const statutsNumberToString = [
        "پیش فاکتور",
        "در انتظار پرداخت",
        "رد پیش فاکتور",
        "پرداخت شده",
        "ارسال شده",
        "تحویل شده",
        "منقضی شده",
        "ارجاع به پشتیبانی"
    ];

    return (
        <div className="border rounded-lg m-2 p-4 bg-white dark:bg-gray-900 dark:border-gray-700">
            <h2 className="font-semibold mb-4 text-black dark:text-white">تاریخچه وضعیت‌ها</h2>
            {
                invoice.history.map((h, idx) => (
                    <div key={idx} className="mb-3">
                        <div className="text-sm flex items-center gap-2 text-black dark:text-gray-200">
                            <strong>{statutsNumberToString[+h.from_status - 1]}</strong>
                            <ArrowLeft size={15} />
                            <strong>{statutsNumberToString[+h.to_status - 1]}</strong>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                            {new Date(h.changed_at).toLocaleString("fa-IR")}
                        </p>
                        <Separator className="my-2" />
                    </div>
                ))
            }
        </div>
    )
}

export default HistoryOfBuy
