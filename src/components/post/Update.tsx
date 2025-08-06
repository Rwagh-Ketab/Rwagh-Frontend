'use client'
import { Dispatch, SetStateAction, useContext, useState } from 'react'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { AppContext } from '../../context/AppContext'
import loadingSvg from '../../assets/loading.svg'
import Image from 'next/image'
import axios, { AxiosError } from 'axios'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import BASE_URL from '@/const/config'
import ImageCropper from '../../components/post/Cropper/ImageCropper'
import { TbookPost } from '@/components/types/Post'
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer"
import { province } from '@/app/post/province'
import { category } from '@/app/post/category'
import { condition } from '@/app/post/condition'
import { Tbook } from '../types/Book'

const Update = ({open , setOpen ,data} :{data:Tbook ,open:boolean , setOpen: Dispatch<SetStateAction<boolean>>}) => {
  const router = useRouter()
  const { access } = useContext(AppContext)
  const [error_, setError] = useState<string[]>()
  const [loading, setLoading] = useState(false)
  const [tradition, setTradition] = useState(false)

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('عنوان کتاب نباید خالی باشد'),
    author: Yup.string().required('نویسنده نباید خالی باشد'),
    category: Yup.string().required('دسته بندی نباید خالی باشد'),
    sale_price: Yup.string().required('قیمت کتاب نباید خالی باشد'),
    province: Yup.string().required('استان نباید خالی باشد'),
    description: Yup.string().max(100, 'به حداکثر رسیدید!'),
    front_image_asset: Yup.number().required('تصویر روی کتاب اجباری است.'),
    back_image_asset: Yup.number().required('عکس پشت کتاب اجباری است.')
  })

  const formik = useFormik<TbookPost>({
    initialValues: {
      front_image_asset: -1,
      back_image_asset: -1,
      title: data.title,
      author: data.author,
      category: String(data.category),
      description: data.description,
      province: data.province,
      sale_price: String(data.sale_price),
      condition:'',
      page_number: data.page_number,
      publish_year: data.publish_year,
      publisher: data.publisher,
      real_price: String(data.real_price),
      translator: data.traslator,
    },
    validationSchema,
    onSubmit:  values => {
      console.log(values);
      
            const formData = new FormData();

            formData.append('title', values.title);
            formData.append('author', values.author);
            formData.append('category', values.category);
            formData.append('description', values.description);
            formData.append('province', values.province);
            formData.append('sale_price', values.sale_price.toString());
            formData.append('condition', values.condition);
            formData.append('page_number', values.page_number.toString());
            formData.append('publish_year', values.publish_year.toString());
            formData.append('publisher', values.publisher);
            formData.append('real_price', values.real_price.toString());
            formData.append('translator', values.translator);
            formData.append('front_image_asset' , String(values.front_image_asset))
            formData.append('back_image_asset' , String(values.back_image_asset))
            
            setLoading(true)

            const post = async () => {
                await axios.patch(`${BASE_URL}/bookcase/books/${data.id}/`, formData, {
                    headers: {
                        Authorization: `Bearer ${access}`
                    }
                }).then((res) => {
                    console.log('success update');
                    console.log(res);
                    toast.success('کتاب شما بعد از تایید ادمین افزوده خواهد شد!', {
                        duration: 5000,
                        style: {
                            fontSize: '12px'
                        }
                    })
                }).catch((error) => {
                    console.log(error);

                    if (error.status === 403) {
                        toast.error(error.response.data.detail)
                        router.push('/')
                    }

                    const axiosError = error as AxiosError<Record<string, string[]>>
                    const errors_value = axiosError.response?.data

                    const allErrors: string[] = []

                    if (errors_value) {
                        for (const key in errors_value) {
                            if (Object.prototype.hasOwnProperty.call(errors_value, key)) {
                                allErrors.push(...errors_value[key])
                            }
                        }
                    }
                    setError(allErrors)
                }).finally(() => {
                    setLoading(false)
                    router.push('/')
                })
            }
            post()
        }
  })

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerContent className="max-h-[90vh]">
        <div className="mx-auto w-full max-w-2xl overflow-y-auto">
          <DrawerHeader>
            <DrawerTitle>بروزرسانی کتاب</DrawerTitle>
            <DrawerDescription>اطلاعات کتاب خود را وارد کنید</DrawerDescription>
          </DrawerHeader>

          <button onClick={()=>{console.log(data)}}>click me</button>
          
          <motion.form
            onSubmit={formik.handleSubmit}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className='p-6'
          >
            {/* TEXT INPUTS */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-6'>
              {[
                { id: 'title', placeholder: 'عنوان کتاب', type: 'text' },
                { id: 'author', placeholder: 'نویسنده', type: 'text' },
                {
                  id: 'sale_price',
                  placeholder: 'قیمت پیشنهادی (تومان)',
                  type: 'number'
                }
              ].map(({ id, placeholder, type }) => (
                <div key={id} className='space-y-1'>
                  <input
                    type={type}
                    placeholder={placeholder}
                    id={id}
                    {...formik.getFieldProps(id)}
                    className='w-full outline-none px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#00A693] focus:border-transparent transition-all duration-200 placeholder-gray-400 dark:placeholder-gray-500 text-gray-800 dark:text-white'
                  />
                  {formik.touched[id as keyof TbookPost] &&
                    formik.errors[id as keyof TbookPost] && (
                      <p className='text-red-500 text-xs mt-1 text-right'>
                        {formik.errors[id as keyof TbookPost]}
                      </p>
                    )}
                </div>
              ))}
            </div>

            {/* SELECTS */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-6'>
              {[
                { id: 'province', data: province },
                { id: 'category', data: category }
              ].map(({ id, data }) => (
                <div key={id} className='space-y-1'>
                  <select
                    id={id}
                    {...formik.getFieldProps(id)}
                    className='w-full px-4 py-3 outline-none bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#00A693] focus:border-transparent text-gray-800 dark:text-white appearance-none'
                  >
                    {data.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.display_name}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>

            <div className='flex w-full justify-around mb-3'>
              <ImageCropper imgURL={data.front_image_details.image} formik={formik} tag={'روی کتاب'} formikValue={'front_image_asset'} />
              <ImageCropper imgURL={data.back_image_details.image} formik={formik} tag={'پشت کتاب'} formikValue={'back_image_asset'} />
            </div>

            {formik.errors.front_image_asset && formik.touched.front_image_asset && (
              <p className='text-red-500 text-xs mt-1 text-right'>
                {formik.errors.front_image_asset}
              </p>
            )}

            {formik.errors.back_image_asset && formik.touched.back_image_asset && (
              <p className='text-red-500 text-xs mt-1 text-right mb-2'>
                {formik.errors.back_image_asset}
              </p>
            )}

            {/* OPTIONAL FIELDS */}
            <div className='mb-6'>
              <button
                type='button'
                onClick={() => setTradition(!tradition)}
                className='w-full flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200'
              >
                <span className='font-medium text-gray-800 dark:text-gray-200'>
                  موارد اختیاری
                </span>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  className={`h-5 w-5 text-gray-500 dark:text-gray-400 transition-transform duration-200 ${tradition ? 'rotate-180' : ''
                    }`}
                  viewBox='0 0 20 20'
                  fill='currentColor'
                >
                  <path
                    fillRule='evenodd'
                    d='M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z'
                    clipRule='evenodd'
                  />
                </svg>
              </button>

              {tradition && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  transition={{ duration: 0.3 }}
                  className='mt-4 space-y-4 overflow-hidden'
                >
                  <div className='grid grid-cols-1 m-1 md:grid-cols-2 gap-4'>
                    {[
                      { id: 'publisher', placeholder: 'ناشر', type: 'text' },
                      {
                        id: 'publish_year',
                        placeholder: 'سال انتشار',
                        type: 'number'
                      },
                      {
                        id: 'real_price',
                        placeholder: 'قیمت واقعی (تومان)',
                        type: 'number'
                      },
                      { id: 'translator', placeholder: 'مترجم', type: 'text' },
                      {
                        id: 'page_number',
                        placeholder: 'تعداد صفحات',
                        type: 'number'
                      }
                    ].map(({ id, placeholder, type }) => (
                      <div key={id}>
                        <input
                          type={type}
                          placeholder={placeholder}
                          id={id}
                          {...formik.getFieldProps(id)}
                          className='w-full px-4 outline-none py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#00A693] focus:border-transparent transition-all duration-200 placeholder-gray-400 dark:placeholder-gray-500 text-gray-800 dark:text-white'
                        />
                      </div>
                    ))}

                    <select
                      id={'condition'}
                      {...formik.getFieldProps('condition')}
                      className='w-full px-4 py-3 outline-none bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#00A693] focus:border-transparent text-gray-800 dark:text-white appearance-none'
                    >
                      {condition.map(
                        (item: { value: string; display_name: string }) => (
                          <option key={item.value} value={item.value}>
                            {item.display_name}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  <div className='m-1'>
                    <label
                      htmlFor='description'
                      className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'
                    >
                      توضیحات اضافی
                    </label>
                    <textarea
                      id='description'
                      placeholder='توضیحات درباره کتاب...'
                      {...formik.getFieldProps('description')}
                      rows={4}
                      className='w-full px-4 py-3 outline-none bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#00A693] focus:border-transparent transition-all duration-200 placeholder-gray-400 dark:placeholder-gray-500 text-gray-800 dark:text-white'
                    />
                    {formik.errors.description && (
                      <p className='text-red-500 text-xs mt-1 text-right'>
                        {formik.errors.description}
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </div>

            {/* ERRORS */}
            {error_ && error_.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className='mt-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg'
              >
                <h3 className='text-sm font-medium text-red-800 dark:text-red-200 mb-2'>
                  خطاهای موجود:
                </h3>
                <ul className='space-y-1'>
                  {error_.map((error, index) => (
                    <li
                      key={index}
                      className='text-sm text-red-700 dark:text-red-300'
                    >
                      {error}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}

            <DrawerFooter>
              <motion.button
                type='submit'
                whileTap={{ scale: 0.98 }}
                disabled={loading}
                className={`w-full py-3 px-6 rounded-lg font-medium text-white transition-colors duration-200 ${loading
                  ? 'bg-green-500 cursor-not-allowed opacity-80'
                  : 'bg-green-600 hover:bg-green-700 shadow-md'
                  }`}
              >
                {loading ? (
                  <div className='flex items-center justify-center space-x-2'>
                    <Image
                      src={loadingSvg}
                      alt='در حال ارسال'
                      width={24}
                      height={24}
                      className='animate-spin'
                    />
                    <span>در حال ارسال...</span>
                  </div>
                ) : (
                  'بروزرسانی'
                )}
              </motion.button>
              <DrawerClose asChild>
                <Button variant="outline">انصراف</Button>
              </DrawerClose>
            </DrawerFooter>
          </motion.form>
        </div>
      </DrawerContent>
    </Drawer>
  )
}

export default Update