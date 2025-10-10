import React from 'react'
import Footer from '@/components/layout/Footer/Footer'


function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      {children}
      <Footer />
    </div>
  )
}

export default Layout
