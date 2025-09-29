export type Tbook = {
    status: number
    id: number
    title: string
    author: string
    sale_price: number
    category: number
    category_title: string
    description: string
    province: string
    rwagh_booth: boolean
    front_image_details: {
        id: number,
        image: string
    }
    back_image_details: {
        id: number,
        image: string
    }
    condition: string
    page_number: string
    publish_year: string
    publisher: string
    real_price: number
    translator: string
    is_mine: boolean
    in_cart: boolean
    in_invoice: boolean
    dominant_color: string
    complementary_color: string
    created_by: {
        last_name: string
        first_name: string
        phone_number: string
        id: number
        eitaa_id:string
        telegram_id:string
    }
}


