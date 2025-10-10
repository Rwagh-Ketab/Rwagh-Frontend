
import React from 'react'
import Cart from './CartPage'
import { Metadata } from 'next'
import { openGraphImage } from '@/lib/utils'

export const metadata: Metadata = {
    title: 'سبد خرید',
    description: 'مشاهده سبد خرید شما در رواق.',
    robots: { index: false, follow: true },
    keywords: ['رواق', 'سبد خرید'],
    alternates: { canonical: 'https://rwagh.ir/cart' },
    openGraph: {
        title: 'سبد خرید',
        description: 'مشاهده سبد خرید شما در رواق.',
        url: 'https://rwagh.ir/cart',
        siteName: 'رواق',
        locale: 'fa_IR',
        type: 'website',
        images: [openGraphImage]
    },
}

function page() {
    return (
        <Cart />
    )
}

export default page