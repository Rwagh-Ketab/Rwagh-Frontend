import React from 'react';
import EitaaIcon from './EitaaIcon';

interface EitaaLinkProps {
  eitaa_id: string;
}

export default function EitaaLink({ eitaa_id }: EitaaLinkProps) {
  const handleOpenEitaa = () => {
    const eitaaAppUrl = `eitaa://resolve?domain=${eitaa_id}`;
    const eitaaWebUrl = `https://eitaa.com/${eitaa_id}`;

    const now = Date.now();

    // تلاش برای باز کردن اپ
    window.location.href = eitaaAppUrl;

    // بعد از 1 ثانیه بررسی می‌کنیم آیا اپ باز شده یا نه
    setTimeout(() => {
      const elapsed = Date.now() - now;

      // اگر مرورگر هنوز در همین تبه و زمان کمی گذشته، یعنی اپ باز نشده
      if (elapsed < 1500) {
        window.open(eitaaWebUrl, '_blank');
      }
    }, 1000);
  };

  if (!eitaa_id) return null;

  return (
    <button
      className='hover:cursor-pointer p-3'
      onClick={handleOpenEitaa}
    >
      <EitaaIcon size={30} />
    </button>
  );
}
