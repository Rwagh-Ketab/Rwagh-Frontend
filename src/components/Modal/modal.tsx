"use client";

import axios from "axios";
import { useFormik } from "formik";
import * as yup from "yup";
import { useContext, useReducer, useState } from "react";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import Image from "next/image";
import BASE_URL from "../../const/config";
import loading_img from "../../assets/loading.svg";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export type addressT = {
    id: string;
    address_line: string;
    postal_code: string;
};

type ModalProps = {
    cart_id: number | null;
    address: addressT[];
    setAddress: React.Dispatch<React.SetStateAction<addressT[] | undefined>>;
    showModal: boolean;
    setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
    setSuccess: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function Modal({ cart_id, address, setAddress, showModal, setShowModal, setSuccess }: ModalProps) {
    const { access } = useContext(AppContext);
    const [showAddToAddress, setShowAddToAddress] = useState(false)
    const [loadings, setLoadings] = useReducer(
        (state: { loading_add_address: boolean, loading_submit: boolean }, action: { type: string }) => {
            switch (action.type) {
                case "add_address":
                    return { ...state, loading_add_address: !state.loading_add_address };
                case "submit":
                    return { ...state, loading_submit: !state.loading_submit };
                default:
                    return state;
            }
        },
        { loading_add_address: false, loading_submit: false }
    );

    const validation_select_address = yup.object({
        address_id: yup.string().required("لطفاً یک آدرس را انتخاب کنید."),
    });

    const validation_address = yup.object({
        address_line: yup
            .string()
            .min(10, "آدرس باید حداقل ۱۰ کاراکتر باشد.")
            .max(250, "آدرس نمی‌تواند بیشتر از ۲۵۰ کاراکتر باشد.")
            .required("وارد کردن آدرس الزامی است."),
        postal_code: yup
            .string()
            .matches(/^\d{10}$/, "کد پستی باید دقیقا ۱۰ رقم باشد.")
            .required("کدپستی الزامی است."),
    });

    const select_address_formik = useFormik({
        initialValues: { address_id: "" },
        validationSchema: validation_select_address,
        onSubmit: async (values) => {
            setLoadings({ type: "submit" });
            await axios.post(`${BASE_URL}/cart/invoice/${cart_id}/`, values, {
                headers: { ...(access && { Authorization: `Bearer ${access}` }) },
            }).then(() => {

                toast.success("پیش فاکتور با موفقیت ثبت شد");
                setShowModal(false);
                setSuccess(true);
            }).catch((err) => {
                if (err.status === "409") {
                    const books = err.response.data.invoiced_books;
                    const names = books.map((b: { title: string }) => b.title).join(", ");
                    toast.error(`کتاب '${names}' قبلا رزرو شده است`, { style: { fontSize: "12px" } });
                }
            }).finally(() => {
                setLoadings({ type: "submit" });
            });
        },
    });

    const address_formik = useFormik({
        initialValues: { address_line: "", postal_code: "" },
        validationSchema: validation_address,
        onSubmit: async (values) => {
            setLoadings({ type: "add_address" });
            try {
                const res = await axios.post(`${BASE_URL}/account/address/`, values, {
                    headers: { ...(access && { Authorization: `Bearer ${access}` }) },
                });
                setAddress((prev) => ([...(prev ?? []), res.data]));
                select_address_formik.setValues({ address_id: res.data.id });
            } catch (err) {
                console.log(err);
            } finally {
                setLoadings({ type: "add_address" });
            }
        },
    });

    return (
        <Dialog open={showModal} onOpenChange={setShowModal} modal={false}>
            <DialogContent className="max-w-md space-y-6">
                <DialogHeader>
                    <DialogTitle className="text-center text-lg">انتخاب آدرس</DialogTitle>
                </DialogHeader>

                {address.length > 0 && (
                    <form onSubmit={select_address_formik.handleSubmit} className="space-y-4 max-h-[300px] overflow-y-auto">
                        {address.map((item) => (
                            <label
                                key={item.id}
                                className={`block border p-4 rounded-lg cursor-pointer transition text-sm space-y-1 
                  ${select_address_formik.values.address_id === item.id
                                        ? "border-blue-500 "
                                        : "border-gray-300"}
                  hover:border-blue-500`}
                            >
                                <input
                                    type="radio"
                                    name="address_id"
                                    checked={select_address_formik.values.address_id === item.id}
                                    onChange={() => select_address_formik.setFieldValue("address_id", item.id)}
                                    className="hidden"
                                />
                                <div>
                                    <div className="font-medium">{item.address_line}</div>
                                    <div className="text-gray-500 text-xs">کد پستی: {item.postal_code}</div>
                                </div>
                            </label>
                        ))}
                        {select_address_formik.errors.address_id && select_address_formik.touched.address_id && (
                            <p className="text-red-500 text-sm">{select_address_formik.errors.address_id}</p>
                        )}
                        <Button type="submit" className="w-full flex gap-2">
                            ثبت
                            {loadings.loading_submit && <Image alt="صبرکنید..." className="w-4" src={loading_img} />}
                        </Button>
                    </form>
                )}

                {showAddToAddress &&
                    <form onSubmit={address_formik.handleSubmit} className="space-y-4 border p-4 rounded-xl">
                        <div className="flex gap-3">
                            <div className="flex-1">
                                <Input
                                    placeholder="آدرس"
                                    {...address_formik.getFieldProps("address_line")}
                                />
                                {address_formik.errors.address_line && address_formik.touched.address_line && (
                                    <p className="text-red-500 text-xs mt-1">{address_formik.errors.address_line}</p>
                                )}
                            </div>
                            <div className="w-[40%]">
                                <Input
                                    placeholder="کد پستی"
                                    {...address_formik.getFieldProps("postal_code")}
                                />
                                {address_formik.errors.postal_code && address_formik.touched.postal_code && (
                                    <p className="text-red-500 text-xs mt-1">{address_formik.errors.postal_code}</p>
                                )}
                            </div>
                        </div>
                        <Button type="submit" className="w-full flex gap-2">
                            افزودن آدرس
                            {loadings.loading_add_address && <Image alt="درحال ارسال..." className="w-4" src={loading_img} />}
                        </Button>
                    </form>
                }
                <DialogFooter className="w-full">
                    <div className="flex w-full">
                        <Button variant="destructive" onClick={() => setShowModal(false)} className={`${showAddToAddress ? 'w-full' : 'w-[50%]'}`}>
                            بستن
                        </Button>
                        {!showAddToAddress &&
                            <Button className="w-[50%]" onClick={() => setShowAddToAddress(true)}>افزودن ادرس جدید</Button>}
                    </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}