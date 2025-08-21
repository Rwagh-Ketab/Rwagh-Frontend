import React from 'react'

function loading() {
  return (
  <div className="min-h-[300px] w-full flex justify-center items-center">
    <div className="flex flex-col items-center space-y-4">
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      <h1 className="text-lg font-medium">
        درحال بارگذاری اطلاعات...
      </h1>
    </div>
  </div>
  )
}

export default loading