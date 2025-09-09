'use client'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function RulesPage() {
  return (
    <div dir="rtl" className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">قوانین و مقررات پلتفرم رواق</h1>

      <Accordion type="single" collapsible className="w-full space-y-4" defaultValue={'signup'}>

        {/* ثبت نام */}
        <AccordionItem value="signup">
          <AccordionTrigger>ثبت‌نام و حساب کاربری</AccordionTrigger>
          <AccordionContent className="leading-7 text-gray-700">
            - کاربران موظف‌اند در زمان ثبت‌نام اطلاعات صحیح و واقعی وارد کنند. <br />
            - هر کاربر تنها مجاز به داشتن یک حساب کاربری است. <br />
            - مسئولیت حفظ و نگهداری از اطلاعات ورود (رمز عبور و ...) بر عهده‌ی کاربر است.
          </AccordionContent>
        </AccordionItem>

        {/* خرید */}
        <AccordionItem value="buy">
          <AccordionTrigger>قوانین خرید کتاب</AccordionTrigger>
          <AccordionContent className="leading-7 text-gray-700">
            - خرید کتاب صرفاً از طریق پلتفرم رواق انجام می‌شود و هرگونه معامله خارج از سامانه، خلاف قوانین است. <br />
            - خریدار موظف است قبل از ثبت سفارش، توضیحات و وضعیت کتاب را مطالعه کند. <br />
            - امکان لغو یا مرجوعی سفارش طبق شرایط خاص پلتفرم انجام می‌گیرد.
          </AccordionContent>
        </AccordionItem>

        {/* فروش */}
        <AccordionItem value="sell">
          <AccordionTrigger>قوانین فروش کتاب</AccordionTrigger>
          <AccordionContent className="leading-7 text-gray-700">
            - فروشندگان موظف‌اند اطلاعات صحیح درباره‌ی کتاب (عنوان، نویسنده، وضعیت فیزیکی و قیمت) درج کنند. <br />
            - فروش کتاب‌های غیرمجاز (کپی، سرقت ادبی، مغایر با قوانین کشور) ممنوع است. <br />
            - فروشندگان حق معامله مستقیم با خریدار خارج از پلتفرم را ندارند.
          </AccordionContent>
        </AccordionItem>

        {/* پرداخت و فاکتور */}
        <AccordionItem value="payment">
          <AccordionTrigger>پرداخت و فاکتور</AccordionTrigger>
          <AccordionContent className="leading-7 text-gray-700">
            - تمامی پرداخت‌ها صرفاً از طریق درگاه‌های امن پلتفرم انجام می‌شود. <br />
            - پس از خرید، فاکتور رسمی در حساب کاربری خریدار ثبت می‌شود. <br />
            - پلتفرم رواق به عنوان واسطه، مبلغ را نزد خود نگه می‌دارد و پس از تحویل کتاب، سهم فروشنده پرداخت خواهد شد.
          </AccordionContent>
        </AccordionItem>

        {/* ارسال و تحویل */}
        <AccordionItem value="delivery">
          <AccordionTrigger>ارسال و تحویل</AccordionTrigger>
          <AccordionContent className="leading-7 text-gray-700">
            - ارسال کتاب از طریق روش‌های پشتیبانی‌شده‌ی پلتفرم انجام می‌شود. <br />
            - خریدار موظف است آدرس و اطلاعات تماس صحیح وارد کند. <br />
            - در صورت تأخیر یا مشکل در تحویل، پلتفرم حق بررسی و تصمیم‌گیری دارد.
          </AccordionContent>
        </AccordionItem>

        {/* سایر قوانین */}
        <AccordionItem value="other">
          <AccordionTrigger>سایر قوانین و موارد مهم</AccordionTrigger>
          <AccordionContent className="leading-7 text-gray-700">
            - هرگونه خرید و فروش خارج از پلتفرم، موجب محدودیت یا مسدود شدن حساب کاربری خواهد شد. <br />
            - رواق در صورت مشاهده‌ی تخلف، مجاز به تعلیق یا حذف حساب کاربر است. <br />
            - استفاده از خدمات رواق به معنای پذیرش کامل قوانین و مقررات است.
          </AccordionContent>
        </AccordionItem>

      </Accordion>
    </div>
  )
}
