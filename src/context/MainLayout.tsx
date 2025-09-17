'use client'
import React, { useState } from 'react'
import { AppContext } from './AppContext'
import { User } from '@/types/User'

export default function MainLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  const [access, setAccess] = useState<string>('')
  const [user, setUser] = useState<User | null>(null)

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
