import React from 'react';
import EitaaIcon from './EitaaIcon';

interface EitaaLinkProps {
    eitaa_id: string;
}

export default function EitaaLink({ eitaa_id }: EitaaLinkProps) {
    const handleOpenEitaa = () => {
        const eitaaAppUrl = `eitaa://resolve?domain=${eitaa_id}`;
        const eitaaWebUrl = `https://eitaa.com/${eitaa_id}`;

        // سعی می‌کنیم اپ ایتا را باز کنیم
        window.location.href = eitaaAppUrl;

        // اگر اپ نصب نبود، بعد از 1 ثانیه نسخه وب باز می‌شود
        setTimeout(() => {
            window.open(eitaaWebUrl, '_blank');
        }, 1000);
    };

    if (!eitaa_id) return null;

    return (
        <button className='hover:cursor-pointer p-3' onClick={handleOpenEitaa}>
            <EitaaIcon size={30} />
        </button>
    );
}
