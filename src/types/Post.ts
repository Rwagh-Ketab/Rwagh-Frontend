export type TbookPost = {
  title: string
  author: string
  category: string
  sale_price: string
  province: string
  description: string
  publisher: string
  publish_year: string
  real_price: string
  translator: string
  page_number: string
  front_image_asset: number
  back_image_asset: number
  condition: 'new' | 'like_new' | 'good' | 'acceptable' | 'damaged' | ''
}


