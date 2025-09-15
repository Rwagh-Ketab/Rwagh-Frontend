import axios from 'axios'
import Card from './Card'
import BASE_URL from '../../const/config'
import type { Metadata } from 'next'

export type Root = Item[]

export interface Item {
  id: number
  title: string
  author: string
  category: string
  sale_price: number
  province: string
  front_image: string
  back_image: string
  description: string
  created_at: string
}

export const metadata: Metadata = {
  title: 'کتاب‌ها',
  description: 'لیست کتاب‌های موجود در رواق؛ امکان مشاهده و خرید کتاب‌های نو و دست‌دوم.',
  alternates: { canonical: 'https://rwagh.ir/book' },
  openGraph: {
    title: 'کتاب‌ها | رواق',
    description: 'کتاب‌های رواق را مرور کنید و بهترین انتخاب را انجام دهید.',
    url: 'https://rwagh.ir/book',
    siteName: 'رواق',
    locale: 'fa_IR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'کتاب‌ها | رواق',
    description: 'کتاب‌های رواق را مرور کنید و بهترین انتخاب را انجام دهید.',
  },
}

const Page = async () => {
  const response = await axios.get(`${BASE_URL}/bookcase/books`)
  const books: Root = response.data.results

  return (
    <ol className='flex flex-wrap flex-col justify-center gap-10 m-10  max-w-[1000px] mr-auto ml-auto'>
      {books.map((book, index) => (
        <li key={index} className='mx-10'>
          <Card
            id={book.id}
            author={book.author}
            front_image={book.front_image}
            province={book.province}
            sale_price={book.sale_price}
            title={book.title}
          />
        </li>
      ))}
    </ol>
  )
}

export default Page
