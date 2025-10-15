'use client'
import TelegramIcon from './TelegramIcon';

interface TelegramLinkProps {
    telegram_id: string;
}

export default function TelegramLink({ telegram_id }: TelegramLinkProps) {
    const handleOpenTelegram = () => {
        const tgAppUrl = `tg://resolve?domain=${telegram_id}`;
        const tgWebUrl = `https://t.me/${telegram_id}`;

        // سعی می‌کنیم اپ تلگرام را باز کنیم
        window.location.href = tgAppUrl;

        // اگر اپ تلگرام نصب نباشه، بعد از 1 ثانیه بفرست به نسخه وب
        setTimeout(() => {
            window.open(tgWebUrl, '_blank');
        }, 1000);
    };

    if (!telegram_id) return null;

    return (
        <button className='hover:cursor-pointer p-3' onClick={handleOpenTelegram}>
            <TelegramIcon size={30} />
        </button>
    );
}
