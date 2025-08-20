import React from 'react'

function loading() {
    return (
        <main dir="rtl" className="min-h-screen p-6 bg-neutral-50 dark:bg-neutral-900">
            <div className="mx-auto max-w-3xl animate-pulse">
                {/* Header Skeleton */}
                <div className="h-10 bg-neutral-300 dark:bg-neutral-700 rounded mb-4 w-3/4"></div>
                <div className="h-4 bg-neutral-300 dark:bg-neutral-700 rounded mb-8 w-1/3"></div>

                {/* Image Skeleton */}
                <div className="h-64 bg-neutral-300 dark:bg-neutral-700 rounded-2xl mb-8"></div>

                {/* Content Skeleton */}
                <div className="space-y-4">
                    {Array(6).fill(0).map((_, i) => (
                        <div key={i} className="h-4 bg-neutral-300 dark:bg-neutral-700 rounded w-full"></div>
                    ))}
                    <div className="h-32 bg-neutral-300 dark:bg-neutral-700 rounded mt-4"></div>
                </div>

                {/* Footer Skeleton */}
                <div className="flex justify-between mt-10 text-xs">
                    <div className="h-3 w-20 bg-neutral-300 dark:bg-neutral-700 rounded"></div>
                    <div className="h-3 w-32 bg-neutral-300 dark:bg-neutral-700 rounded"></div>
                </div>
            </div>
        </main>
    )
}

export default loading