'use client';

import BASE_URL from "@/const/config";
import { AppContext } from "@/context/AppContext";
import axios from "axios";
import { useContext } from "react";

export const useGet = () => {
  const { access } = useContext(AppContext);

  const Get = async (url: string) => {
    try {
      const res = await axios.get(`${BASE_URL}${url}`, {
        headers: {
          ...(access && { Authorization: `Bearer ${access}` }),
        },
      });
      return res.data;
    } catch (err) {
      return err;
    }
  };

  return { Get };
};
