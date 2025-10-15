'use client'
import React, { useContext, useState } from 'react'
import Link from 'next/link'
import { AppContext } from '@/context/AppContext'
import toast from 'react-hot-toast'
import toPersianDigits from '@/toPersionDigit'
import { User } from 'lucide-react'
import AppLink from '@/lib/AppLink'
import TelegramIcon from '@/lib/TelegramIcon'
import EitaaIcon from '@/lib/EitaaIcon'

function Properties({
  condition,
  province,
  description,
  category,
  first_name,
  last_name,
  phone_number,
  translator,
  page_number,
  publisher,
  publisher_year,
  real_price,
  id_book,
  id_person,
  eitaa_id,
  telegram_id
}: {
  first_name: string
  category: string
  description: string
  province: string
  last_name: string
  phone_number: string
  publisher_year: string
  publisher: string
  real_price: number
  translator: string
  page_number: string
  id_book: number
  id_person: number
  eitaa_id: string
  telegram_id: string,
  condition: string
}) {
  const [activePage, setActivePage] = useState<boolean>(false)
  const [showFullPhone, setShowFullPhone] = useState<boolean>(false)
  const { access } = useContext(AppContext)

  const getMaskedPhone = (phone: string) => {
    let maskedPhone = ''

    const maskNumber = 5
    for (let index = 0; index < maskNumber; index++)
      maskedPhone += '•'
    for (let index = 0; index < phone.length - maskNumber; index++)
      maskedPhone += Number(phone[index]).toLocaleString('fa-IR');

    return maskedPhone
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Switch Tabs */}
      <div className="flex items-center justify-center cursor-pointer">
        <button
          onClick={() => setActivePage(true)}
          className={`w-1/2 text-[12px] cursor-pointer p-2 sm:p-3 text-center ${activePage
            ? 'text-green-500 border-b-2 border-green-500'
            : 'border-b-2 border-gray-300 text-gray-400'
            }`}
        >
          مشخصات صاحبش
        </button>
        <button
          onClick={() => setActivePage(false)}
          className={`w-1/2 text-[12px] cursor-pointer p-2 sm:p-3 text-center ${!activePage
            ? 'text-green-500 border-b-2 border-green-500'
            : 'border-b-2 border-gray-300 text-gray-400'
            }`}
        >
          مشخصات
        </button>
      </div>

      {/* Owner Info */}
      {activePage ? (
        <div className="flex flex-col w-full p-5 gap-4 sm:gap-6">
          <Link href={{ pathname: `/book/${id_book}/${id_person}`, query: { first_name, last_name } }} className="flex flex-col justify-between items-center gap-2">
            <div className='flex items-center justify-center size-[40px] rounded-full border-2 border-gray-200 p-2'>
              <User size={30} />

            </div>
            <div className="flex gap-1 text-[#919191] dark:text-gray-400 text-lg sm:text-xl">
              <h2>{first_name}</h2>
              <h2>{last_name}</h2>
            </div>
          </Link>
          {phone_number &&
            <button
              onClick={() => {
                if (access)
                  setShowFullPhone(!showFullPhone)
                else {
                  toast.error('ابتدا باید وارد شوید.')
                }
              }}
              className="flex justify-between items-center text-base sm:text-lg"
            >
              <h1 className="text-[#000000] dark:text-gray-200">شماره تلفن</h1>
              <h2 className="text-[#919191] dark:text-gray-400">
                {showFullPhone
                  ? toPersianDigits(phone_number)
                  : getMaskedPhone(phone_number)
                }
              </h2>
            </button>
          }

          <div className='flex justify-center items-center'>
            {telegram_id && (
              <AppLink
                appId={telegram_id}
                appLink={`tg://resolve?domain=${telegram_id}`}
                appName='تلگرام'
                content={`شما در حال ارتباط با فردی با شناسه‌ی ${telegram_id} در تلگرام هستید.`}
                icon={<TelegramIcon size={20} />}
              />
            )}

            {eitaa_id && (
              <AppLink
                appId={eitaa_id}
                appLink={`https://eitaa.com/${eitaa_id}`}
                appName='ایتا'
                content={`شما در حال ارتباط با فردی با شناسه‌ی ${eitaa_id} در ایتا هستید.`}
                icon={<EitaaIcon size={20} />}
              />
            )}
          </div>

        </div>
      ) : (
        // Book Info
        <div className="flex flex-col w-full p-5 gap-4 sm:gap-6">
          {province && (
            <Item title="شهر" value={province} />
          )}

          {category && (
            <Item title="دسته بندی" value={category} />
          )}

          {translator && (
            <Item title="مترجم" value={translator} />
          )}

          {page_number && (
            <Item title="تعداد صفحات" value={toPersianDigits(page_number.toString())} />
          )}

          {publisher && (
            <Item title="منتشرکننده" value={publisher} />
          )}

          {real_price && (
            <Item title="قیمت روی جلد" value={real_price.toLocaleString('fa-IR')} />
          )}

          {publisher_year && (
            <Item title="سال انتشار" value={toPersianDigits(publisher_year.toString())} />
          )}

          {real_price && (
            <Item title="وضعیت کتاب" value={condition == 'new' ? 'نو (کاملاً آکبند)' : condition == 'like_new' ? 'دست دوم (در حد نو)' : condition == 'good' ? 'دست دوم (سالم و تمیز)' : condition == 'acceptable' ? 'دست دوم (با آثار استفاده، اما قابل خواندن)' : 'آسیب‌دیده (پاره یا ناقص)'} />
          )}

          {description && (
            <>
              <h1 className="text-[#000000] dark:text-gray-200 text-lg sm:text-xl">دیگر توضیحات</h1>
              <p className="text-[#919191] mx-2 dark:text-gray-400 text-base sm:text-lg leading-relaxed">{description}</p>
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default Properties

// 🔹 کامپوننت نمایش اطلاعات هر آیتم
const Item = ({ title, value }: { title: string, value: string | number }) => (
  <div className="flex justify-between items-center text-base sm:text-lg">
    <h1 className="text-[#000000] dark:text-gray-200">{title}</h1>
    <h2 className="text-[#919191] dark:text-gray-400">{value}</h2>
  </div>
)