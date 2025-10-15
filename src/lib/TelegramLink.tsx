'use client'
import TelegramIcon from './TelegramIcon';

interface TelegramLinkProps {
    telegram_id: string;
}

export default function TelegramLink({ telegram_id }: TelegramLinkProps) {
    const handleOpenTelegram = () => {
        const tgAppUrl = `tg://resolve?domain=${telegram_id}`;
        const tgWebUrl = `https://t.me/${telegram_id}`;

        const now = Date.now();

        // تلاش برای باز کردن اپ تلگرام
        window.location.href = tgAppUrl;

        // بررسی اینکه آیا اپ باز شده یا نه
        setTimeout(() => {
            const elapsed = Date.now() - now;

            // اگر مرورگر هنوز فعاله (اپ باز نشده)
            if (elapsed < 1500) {
                window.open(tgWebUrl, '_blank');
            }
        }, 1000);
    };

    if (!telegram_id) return null;

    return (
        <button
            className='hover:cursor-pointer p-3'
            onClick={handleOpenTelegram}
        >
            <TelegramIcon size={30} />
        </button>
    );
}
