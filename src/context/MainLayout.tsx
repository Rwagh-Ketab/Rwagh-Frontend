'use client'
import React, { useState } from 'react'
import { AppContext } from './AppContext'

export default function MainLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  const [access, setAccess] = useState<string>('')

  return (
    <AppContext.Provider
      value={{ access, setAccess }}
    >
      <div>
        {children}
      </div>
    </AppContext.Provider>
  )
}
