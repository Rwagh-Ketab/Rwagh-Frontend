'use client'
import Image from 'next/image'
import axios from 'axios'
import Link from 'next/link'
import { useContext, useEffect, useState } from 'react'
import BASE_URL from '@/const/config'
import EmptyComponent from '@/assets/Empty/Empty'
import { Tbook } from '@/types/Book'
import { AppContext } from '@/context/AppContext'
import { useSearchParams } from 'next/navigation'

const Infinite = ({ id_person }: { id_person: number }) => {
    const searchParams = useSearchParams()
    const [posts, setPosts] = useState<Tbook[]>([])
    const [loading, setLoading] = useState(true)
    const [url, setUrl] = useState(`${BASE_URL}/bookcase/books/?created_by=${id_person}&page=1&page_size=10`)
    const { access } = useContext(AppContext)
    const first_name = searchParams.get('first_name')
    const last_name = searchParams.get('last_name')

    // Function to fetch posts
    const fetchPosts = async () => {
        try {
            const { data } = await axios.get(url,
                {
                    headers: {
                        ...(access && { Authorization: `Bearer ${access}` })
                    }
                }
            )

            console.log(data);

            setPosts(prevPosts => {
                const newResults = data.results.filter(
                    (item: Tbook) => !prevPosts.some(prev => prev.id === item.id)
                )
                return [...prevPosts, ...newResults]
            })


            if (data.next != null) {
                setUrl(data.next)
            }
            else
                setUrl('')
        } catch (err: unknown) {
            if (err)
                console.log(err);
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        setLoading(true)
        fetchPosts()
    }, [access])

    // useEffect(() => {
    //   const handleScroll = () => {
    //     if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100 && !loading && url.length > 0) {
    //       setLoading(true)
    //       fetchPosts()
    //     }
    //   }
    //   window.addEventListener('scroll', handleScroll)
    //   return () => window.removeEventListener('scroll', handleScroll)
    // }, [loading])

    if (posts.length == 0) {
        return (<div className='w-full flex justify-center items-center'>
            <EmptyComponent />
        </div>)
    }

    return (
        <div className='grid grid-cols-1 md:grid-cols-3 gap-0.5 m-2'>
            {first_name && last_name && (
                <div className="mb-10 text-center">
                    <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
                        کتاب های {first_name} {last_name}                    </h1>
                    <div className="w-24 h-1 bg-indigo-500 mx-auto rounded-full"></div>
                </div>
            )}
            {posts.map((post, index) => (
                <Link
                    key={index} // It's important to add a key to each Link
                    className='flex m-1 bg-white relative p-2 shadow-md rounded-md dark:bg-gray-800'
                    href={`/book/${post.id}`}
                >
                    <h3 className='absolute top-0 right-0 text-[10px] px-2 py-1 rounded bg-red-500 m-3 text-white'>{post.status == 1 ? 'درانتظار تایید' : post.status == 2 ? 'تایید شده' : 'ردشده'}</h3>
                    <div className='flex-shrink-0'>
                        <Image
                            width={100}
                            height={10}
                            src={post.front_image_details.image}
                            className='rounded w-[100px] h-[160px]'
                            alt={post.title} // Use the title as an alt text for better accessibility
                        />
                    </div>
                    <div className='p-3 flex flex-col justify-between relative'>
                        <div>
                            <h2 className='text-gray-800 text-[16px] dark:text-gray-300'>
                                {post.title}
                            </h2>
                            <h3 className='text-gray-500 text-[14px] dark:text-gray-400'>
                                {post.author}
                            </h3>
                        </div>
                        <div className='text-[10px] dark:bg-gray-700 absolute flex gap-3 right-3 px-2 py-1 bottom-3 rounded-full bg-gray-300'>
                            <h4 className=''>{post.province}</h4>
                        </div>
                    </div>
                    <h3 className='absolute bottom-4 left-4 dark:text-gray-300'>
                        {Number(post.sale_price).toLocaleString('fa-IR')}
                        <span className='text-gray-400 text-[10px]'> تومان</span>
                    </h3>
                </Link>
            ))}

            {url.length > 0 && !loading && <button className='mx-auto bg-cream-1 text-green-1 my-2' onClick={() => {
                fetchPosts();
                setLoading(true)
                window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
            }}>مشاهده بیشتر نتایج</button>}

            {loading && <div className='grid grid-cols-1 md:grid-cols-3 gap-0.5 m-2'>
                {new Array(3).fill(null).map((_, index) => (
                    <div
                        key={index}
                        className='flex m-1 bg-white relative p-2 shadow-md rounded-md dark:bg-gray-800 animate-pulse'
                    >
                        <div className='flex-shrink-0'>
                            <div className='rounded w-[100px] h-[140px] dark:bg-gray-500 bg-gray-300'></div>
                        </div>
                        <div className='p-3 flex flex-col justify-between w-full'>
                            <div className='flex flex-col'>
                                <div className='h-4 w-3/4 dark:bg-gray-500 bg-gray-300 rounded mb-2'></div>
                                <div className='h-3 w-1/2 dark:bg-gray-500 bg-gray-300 rounded'></div>
                            </div>
                            <div className='absolute flex gap-3 right-3 px-2 py-1 bottom-3 rounded-full dark:bg-gray-500 bg-gray-300 opacity-50'>
                                <div className='h-3 w-1/3 dark:bg-gray-500 bg-gray-300 rounded'></div>
                            </div>
                        </div>
                        <h3 className='absolute bottom-4 left-4'>
                            <div className='h-4 w-1/2 dark:bg-gray-500 bg-gray-300 rounded'></div>
                        </h3>
                    </div>
                ))}
            </div>}
        </div>
    )
}

export default Infinite
