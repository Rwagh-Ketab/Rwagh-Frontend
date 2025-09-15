import React from 'react'
import Invoice from './invoice';
import type { Metadata } from 'next'

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

async function page({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return (
        <Invoice id={id} />
    )
}

export default page