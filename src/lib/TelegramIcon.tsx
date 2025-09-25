import React from "react";
import Image from "next/image";
import telegram_icon from "@/assets/icons/Jowhareh_galleries_5_poster_9527a12f-f479-476f-8820-93af077360db.png";

function TelegramIcon({ size }: { size: number }) {
  return <Image src={telegram_icon} alt="eitaa icon" width={size} height={size} />;
}

export default TelegramIcon;
