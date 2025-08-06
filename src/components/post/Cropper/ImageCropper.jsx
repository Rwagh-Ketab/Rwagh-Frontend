'use client'

import React, { useState, useCallback, useContext } from 'react'
import Cropper from 'react-easy-crop'
import Slider from '@mui/material/Slider'
import getCroppedImg from './cropImage'
import axios from 'axios'
import BASE_URL from '@/const/config'
import { AppContext } from '@/context/AppContext'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import Image from 'next/image'

const ImageCropper = ({ formik, tag, formikValue , imgURL }) => {
  const [imageSrc, setImageSrc] = useState(null)
  const [crop, setCrop] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null)
  const [croppedImage, setCroppedImage] = useState(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const { access } = useContext(AppContext)

  function base64ToFile (base64, filename) {
    const arr = base64.split(',')
    const mime = arr[0].match(/:(.*?);/)?.[1] || ''
    const bstr = atob(arr[1])
    let n = bstr.length
    const u8arr = new Uint8Array(n)

    while (n--) {
      u8arr[n] = bstr.charCodeAt(n)
    }

    return new File([u8arr], filename, { type: mime })
  }

  const onCropComplete = useCallback((_, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels)
  }, [])

  const showCroppedImage = useCallback(async () => {
    try {
      setLoading(true) // لودینگ شروع
      const cropped = await getCroppedImg(imageSrc, croppedAreaPixels)
      const file = base64ToFile(cropped, 'cropped-image.jpg')
      setCroppedImage(cropped)
      setDrawerOpen(false)

      const formData = new FormData()
      formData.append('image', file)

      await axios
        .post(`${BASE_URL}/bookcase/images/`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${access}`
          }
        })
        .then(res => {
          console.log(res)
          formik.setFieldValue(formikValue, res.data.id)
        })
    } catch (e) {
      console.error('Upload Error:', e)
      alert(
        'آپلود با مشکل مواجه شد. لطفاً عکس را دوباره انتخاب کنید یا فرمت آن را بررسی کنید.'
      )
    } finally {
      setLoading(false)
    }
  }, [imageSrc, croppedAreaPixels, formik, formikValue])

  const onFileChange = async e => {
    const file = e.target.files[0]
    if (file) {
      const validTypes = ['image/jpeg', 'image/png']
      if (!validTypes.includes(file.type)) {
        alert('فقط عکس‌های JPG یا PNG پشتیبانی می‌شوند.')
        return
      }

      const imageDataUrl = await readFile(file)
      setImageSrc(imageDataUrl)
      setDrawerOpen(true)
    }
  }

  return (
    <div className='space-y-2 flex flex-col items-center'>
      <label
        htmlFor={`upload-image-${tag}`}
        className='w-40 h-60 bg-gray-50 dark:bg-gray-700 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded overflow-hidden relative cursor-pointer hover:border-green-400 transition-colors duration-200 flex items-center justify-center'
      >
        {croppedImage || imgURL ? (
          <div className={`relative`}>
            <Image
            width={1000}
            height={1000}
              src={imgURL ? imgURL : cropper}
              alt='تصویر برش‌خورده'
              className={`${
                loading ? 'opacity-40' : ''
              } w-full h-full object-contain`}
            />
            {loading && (
              <svg
                className='absolute top-24 right-16 z-70 animate-spin h-8 w-8 text-blue-500'
                viewBox='0 0 24 24'
              >
                <circle
                  className='opacity-25'
                  cx='12'
                  cy='12'
                  r='10'
                  stroke='currentColor'
                  strokeWidth='4'
                ></circle>
                <path
                  className='opacity-75'
                  fill='currentColor'
                  d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                ></path>
              </svg>
            )}
          </div>
        ) : (
          <div className='text-center p-4'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='h-10 w-10 mx-auto text-gray-400'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={1.5}
                d='M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z'
              />
            </svg>
            <span className='text-sm text-gray-500 dark:text-gray-400 mt-2 block'>
              آپلود تصویر {tag}
            </span>
          </div>
        )}
      </label>
      <input
        type='file'
        accept='image/*'
        id={`upload-image-${tag}`}
        onChange={onFileChange}
        className='hidden'
      />

      <Dialog open={drawerOpen} onOpenChange={setDrawerOpen}>
        <DialogContent className='p-4 space-y-4'>
          {imageSrc && (
            <div style={{ position: 'relative', width: '100%', height: 400 }}>
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                aspect={2 / 3}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={onCropComplete}
              />
            </div>
          )}
          <Slider
            value={zoom}
            min={1}
            max={3}
            step={0.1}
            onChange={(e, value) => setZoom(value)}
          />

          <Button
            variant='default'
            className='bg-blue-700 text-white'
            onClick={showCroppedImage}
          >
            کراپ کن
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default ImageCropper

function readFile (file) {
  return new Promise(resolve => {
    const reader = new FileReader()
    reader.addEventListener('load', () => resolve(reader.result))
    reader.readAsDataURL(file)
  })
}
