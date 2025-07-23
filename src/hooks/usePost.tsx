'use client';

import BASE_URL from '@/const/config';
import axios from 'axios';
import { AppContext } from '@/context/AppContext';
import { useContext } from 'react';

export function usePost<T = unknown>() {
  const { access } = useContext(AppContext);

  const Post = (url: string, values: T) => {
    // مستقیماً Promise axios رو برمی‌گردونیم بدون try-catch
    return axios.post(`${BASE_URL}${url}`, values, {
      headers: {
        ...(access && { Authorization: `Bearer ${access}` }),
      },
    }).then(res => res.data);  // فقط داده رو برمی‌گردونیم
  };

  return { Post };
}
