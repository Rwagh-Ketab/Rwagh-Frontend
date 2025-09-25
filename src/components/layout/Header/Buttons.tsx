'use client'
import { useMotionValueEvent, motion, useScroll } from 'framer-motion'
import { useState, useRef, useContext } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'  // ✅ اضافه شد
import { AppContext } from '@/context/AppContext'
import { Plus } from 'lucide-react'

export default function Buttons_Main() {
  const [hidden, setHidden] = useState(false)
  const { scrollY } = useScroll()
  const lastYRef = useRef(0)
  const { access } = useContext(AppContext)
  const pathname = usePathname() // ✅ مسیر فعلی رو می‌گیریم

  useMotionValueEvent(scrollY, 'change', y => {
    const difference = y - lastYRef.current
    if (Math.abs(difference) > 0) {
      setHidden(difference > 0)
      lastYRef.current = y
    }
  })

  // ✅ اگر صفحه /post بود، کلاً چیزی برنگردونه
  if (pathname === '/post') return null

  return (
    <motion.div
      animate={hidden ? 'hidden' : 'visible'}
      initial='visible'
      onFocusCapture={hidden ? () => setHidden(false) : undefined}
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: 200, opacity: 0.5 }
      }}
      transition={{ duration: .2 }}
      className='md:hidden fixed bottom-0 left-0 right-0 z-50 flex w-full justify-center border'
    >
      <div className='relative w-full'>
        {access && (
          <Link
            href="/post"
            className="absolute -top-20 right-10 p-4 bg-green-1 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <Plus className="w-5 h-5" />
          </Link>
        )}
      </div>
    </motion.div>
  )
}
