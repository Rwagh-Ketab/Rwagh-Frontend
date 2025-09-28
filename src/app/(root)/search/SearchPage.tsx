

'use client'

import type React from 'react'
import { useEffect, useState, useRef } from 'react'
import axios, { AxiosError } from 'axios'
import Link from 'next/link'
import Image from 'next/image'
import InfiniteScroll from 'react-infinite-scroll-component'
import { motion } from 'framer-motion'
import { useDebounce } from 'use-debounce'
import { useSearchParams } from 'next/navigation'
import Head from 'next/head'

import BASE_URL from '@/const/config'
import { category } from '../post/category'
import { province } from '../post/province'
import { Tbook } from '@/types/Book'
import PriceRangeSlider from '@/components/search/filterDrawer/PriceRangeSlider'
import toPersianDigits from '@/toPersionDigit'
import Empty from '@/assets/Empty/Empty'
import { Drawer, DrawerContent } from '@/components/ui/drawer'
import { CircleXIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 },
}

const FilterButton = ({ label, onClick }: { label: string, onClick: () => void }) => (
  <Button
    onClick={onClick}
    className='bg-gray-500 dark:bg-gray-700 dark:text-gray-200 flex gap-2 p-2 rounded-3xl justify-center items-center'
  >
    <span className='pr-1'>{label}</span>
    <CircleXIcon size={20} />
  </Button>
)

const Infinite = () => {
  const [posts, setPosts] = useState<Tbook[]>([])
  const [hasMore, setHasMore] = useState(true)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const controllerRef = useRef<AbortController | null>(null)
  const searchParams = useSearchParams()

  // Filter states
  const [priceRange, setPriceRange] = useState<number[]>([0, 10000000])
  const [categoryNumber, setCategoryNumber] = useState<string>('')
  const [provinceFilter, setProvinceFilter] = useState<string>('')
  const [drawerOpen, setDrawerOpen] = useState(false)

  const [debouncedSearch] = useDebounce(searchTerm, 500)

  const fetchPosts = async (pageNum: number, search?: string) => {
    setLoading(true)

    // Cancel previous request
    controllerRef.current?.abort()
    const newController = new AbortController()
    controllerRef.current = newController

    try {
      const { data } = await axios.get(
        `${BASE_URL}/bookcase/books/?page=${pageNum}&page_size=10&search=${search || ''}&category=${categoryNumber}&province=${provinceFilter}&min_price=${priceRange[0]}&max_price=${priceRange[1]}`,
        { signal: newController.signal }
      )

      if (pageNum === 1) {
        setPosts(data.results)
      } else {
        setPosts(prev => [...prev, ...data.results])
      }

      setHasMore(data.results.length === 10)
    } catch (err) {
      const error = err as AxiosError<{ name: string }>
      if (error.name !== 'CanceledError' && error.name !== 'AbortError') {
        console.error(err)
        setHasMore(false)
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const cat = searchParams.get('category')
    const query = searchParams.get('query')
    if (cat) setCategoryNumber(cat)
    if (query) setSearchTerm(query)
  }, [searchParams])

  useEffect(() => {
    setPosts([])
    setPage(1)
    fetchPosts(1, debouncedSearch)
  }, [categoryNumber, provinceFilter, priceRange])

  useEffect(() => {
    fetchPosts(page, debouncedSearch)
  }, [page, debouncedSearch])

  return (
    <>
      <Head>
        <title>جستجو و فیلتر کتاب‌ها</title>
        <meta name="description" content="جستجو و مشاهده کتاب‌ها با قابلیت فیلتر بر اساس قیمت، دسته بندی و شهر" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="جستجو و فیلتر کتاب‌ها" />
        <meta property="og:description" content="جستجو و مشاهده کتاب‌ها با قابلیت فیلتر بر اساس قیمت، دسته بندی و شهر" />
      </Head>

      <div className='flex flex-col md:flex-row gap-4'>
        {/* Mobile Filter Buttons */}
        <div className='flex md:hidden gap-2 flex-wrap m-2'>
          <Button onClick={() => setDrawerOpen(true)} className='rounded-3xl'>اعمال فیلتر</Button>
          {searchTerm && <FilterButton label={searchTerm} onClick={() => setSearchTerm('')} />}
          {categoryNumber && <FilterButton label={category[Number(categoryNumber) - 1].display_name} onClick={() => setCategoryNumber('')} />}
          {provinceFilter && <FilterButton label={provinceFilter} onClick={() => setProvinceFilter('')} />}
          {priceRange[0] !== 0 && <FilterButton label={`حداقل قیمت: ${toPersianDigits(priceRange[0].toLocaleString())}`} onClick={() => setPriceRange([0, priceRange[1]])} />}
          {priceRange[1] !== 10000000 && <FilterButton label={`حداکثر قیمت: ${toPersianDigits(priceRange[1].toLocaleString())}`} onClick={() => setPriceRange([priceRange[0], 10000000])} />}
        </div>

        {/* Sidebar Filters for Desktop */}
        <aside className='hidden md:flex flex-col gap-4 sticky top-4 border p-4 rounded-lg bg-white dark:bg-gray-900 text-black dark:text-white'>
          <div className='flex justify-between items-center'>
            <h2 className='text-xl font-semibold mb-2'>اعمال فیلتر</h2>
            {searchTerm && <FilterButton  label={searchTerm} onClick={() => setSearchTerm('')} />}
          </div>
          <select value={provinceFilter} onChange={(e) => setProvinceFilter(e.target.value)} className='input-select'>
            <option value='' className='dark:bg-black'>انتخاب شهر</option>
            {province.map((p, i) => <option key={i} className='dark:bg-black' value={p.value}>{p.display_name}</option>)}
          </select>
          <select value={categoryNumber} onChange={(e) => setCategoryNumber(e.target.value)} className='input-select'>
            <option value='' className='dark:bg-black'>انتخاب دسته بندی</option>
            {category.map((c, i) => <option className='dark:bg-black' key={i} value={c.value}>{c.display_name}</option>)}
          </select>
          <PriceRangeSlider value={priceRange} setValue={setPriceRange} />
        </aside>

        {/* Posts Grid */}
        <main className='flex-1'>
          {/* وقتی اولین بار داره داده لود میشه */}
          {loading && posts.length == 0 && (
            <LoadingSkeleton />
          )}

          {/* وقتی داده‌ها اومده و لودینگ نیست */}
          {!loading && posts.length > 0 && (
            <InfiniteScroll
              dataLength={posts.length}
              next={() => setPage(prev => prev + 1)}
              hasMore={hasMore}
              loader={<LoadingSkeleton />}
              endMessage={<p className='text-center py-4 text-gray-500 dark:text-gray-400'>پایان لیست</p>}
            >
              <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>
                {posts.map((post, index) => (
                  <motion.article
                    key={post.id}
                    variants={cardVariants}
                    initial='hidden'
                    animate='visible'
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className='bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300'
                  >
                    <Link href={`/book/${post.id}`} className='flex gap-3 p-3'>
                      <Image
                        src={post.front_image_details.image}
                        alt={post.title}
                        width={100}
                        height={140}
                        className='object-cover rounded-lg'
                      />
                      <div className='flex flex-col justify-between flex-grow'>
                        <div>
                          <h3 className='text-lg font-semibold text-gray-800 dark:text-white'>{post.title}</h3>
                          <p className='text-sm text-gray-500 dark:text-gray-400'>{post.author}</p>
                        </div>
                        <div className='flex justify-between items-end mt-2'>
                          <span className='text-xs px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded-full'>
                            {post.province}
                          </span>
                          <span className='text-sm text-green-1'>
                            {post.sale_price.toLocaleString('fa-IR')} <span className='text-xs'>تومان</span>
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                ))}
              </div>
            </InfiniteScroll>
          )}

          {/* وقتی هیچ نتیجه‌ای نیست */}
          {!loading && posts.length === 0 && (
            <div className='flex justify-center items-center mt-12'>
              <Empty />
            </div>
          )}
        </main>

      </div>

      {/* Drawer for Mobile Filters */}
      <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
        <DrawerContent className="p-6 space-y-6 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="flex gap-4">
            <select value={provinceFilter} onChange={(e) => setProvinceFilter(e.target.value)} className='input-select w-1/2'>
              <option value=''>انتخاب شهر</option>
              {province.map((p, i) => <option key={i} value={p.value}>{p.display_name}</option>)}
            </select>
            <select value={categoryNumber} onChange={(e) => setCategoryNumber(e.target.value)} className='input-select w-1/2'>
              <option value=''>انتخاب دسته بندی</option>
              {category.map((c, i) => <option key={i} value={c.value}>{c.display_name}</option>)}
            </select>
          </div>
          <PriceRangeSlider value={priceRange} setValue={setPriceRange} />
        </DrawerContent>
      </Drawer>
    </>
  )
}

export default Infinite

const LoadingSkeleton = () => (
  <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 py-4'>
    {Array.from({ length: 3 }).map((_, index) => (
      <div key={index} className='bg-white dark:bg-gray-800 rounded-xl p-3 flex gap-3 shadow animate-pulse'>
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
