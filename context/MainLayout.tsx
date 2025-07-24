'use client'
import Header from '../components/layout/Header/Header';
import Footer from '../components/layout/Footer/Footer';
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
      value={{  access, setAccess }}
    >
      <div>
        <Header />
        {children}
        <Footer />
      </div>
    </AppContext.Provider>
  )
}
