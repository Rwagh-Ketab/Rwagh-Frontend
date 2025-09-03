'use client'

function error() {
    return (
        <div className="min-h-[300px] w-full flex justify-center items-center">
            <div className="flex flex-col items-center space-y-4">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-12 w-12 text-red-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                </svg>
                <h1 className="text-red-600 dark:text-red-400 text-lg font-medium">
                    خطا در دریافت اطلاعات
                </h1>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                    لطفاً دوباره تلاش کنید
                </p>
            </div>
        </div>
    )
}

export default error