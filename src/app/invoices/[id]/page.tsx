import React from 'react'
import Invoice from './invoice';

async function page({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return (
        <Invoice id={id} />
    )
}

export default page