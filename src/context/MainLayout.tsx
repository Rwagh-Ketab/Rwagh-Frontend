'use client'
import React, { useEffect, useState } from 'react'
import { AppContext } from './AppContext'
import { User } from '@/types/User'

export default function MainLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  const [access, setAccess] = useState<string | undefined | null>()
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    setAccess(localStorage.getItem('access'))
  }, [])


  return (
    <AppContext.Provider
      value={{ access, setAccess, user, setUser }}
    >
      <div>
        {children}
      </div>
    </AppContext.Provider>
  )
}
