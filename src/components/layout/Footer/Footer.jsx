"use client";
import React from "react";
import {
  FaGithub,
  FaTelegram,
  FaInstagram,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";
import Link from "next/link";
import { Instagram, Mail, Phone, Send } from "lucide-react";
import toPersianDigits from "@/toPersionDigit";

export default function Footer() {
  return (
    <footer className="w-full min-h-[278px] bg-[#556B2F] relative md:mt-24 mt-[700px]">
        <div className=" absolute bottom-10 opacity-70 flex justify-center w-full">
      <h1 className="text-[14px] text-[#FFFFFF]">تمامی حقوق مادی و معنوی برای خوشناز محفوظ است</h1>
        </div>
      <div className="w-full flex justify-center absolute bottom-[100px] z-10">
        <div className="grid md:grid-cols-5 md:gap-0 m-1 md:m-0 gap-10 grid-cols-1 md:min-w-0 min-w-full md:max-w-[1150px] min-h-[249px] bg-[#FFFFFF] p-10 border rounded-2xl shadow">
          {/*first item*/}
          <div className="flex flex-col gap-4">
            <div>
              <h2>رواق</h2>
            </div>
            <div className="flex items-center gap-1">
              <Phone color="#23404C" size={18} />
              <h3 className="text-[#23404C]">{toPersianDigits('021- ۱۲۳۴۵۶۷۸۹')}</h3>
            </div>
            <div className="flex items-center gap-1">
              <Mail color="#23404C" size={18} />
              <h3 className="text-[#23404C]">info@rwaq.com</h3>
            </div>
          </div>

          {/*second item*/}
          <div className="flex flex-col gap-4">
            <h3 className="text-[#23404C] text-[16px]">درباره ما</h3>
            <h3 className="text-[#23404C] text-[16px]">تماس با ما</h3>
            <h3 className="text-[#23404C] text-[16px]">محصولات</h3>
            <h3 className="text-[#23404C] text-[16px]">مقالات</h3>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-[#23404C] text-[16px]">درباره ما</h3>
            <h3 className="text-[#23404C] text-[16px]">تماس با ما</h3>
            <h3 className="text-[#23404C] text-[16px]">محصولات</h3>
            <h3 className="text-[#23404C] text-[16px]">مقالات</h3>
          </div>


          <div className="flex flex-col gap-4">
            <h3 className="text-[#23404C] text-[16px]">درباره ما</h3>
            <div className="flex gap-4">
              <div className=" w-[36px] h-[36px] border border-[#979797] flex justify-center items-center rounded-xl">
                <Instagram size={18} color="#979797" />
              </div>
              <div className=" w-[36px] h-[36px] border border-[#979797] flex justify-center items-center rounded-xl">
                <FaTelegram size={18} color="#979797" />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-[#23404C] text-[16px]">عضویت در خبرنامه</h3>
            
            <div className="relative border rounded-lg w-full pl-10 py-2">
              <input type="text" placeholder="ایمیل خود را وارد کنید ..." className="text-[10.5px] outline-none text-[#767676] pr-2  w-full"/>
              <div className="absolute top-3 left-2">
                <Send size={18} color="#767676"/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}