'use client'

import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"

export default function QuestionPage() {
  return (
    <div dir="rtl" className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">سوالات متداول کاربران رواق</h1>

      <Accordion type="single" collapsible className="space-y-4">
        {/* هزینه ارسال */}
        <AccordionItem value="shipping">
          <AccordionTrigger>هزینه ارسال کتاب با کیه؟</AccordionTrigger>
          <AccordionContent className="leading-7 text-gray-700">
            هزینه ارسال همیشه با خریدار هست و با هماهنگی مبلغ ارسال به فاکتور اضافه میشه.
            برای تخمین هزینه هم می‌تونید از سرویس‌های آنلاین پست کمک بگیرین.
          </AccordionContent>
        </AccordionItem>

        {/* رواق چی هست */}
        <AccordionItem value="about">
          <AccordionTrigger>رواق دقیقا چیه و چیکار می‌کنه؟</AccordionTrigger>
          <AccordionContent className="leading-7 text-gray-700">
            رواق بازارچه‌ی خرید و فروش کتاب‌های دست دومه؛ اما کتاب‌های نو هم می‌تونین پیدا کنین.
            با رواق می‌تونین کتاب‌هایی که لازم دارین رو با قیمت مناسب بخرین،
            و کتاب‌هایی که دیگه بهشون نیاز ندارین رو راحت بفروشین.
          </AccordionContent>
        </AccordionItem>

        {/* مدت زمان رسیدن کتاب */}
        <AccordionItem value="delivery-time">
          <AccordionTrigger>چه مدت طول می‌کشه تا کتاب به دستم برسه؟</AccordionTrigger>
          <AccordionContent className="leading-7 text-gray-700">
            فروشنده موظفه کتاب‌ها رو حداکثر تا ۴۸ ساعت بعد از پرداخت ارسال کنه.
            زمان رسیدن بسته هم بستگی به روش پست انتخابی داره و معمولا بین ۲ تا ۷ روز طول می‌کشه.
          </AccordionContent>
        </AccordionItem>

        {/* خرید امن */}
        <AccordionItem value="secure-buy">
          <AccordionTrigger>خرید امن در رواق یعنی چی؟</AccordionTrigger>
          <AccordionContent className="leading-7 text-gray-700">
            برای اینکه با خیال راحت خرید کنین، مبلغ سفارش رو اول به رواق پرداخت می‌کنین.
            هزینه تا وقتی که کتاب به دستتون برسه و تایید کنین، امانت پیش رواق می‌مونه.
            بعد از تایید شما، مبلغ به فروشنده پرداخت میشه.
          </AccordionContent>
        </AccordionItem>

        {/* برداشت کیف پول */}
        <AccordionItem value="wallet">
          <AccordionTrigger>چطور می‌تونم موجودی کیف پولم رو برداشت کنم؟</AccordionTrigger>
          <AccordionContent className="leading-7 text-gray-700">
            خیلی راحت! وارد پروفایل بشین و درخواست برداشت ثبت کنین.
            حداقل مبلغ برداشت ۵۰ هزار تومان هست.
            بعد از ثبت درخواست، بین ۳ تا ۵ روز کاری مبلغ به حساب بانکی شما واریز میشه.
          </AccordionContent>
        </AccordionItem>

        {/* تایید آگهی */}
        <AccordionItem value="ad-approval">
          <AccordionTrigger>کتاب‌هایی که ثبت می‌کنم کی تایید میشن؟</AccordionTrigger>
          <AccordionContent className="leading-7 text-gray-700">
            ما سعی می‌کنیم آگهی شما رو سریع بررسی کنیم.
            معمولا بین ۱۲ تا ۲۴ ساعت زمان می‌بره تا کتاب‌تون تایید و منتشر بشه.
          </AccordionContent>
        </AccordionItem>

        {/* مشکل با سفارش */}
        <AccordionItem value="problem">
          <AccordionTrigger>کتاب‌هایی که دریافت کردم مطابق آگهی نبودن، چیکار کنم؟</AccordionTrigger>
          <AccordionContent className="leading-7 text-gray-700">
            نگران نباشین ✨
            تا زمانی که شما تایید نکنین، هزینه سفارش به فروشنده پرداخت نمیشه.
            اگر مشکلی وجود داشت یا کتاب‌ها به دست‌تون نرسید، می‌تونین موضوع رو از طریق پشتیبانی رواق پیگیری کنین.
            ما همراه شما هستیم.
          </AccordionContent>
        </AccordionItem>

        {/* کارمزد */}
        <AccordionItem value="fee">
          <AccordionTrigger>کارمزد رواق چقدره؟</AccordionTrigger>
          <AccordionContent className="leading-7 text-gray-700">
            کارمزد رواق ۱۵٪ مبلغ فاکتور و نهایتا ۳۰,۰۰۰ تومان هست.
            مقدار دقیق کارمزد رو هنگام ثبت فاکتور می‌تونین ببینین.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
