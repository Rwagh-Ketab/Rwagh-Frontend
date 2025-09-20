'use client'
import React from 'react'
import Lottie from 'lottie-react'
import Empty from './empty.json'

const EmptyComponent = () => {
  return <div className='min-h-screen flex justify-center items-center'>
    <Lottie animationData={Empty} loop={true} style={{ width: 300 }} />
  </div>
}

export default EmptyComponent
