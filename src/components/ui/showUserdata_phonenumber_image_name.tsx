import toPersianDigits from '@/toPersianDigit'
import { User } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

function ShowUserdata_phonenumber_image_name({ user }: { user: { profile: string, first_name: string, last_name: string, phone_number: string } }) {
    return (
        <div className="flex items-center gap-3">
            <div className="size-[40px] bg-green-500 rounded-full flex items-center justify-center overflow-hidden">
                {user?.profile ? (
                    <Image
                        alt="عکس"
                        src={user.profile}
                        width={40}
                        height={40}
                        className="rounded-full object-cover"
                    />
                ) : (
                    <User size={22} className="text-white" />
                )}
            </div>
            <div>
                <h3 className="font-medium">{user?.first_name} {user?.last_name}</h3>
                <p className="text-xs text-gray-500">{toPersianDigits(user?.phone_number ? user?.phone_number : '')}</p>
            </div>
        </div>
    )
}

export default ShowUserdata_phonenumber_image_name