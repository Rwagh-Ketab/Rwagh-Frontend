'use client'
import axios from 'axios'
import { useMotionValueEvent, motion, useScroll } from 'framer-motion'
import { useState, useRef, useContext } from 'react'
import { AppContext } from '../../../context/AppContext'
import toast from 'react-hot-toast'
import Image from 'next/image'
import loadingSvg from '../../../assets/loading.svg'
import { useRouter } from 'next/navigation'
import BASE_URL from '@/const/config'
import { Tbook } from '@/components/types/Book'
import Update from '@/components/post/Update'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

export default function Nav({ in_invoice, isMine, book_id, in_cart, setData, data }: { in_invoice: boolean, id: number, data: Tbook, setData: React.Dispatch<React.SetStateAction<Tbook | undefined>>, isMine: boolean, book_id: number, in_cart: boolean }) {
  const [hidden, setHidden] = useState(false)
  const [loading, setLoading] = useState(false)
  const [openDelete, setOpenDelete] = useState(false)
  const { scrollY } = useScroll()
  const lastYRef = useRef(0)
  const { access } = useContext(AppContext);
  const router = useRouter()
  const [openDrawer, setOpenDrawer] = useState(false)

  useMotionValueEvent(scrollY, 'change', y => {
    const difference = y - lastYRef.current
    if (Math.abs(difference) > 0) {
      setHidden(difference > 0)
      lastYRef.current = y
    }
  })

  const delete_cart = async () => {
    try {
      await axios.post(`${BASE_URL}/cart/remove/`, {
        book_id
      }, {
        headers: {
          'Content-Type': 'application/json',
          ...(access && { Authorization: `Bearer ${access}` })
        }
      })

      toast.success('با موفقیت حذف شد!')
      setData({ ...data, in_cart: false })

    } finally {
      setLoading(false)
    }
  }

  const add_cart = async () => {
    await axios.post(`${BASE_URL}/cart/add/`,
      { book_id },
      {
        headers: {
          'Content-Type': 'application/json',
          ...(access && { Authorization: `Bearer ${access}` })
        }
      }
    ).then(() => {
      toast.success('با موفقیت ثبت شد!')
      if (!in_cart && !isMine) {
        setData({ ...data, in_cart: true })
      }
    }).catch(() => {
      toast.error('باید ابتدا وارد شوید')
    });
  }

  const delete_by_force = async () => {
    await axios.delete(`${BASE_URL}/bookcase/books/${book_id}?force=true`,
      {
        headers: {
          'Content-Type': 'application/json',
          ...(access && { Authorization: `Bearer ${access}` })
        }
      }
    ).then(() => {
      toast.success('با موفقیت حذف شد')
      router.replace('/')
    })
  }

  const delete_book = async () => {
    await axios.delete(`${BASE_URL}/bookcase/books/${book_id}/`,
      {
        headers: {
          'Content-Type': 'application/json',
          ...(access && { Authorization: `Bearer ${access}` })
        }
      }
    ).then(() => {
      toast.success('با موفقیت حذف شد')
      router.replace('/')
    }).catch((err) => {
      console.log(err);

      if (err.response.data) {
        if (err.response.data.detail == 'کتابی که فاکتور شده را نمیتوان حذف کنید') {
          toast.error(err.response.data.detail)
        }
        else
          toast((t) => (
            <div className="bg-white p-4 rounded-lg max-w-sm w-full mx-auto">
              <h2 className="mb-4 font-semibold text-center">
                این کتاب درون لیست خرید چند نفر است، آیا مایلید آن را حذف کنید؟
              </h2>
              <div className="flex justify-center gap-4">
                <button
                  onClick={() => { if (!loading) delete_by_force() }}
                  className={`${loading ? 'opacity-20' : ''} px-4 py-2 bg-[#00A693] text-white rounded-lg font-semibold transition duration-300`}
                >
                  ادامه
                </button>
                <button
                  onClick={() => {
                    if (!loading) toast.dismiss(t.id)
                  }}
                  className={`${loading ? 'opacity-20' : ''}px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded-lg font-semibold transition duration-300`}
                >
                  انصراف
                </button>
              </div>
            </div>
          ), { position: 'bottom-center' });
      }
    })

  }

  const buy_or_delete = async () => {
    setLoading(true)

    if (in_cart) {
      await delete_cart()
    } else if (isMine) {
      setOpenDelete(true)
    } else {
      await add_cart()
    }

    setLoading(false)
  }

  return (
    in_invoice ? <h3 className='text-center w-full bg-green-400 p-2 rounded-2xl text-white dark:text-gray-600'>کتاب را در فاکتور مربوطه پیگیری کنید.</h3> : <motion.div
      animate="visible"
      initial="visible"
      whileHover={hidden ? 'peeking' : 'visible'}
      onFocusCapture={hidden ? () => setHidden(false) : undefined}
      variants={{
        visible: { y: '0%' },
        hidden: { y: '90%' },
        peeking: { y: '0%', cursor: 'pointer' }
      }}
      transition={{ duration: 0.2 }}
      className="bottom-0 z-10 w-full backdrop-blur-md border-t border-gray-200 dark:border-gray-700 p-4 flex  sm:flex-row justify-center items-center gap-3"
    >
      <button
        onClick={buy_or_delete}
        disabled={loading}
        className={`w-full sm:w-40 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium rounded-xl shadow-md transition-all duration-300
    ${isMine || in_cart
            ? 'bg-red-100 dark:bg-red-300 text-red-600 hover:bg-red-200 dark:hover:bg-red-400'
            : 'bg-[#00A693] text-white hover:bg-[#00947c]'}
    ${loading ? 'opacity-60 cursor-not-allowed' : ''}
  `}
      >
        {loading && (
          <Image
            src={loadingSvg}
            alt="Loading"
            width={20}
            height={20}
            className="animate-spin"
          />
        )}
        {isMine ? 'حذف' : in_cart ? 'حذف از لیست خرید' : 'خرید'}
      </button>

      {isMine && (
        <button
          onClick={() => setOpenDrawer(true)}
          className="w-full sm:w-40 px-4 py-3 text-sm font-medium rounded-xl shadow-md bg-blue-500 text-white 
      hover:bg-blue-600 transition-all duration-300"
        >
          بروزرسانی کتاب
        </button>
      )}

      <Update open={openDrawer} setOpen={setOpenDrawer} data={data} />

      <Dialog open={openDelete} onOpenChange={setOpenDelete} modal={false}>
        <DialogContent className="sm:max-w-md">
          <div className="flex flex-col items-center gap-4 text-center">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
              آیا مطمئن هستید که می‌خواهید این کتاب را حذف کنید؟
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              این عمل غیرقابل بازگشت است.
            </p>
          </div>

          <div className="flex justify-center gap-4 mt-6">
            <Button
              variant="destructive"
              onClick={async () => {
                await delete_book()
              }}
            >
              تایید
            </Button>
            <Button variant="outline" onClick={() => setOpenDelete(false)}>
              انصراف
            </Button>
          </div>
        </DialogContent>
      </Dialog>

    </motion.div >
  )
}