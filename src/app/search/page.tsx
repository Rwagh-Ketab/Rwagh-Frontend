'use client'
import type React from 'react'
import { toPersianNumber } from '../../convertNumberToPersion'
import axios, { AxiosError } from 'axios'
import Link from 'next/link'
import { useEffect, useState, useRef } from 'react'
import InfiniteScroll from 'react-infinite-scroll-component'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Empty from '../../assets/Empty/Empty'
import { useDebounce } from 'use-debounce'
import BASE_URL from '../../const/config'
import { CircleXIcon, Funnel } from 'lucide-react'
import { Drawer, DrawerContent, DrawerFooter } from '@/components/ui/drawer'
import PriceRangeSlider from '@/components/search/filterDrawer/PriceRangeSlider'
import { Button } from '@/components/ui/button'
import { category } from '../post/category'
import { province } from '../post/province'
import { Tbook } from '@/components/types/Book'
import { useSearchParams } from 'next/navigation'
import toPersianDigits from '@/toPersionDigit'

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 }
}

const Infinite = () => {
  const [posts, setPosts] = useState<Tbook[]>([])
  const [hasMore, setHasMore] = useState(true)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const controllerRef = useRef<AbortController | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const searchParams = useSearchParams()

  // state for filter data
  const [priceRange, setPriceRange] = useState<number[]>([0, 10000000]);
  const [categoryNumber, setCategoryNumber] = useState<string>('')
  const [provinceFilter, setProvinceFilter] = useState<string>('')

  const [debouncedSearch] = useDebounce(searchTerm, 500)

  const fetchPosts = async (pageNum: number, search?: string) => {
    setLoading(true)

    // لغو درخواست قبلی
    if (controllerRef.current) controllerRef.current.abort()

    const newController = new AbortController()
    controllerRef.current = newController

    try {
      const { data } = await axios.get(
        `${BASE_URL}/bookcase/books/?page=${pageNum}&page_size=10&search=${search || ''}&category=${categoryNumber}&province=${provinceFilter}&min_price=${priceRange[0]}&max_price=${priceRange[1]}`,
        { signal: newController.signal }
      )

      console.log(data);


      if (pageNum === 1) {
        setPosts(data.results)
      } else {
        setPosts(prevPosts => [...prevPosts, ...data.results])
      }

      setHasMore(data.results.length === 10)
    } catch (err) {
      const error = err as AxiosError<{ name: string }>;
      if (error.name === 'CanceledError' || error.name === 'AbortError') {
      } else {
        console.error(err)
        setHasMore(false)
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const cat = searchParams.get('category')
    if (cat) setCategoryNumber(cat)
  }, [searchParams])

  useEffect(() => {
    setPosts([])
    setPage(1)
    fetchPosts(1, debouncedSearch)
  }, [page, debouncedSearch, categoryNumber, provinceFilter, priceRange])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchTerm.length > 0) {
      setPosts([])
      setHasMore(true)
      setPage(1)
    }
  }

  return (
    <div className='px-4'>
      {/* Search Input */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className='relative mt-4'
      >
        <input
          type='text'
          placeholder='جستجو...'
          className='w-full px-4 py-3 rounded-lg border dark:border-gray-600 border-gray-300 focus:border-blue-500 focus:outline-none shadow-sm dark:bg-gray-900 dark:text-white'
          value={searchTerm}
          onChange={e => {
            setSearchTerm(e.target.value)
            if (e.target.value === '') {
              setPosts([])
              setHasMore(true)
              setPage(1)
            }
          }}
          onKeyDown={handleKeyDown}
        />
        <button
          onClick={() => setDrawerOpen(true)}
          className='absolute top-3 left-3 text-xl text-gray-500 hover:text-[#00A693]'
        >
          <Funnel />
        </button>
      </motion.div>

      <div className='w-full my-2 gap-2 grid grid-cols-2'>
        {categoryNumber.length != 0 && (
          <Button onClick={() => { setCategoryNumber('') }} className=' bg-gray-500 dark:bg-gray-700 dark:text-gray-200 flex gap-2 p-2 rounded-3xl justify-center items-center'>
            <span className='pr-1'>{category[Number(categoryNumber) - 1].display_name}</span>
            <CircleXIcon size={20} />
          </Button>
        )}
        {provinceFilter.length != 0 && (
          <Button onClick={() => { setProvinceFilter('') }} className='bg-gray-500 dark:bg-gray-700 dark:text-gray-200 flex gap-2 p-2 rounded-3xl justify-center items-center'>
            <span className='pr-1'>{provinceFilter}</span>
            <CircleXIcon size={20} />
          </Button>
        )}
        {priceRange[0] != 0 && (
          <Button
            onClick={() => setPriceRange([0, priceRange[1]])}
            className='bg-gray-500 dark:bg-gray-700 dark:text-gray-200 flex gap-2 p-2 rounded-3xl justify-center items-center'
          >
            <span className='pr-1'>حداقل قیمت: {toPersianDigits(priceRange[0].toLocaleString())}</span>
            <CircleXIcon size={20} />
          </Button>
        )}
        {priceRange[1] != 10000000 && (
          <Button
            onClick={() => setPriceRange([priceRange[0], 10000000])}
            className='bg-gray-500 dark:bg-gray-700 dark:text-gray-200 flex gap-2 p-2 rounded-3xl justify-center items-center'
          >
            <span className='pr-1'>حداکثر قیمت: {toPersianDigits(priceRange[1].toLocaleString())}</span>
            <CircleXIcon size={20} />
          </Button>
        )}
      </div>

      {/* Posts Grid */}
      <InfiniteScroll
        dataLength={posts.length}
        next={() => setPage(prev => prev + 1)}
        hasMore={hasMore}
        loader={<LoadingSkeleton />}
        endMessage={
          <div></div>
        }
      >
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>
          {posts.map((post, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              initial='hidden'
              animate='visible'
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Link
                href={`/book/${post.id}`}
                className='bg-white dark:bg-gray-800 rounded-xl shadow-md p-3 flex gap-3 hover:shadow-xl transition duration-300'
              >
                <Image
                  src={post.front_image_details.image}
                  alt={post.title}
                  width={10000}
                  height={1400000}
                  className='w-[100px] h-[140px] object-cover rounded-lg'
                />
                <div className='flex flex-col justify-between flex-grow'>
                  <div>
                    <h2 className='text-lg font-semibold text-gray-800 dark:text-white'>
                      {post.title}
                    </h2>
                    <h3 className='text-sm text-gray-500 dark:text-gray-400'>
                      {post.author}
                    </h3>
                  </div>
                  <div className='flex justify-between items-end mt-2'>
                    <span className='text-xs px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded-full'>
                      {post.province}
                    </span>
                    <span className='text-sm text-gray-700 dark:text-gray-300'>
                      {toPersianNumber(post.sale_price)}{' '}
                      <span className='text-xs'>تومان</span>
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </InfiniteScroll>

      {/* Empty State */}
      {posts.length === 0 && !loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className='flex justify-center items-center mt-12'
        >
          <Empty />
        </motion.div>
      )}
      <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
        <DrawerContent className="p-6 space-y-6 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="flex gap-4">
            <div className="w-1/2">
              <select
                value={provinceFilter}
                className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-black dark:text-white rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                onChange={(e) => setProvinceFilter(e.target.value)}
              >
                <option value=''>انتخاب شهر</option>
                {province.map((item, index) => (
                  <option value={item.value} key={index}>
                    {item.display_name}
                  </option>
                ))}
              </select>
            </div>

            <div className="w-1/2">
              <select
                value={categoryNumber}
                className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-black dark:text-white rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                onChange={(e) => setCategoryNumber(e.target.value)}
              >
                <option value=''>انتخاب دسته بندی</option>
                {category.map((item, index) => (
                  <option value={item.value} key={index}>
                    {item.display_name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <PriceRangeSlider value={priceRange} setValue={setPriceRange} />

          <DrawerFooter className="pt-4 border-t border-gray-200 dark:border-gray-700">
            <Button
              className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition-colors"
              onClick={() => {
                setPosts([])
                console.log(priceRange);
                console.log(provinceFilter);
                console.log(categoryNumber);
                setPage(1)
                setDrawerOpen(false)
                fetchPosts(1, debouncedSearch)
              }}
            >
              اعمال فیلتر
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>

    </div>
  )
}

export default Infinite

const LoadingSkeleton = () => (
  <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 py-4'>
    {Array.from({ length: 2 }).map((_, index) => (
      <div
        key={index}
        className='bg-white dark:bg-gray-800 rounded-xl p-3 flex gap-3 shadow animate-pulse'
      >
        <div className='w-[100px] h-[140px] bg-gray-300 dark:bg-gray-700 rounded-lg'></div>
        <div className='flex flex-col justify-between flex-grow space-y-2'>
          <div className='h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4'></div>
          <div className='h-3 bg-gray-300 dark:bg-gray-600 rounded w-1/2'></div>
          <div className='h-3 bg-gray-300 dark:bg-gray-600 rounded w-1/4'></div>
        </div>
      </div>
    ))}
  </div>
)
