import React from "react";
import Image from "next/image";
import telegram_icon from "@/assets/icons/telegram.svg";

function TelegramIcon({ size }: { size: number }) {
  return <Image src={telegram_icon} alt="eitaa icon" width={size} height={size} />;
}

export default TelegramIcon;
