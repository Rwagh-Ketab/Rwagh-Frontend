'use client'
import { useMotionValueEvent, motion, useScroll } from 'framer-motion'
import { useState, useRef, useContext } from 'react'
import Link from 'next/link'
import { House, Plus, Search, ShoppingCart, User } from 'lucide-react'
import NotificationPopover from './NotificationPopover'
import { AppContext } from '@/context/AppContext'

export default function Buttons_Main() {
  const [hidden, setHidden] = useState(false)
  const { scrollY } = useScroll()
  const lastYRef = useRef(0)
  const { access } = useContext(AppContext)  // ✅ دسترسی به access

  useMotionValueEvent(scrollY, 'change', y => {
    const difference = y - lastYRef.current
    if (Math.abs(difference) > 0) {
      setHidden(difference > 0)
      lastYRef.current = y
    }
  })

  // ✅ تب‌ها رو بر اساس access بساز
  const tabs = [
    { id: 'home', com: <House />, href: '/' },
    ...(access
      ? [{ id: 'notifications', com: <NotificationPopover />, href: '/notification' }]
      : []),
    { id: 'cart', com: <ShoppingCart />, href: '/cart' },
    { id: 'search', com: <Search />, href: '/search' },
    { id: 'profile', com: <User />, href: '/dashboard' }

  ]

  return (
    <motion.div
      animate={hidden ? 'hidden' : 'visible'}
      initial='visible'
      onFocusCapture={hidden ? () => setHidden(false) : undefined}
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: '100%', opacity: 0.9 }
      }}
      transition={{
        type: 'spring',
        damping: 20,
        stiffness: 300
      }}
      className='md:hidden fixed bottom-0 left-0 right-0 z-50 flex w-full justify-center border'
    >
      <div className='relative w-full'>
        {access && ( // ✅ دکمه پست فقط وقتی لاگین باشه
          <Link
            href="/post"
            className="absolute -top-20 right-10 p-4 bg-green-1 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <Plus className="w-5 h-5" />
          </Link>
        )}

        <motion.div className='flex items-center justify-around relative px-6 py-4 bg-white dark:bg-black'>
          {tabs.map((tab, index) => (
            tab.href != '/notification' ?
              <Link href={tab.href} key={index}>
                {tab.com}
              </Link> :
              <div key={index}>
                {tab.com}
              </div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  )
}
