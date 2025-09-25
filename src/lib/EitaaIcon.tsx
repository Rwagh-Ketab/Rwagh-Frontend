import React from "react";
import Image from "next/image";
import eitaa_icon from "@/assets/icons/eitaa-icon-colorful.png";

function EitaaIcon({ size }: { size: number }) {
  return <Image src={eitaa_icon} alt="eitaa icon" width={size} height={size} />;
}
export default EitaaIcon;
