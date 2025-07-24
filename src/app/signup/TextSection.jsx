"use client";
import "./signUpCss.css";

function TextSection() {
  return (
    <div className="text-container mx-10 text-gray-800 mb-5">
      <h2 className="dark:text-gray-300 text-2xl font-bold mb-4 text-right">
        به رواق خوش آمدید!
      </h2>
      <p className="paragraph font-semibold dark:text-gray-400 leading-relaxed text-right">
        رواق جایی برای زندگی دوباره کتاب‌هاست. ما بستری فراهم کرده‌ایم تا
        بتوانید کتاب‌های دسته‌دوم خود را با دیگران به اشتراک بگذارید یا
        کتاب‌هایی ارزشمند را با قیمتی مناسب تهیه کنید.
        <br />
        اگر به دنبال صرفه‌جویی، حفظ محیط زیست و حمایت از فرهنگ کتاب‌خوانی هستید،
        رواق همراه شماست.
      </p>
    </div>
  );
}

export default TextSection;
