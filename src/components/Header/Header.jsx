'use client'

import Link from 'next/link'
import React, { useState, useEffect, useContext } from 'react'
import { AppContext } from '../../../context/AppContext'
import config from '../../config'
import Buttons_Main from './Buttons'
import axios from 'axios'
import toast, { Toaster } from 'react-hot-toast'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faHouse,
  faCartShopping,
  faUser,
  faMagnifyingGlass,
  faPlusCircle
} from '@fortawesome/free-solid-svg-icons'

export default function Header () {
  const [loading, setLoading] = useState(true)
  const { setAccess, access } = useContext(AppContext)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const fetchUserData = async () => {
    await axios
      .post(`${config.BASE_URL}/auth/refresh/`, {
        refresh: localStorage.getItem('refresh')
      })
      .then(res => {
        const data = res.data
        localStorage.setItem('refresh', data.refresh)
        setAccess(() => data.access)
      })
      .finally(() => {
        setLoading(false)
      })
  }

  useEffect(() => {
    fetchUserData()
  }, [])

  const logout = async () => {
    try {
      await axios.post(
        `${config.BASE_URL}/auth/logout/`,
        {
          refresh: localStorage.getItem('refresh')
        },
        {
          headers: {
            ...(access && { Authorization: `Bearer ${access}` }),
            'Content-Type': 'application/json'
          }
        }
      )
      localStorage.removeItem('refresh')
      setAccess(null)
      toast.success('!با موفقیت خارج شدید')
      setMobileMenuOpen(false)
    } catch {}
  }

  return (
    <>
      <header className='sticky top-0 z-50 flex items-center justify-between w-full px-4 py-3 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 shadow-sm sm:px-6 lg:px-8'>
        <div className='flex items-center justify-between w-full'>
          {/* Logo */}
          <Link
            className='text-2xl font-black text-blue-600 dark:text-blue-400 tracking-tight hover:text-blue-700 dark:hover:text-blue-500 transition-colors duration-300'
            href='/'
          >
            رواق
          </Link>

          {/* Desktop Navigation */}
          <nav className='hidden md:flex items-center gap-6 text-sm font-medium'>
            <Link
              href='/'
              className='flex items-center gap-2 px-3 py-2 hover:text-blue-500 dark:hover:text-blue-400 transition-colors rounded-lg'
            >
              <FontAwesomeIcon icon={faHouse} className='text-base w-4' />
              <span>خانه</span>
            </Link>
            <Link
              href='/search'
              className='flex items-center gap-2 px-3 py-2 hover:text-blue-500 dark:hover:text-blue-400 transition-colors rounded-lg'
            >
              <FontAwesomeIcon
                icon={faMagnifyingGlass}
                className='text-base w-4'
              />
              <span>جستجو</span>
            </Link>
            <Link
              href='/cart'
              className='flex items-center gap-2 px-3 py-2 hover:text-blue-500 dark:hover:text-blue-400 transition-colors rounded-lg'
            >
              <FontAwesomeIcon
                icon={faCartShopping}
                className='text-base w-4'
              />
              <span>سبد خرید</span>
            </Link>
            <Link
              href='/dashboard'
              className='flex items-center gap-2 px-3 py-2 hover:text-blue-500 dark:hover:text-blue-400 transition-colors rounded-lg'
            >
              <FontAwesomeIcon icon={faUser} className='text-base w-4' />
              <span>پروفایل</span>
            </Link>
          </nav>

          {/* Auth Buttons */}
          <div className='flex items-center gap-4'>
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className='md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors'
              aria-label='Toggle menu'
            >
              <svg
                className='w-6 h-6'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M6 18L18 6M6 6l12 12'
                  />
                ) : (
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M4 6h16M4 12h16M4 18h16'
                  />
                )}
              </svg>
            </button>

            {/* Desktop Auth Button */}
            <div className='hidden md:block'>
              {access ? (
                <button
                  onClick={logout}
                  className='px-4 py-2 text-sm font-medium bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors shadow-sm'
                >
                  خروج
                </button>
              ) : (
                loading && (
                  <div
                    className={`${
                      loading ? 'opacity-25' : ''
                    } px-4 py-2 text-sm font-medium bg-red-500 text-white rounded-lg shadow-sm`}
                  >
                    خروج
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className='fixed inset-0 z-40 mt-16 md:hidden'>
          <div className='bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 shadow-lg'>
            <nav className='flex flex-col p-4 space-y-2'>
              <Link
                href='/'
                onClick={() => setMobileMenuOpen(false)}
                className='flex items-center gap-3 px-4 py-3 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors'
              >
                <FontAwesomeIcon icon={faHouse} className='text-lg w-5' />
                <span className='font-medium'>خانه</span>
              </Link>
              <Link
                href='/search'
                onClick={() => setMobileMenuOpen(false)}
                className='flex items-center gap-3 px-4 py-3 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors'
              >
                <FontAwesomeIcon
                  icon={faMagnifyingGlass}
                  className='text-lg w-5'
                />
                <span className='font-medium'>جستجو</span>
              </Link>
              <Link
                href='/cart'
                onClick={() => setMobileMenuOpen(false)}
                className='flex items-center gap-3 px-4 py-3 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors'
              >
                <FontAwesomeIcon
                  icon={faCartShopping}
                  className='text-lg w-5'
                />
                <span className='font-medium'>سبد خرید</span>
              </Link>
              <Link
                href='/dashboard'
                onClick={() => setMobileMenuOpen(false)}
                className='flex items-center gap-3 px-4 py-3 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors'
              >
                <FontAwesomeIcon icon={faUser} className='text-lg w-5' />
                <span className='font-medium'>پروفایل</span>
              </Link>

              <Link
                href='/post'
                onClick={() => setMobileMenuOpen(false)}
                className='flex items-center gap-3 px-4 py-3 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors'
              >
                <FontAwesomeIcon icon={faPlusCircle} className='text-lg w-5' />
                <span className='font-medium'>افزودن کتاب جدید برای فروش</span>
              </Link>

              {access && (
                <button
                  onClick={logout}
                  className='flex items-center justify-center gap-2 px-4 py-3 mt-2 text-sm font-medium text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors'
                >
                  <span>خروج از حساب کاربری</span>
                </button>
              )}
            </nav>
          </div>
        </div>
      )}

      <Toaster position='top-left' />

      <Buttons_Main />
    </>
  )
}
