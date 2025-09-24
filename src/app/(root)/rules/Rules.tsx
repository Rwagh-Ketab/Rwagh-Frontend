'use client'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function RulesPage() {
  return (
    <div dir="rtl" className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">شرایط استفاده از خدمات و حریم خصوصی رواق</h1>

      <Accordion type="single" collapsible className="w-full space-y-4">
        {/* اصول کلی */}
        <AccordionItem value="general">
          <AccordionTrigger>اصول کلی</AccordionTrigger>
          <AccordionContent className="leading-7 text-gray-700">
            تمام قوانین و رویه‌های رواق مطابق با قوانین جمهوری اسلامی ایران، قانون تجارت الکترونیک و قانون حمایت از حقوق مصرف‌کننده است.
            کاربران موظف‌اند این قوانین را رعایت کنند.
            <br />
            در صورت تغییر قوانین یا شرایط، همین صفحه به‌روزرسانی خواهد شد و ادامه استفاده شما از رواق به معنای پذیرش تغییرات است.
          </AccordionContent>
        </AccordionItem>

        {/* درباره رواق */}
        <AccordionItem value="about">
          <AccordionTrigger>درباره رواق</AccordionTrigger>
          <AccordionContent className="leading-7 text-gray-700">
            رواق یک پلتفرم برای خرید و فروش کتاب‌های نو و دست دوم است.
            <br />
            مشاهده کتاب‌ها بدون ثبت‌نام امکان‌پذیر است، اما برای خرید یا فروش کتاب نیاز به ایجاد حساب کاربری دارید.
          </AccordionContent>
        </AccordionItem>

        {/* تعریف کاربر */}
        <AccordionItem value="user">
          <AccordionTrigger>تعریف کاربر</AccordionTrigger>
          <AccordionContent className="leading-7 text-gray-700">
            «کاربر» کسی است که با ثبت اطلاعات در رواق، از خدمات پلتفرم استفاده می‌کند.
          </AccordionContent>
        </AccordionItem>

        {/* راه‌های ارتباطی رسمی */}
        <AccordionItem value="contact">
          <AccordionTrigger>راه‌های ارتباطی رسمی</AccordionTrigger>
          <AccordionContent className="leading-7 text-gray-700">
            تنها مسیرهای رسمی ارتباطی رواق:
            <br />
            ایمیل: <span className="font-mono">support@rwagh.ir</span>
            <br />
            تلگرام: <span className="font-mono">@Rwagh_support</span>
            <br />
            پیام‌ها و تماس‌هایی خارج از این مسیرها، از طرف رواق نخواهد بود.
          </AccordionContent>
        </AccordionItem>

        {/* محتوای پلتفرم */}
        <AccordionItem value="content">
          <AccordionTrigger>محتوای پلتفرم</AccordionTrigger>
          <AccordionContent className="leading-7 text-gray-700">
            رواق تنها بستر انتشار آگهی و عرضه کتاب را فراهم می‌کند و مسئولیت محتوای کتاب‌ها و اطلاعات ارائه‌شده توسط فروشندگان، ناشران یا کاربران بر عهده همان اشخاص است.
            <br />
            مسئولیت قانونی رواق محدود به مواردی است که طبق قانون، صراحتا برای پلتفرم تعیین شده است
            (مانند حذف موارد غیرقانونی یا مغایر با قوانین جمهوری اسلامی ایران).
            <br />
            به همین دلیل رواق نسبت به صحت یا کیفیت محتوا، چاپ یا انتشار کتاب‌ها و هرگونه نظر یا اطلاعات ارائه‌شده توسط اشخاص ثالث مسئولیتی ندارد.
          </AccordionContent>
        </AccordionItem>

        {/* تعلیق یا قطع دسترسی */}
        <AccordionItem value="ban">
          <AccordionTrigger>تعلیق یا قطع دسترسی</AccordionTrigger>
          <AccordionContent className="leading-7 text-gray-700">
            در صورت نقض قوانین این توافق‌نامه، رواق حق دارد دسترسی کاربر به خدمات را موقتا یا دائم مسدود کند.
          </AccordionContent>
        </AccordionItem>

        {/* سیاست قیمت‌گذاری */}
        <AccordionItem value="pricing">
          <AccordionTrigger>سیاست قیمت‌گذاری</AccordionTrigger>
          <AccordionContent className="leading-7 text-gray-700">
            قیمت کتاب‌ها کاملا توسط فروشندگان تعیین می‌شود و رواق در تعیین قیمت هیچ دخالتی ندارد.
          </AccordionContent>
        </AccordionItem>

        {/* شرایط عمومی استفاده */}
        <AccordionItem value="terms">
          <AccordionTrigger>شرایط عمومی استفاده</AccordionTrigger>
          <AccordionContent className="leading-7 text-gray-700">
            پیش از ثبت پیش‌فاکتور یا خرید، کاربران موظف‌اند با فروشنده درباره موجود بودن کتاب، شرایط ارسال و سایر جزئیات مرتبط هماهنگی‌های لازم را انجام دهند.
          </AccordionContent>
        </AccordionItem>

        {/* حفظ حریم خصوصی */}
        <AccordionItem value="privacy">
          <AccordionTrigger>حفظ حریم خصوصی</AccordionTrigger>
          <AccordionContent className="leading-7 text-gray-700">
            حفظ اطلاعات شخصی کاربران برای ما بسیار مهم است.
            <br />
            برای ایجاد حساب کاربری، تنها شماره تلفن از شما دریافت می‌شود.
            <br />
            اطلاعات آدرس پستی فقط در صورت ثبت پیش‌فاکتور به فروشنده ارائه خواهد شد تا امکان ارسال کتاب وجود داشته باشد.
            <br />
            کاربران مسئول حفظ محرمانگی حساب خود هستند و هر فعالیتی که با حساب کاربری‌شان انجام شود، بر عهده خودشان خواهد بود.
          </AccordionContent>
        </AccordionItem>

        {/* خرید و فروش خارج از رواق */}
        <AccordionItem value="outside">
          <AccordionTrigger>خرید و فروش خارج از رواق</AccordionTrigger>
          <AccordionContent className="leading-7 text-gray-700">
            اکیدا توصیه می‌کنیم خرید و فروش فقط در داخل پلتفرم انجام شود.
            <br />
            رواق هیچ‌گونه مسئولیتی در قبال مبادلات و پرداخت‌های خارج از محیط اپلیکیشن ندارد.
          </AccordionContent>
        </AccordionItem>

        {/* کیف پول و برداشت وجه */}
        <AccordionItem value="wallet">
          <AccordionTrigger>کیف پول و برداشت وجه</AccordionTrigger>
          <AccordionContent className="leading-7 text-gray-700">
            برداشت وجه تنها با ثبت درخواست از سوی کاربر انجام می‌شود.
            <br />
            هر کاربر می‌تواند در هر بازه ۷۲ ساعته، یکبار درخواست برداشت ثبت کند.
            <br />
            حداقل مبلغ برداشت ۵,۰۰۰ تومان است.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
