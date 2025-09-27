export type invoices = invoice[]

export interface invoice {
    id: number
    status_display: string
    total_price: number
    cart: Cart
    buyer: Buyer
    seller: Seller
    address_line: string
    postal_code: string
    tag: string
    shipping_cost: number
    status: number
    created_at: string
    updated_at: string
    seller_share: string
    history: {
        from_status: string;
        to_status: string;
        changed_at: string;
    }[]
}

export interface Cart {
    id: number
    buyer: number
    seller: Seller
    created_at: string
    total_price: number
    items: Item[]
    is_invoiced: boolean
}

export interface Item {
    id: number
    book: Book
}

export interface Book {
    id: number
    created_by: CreatedBy
    title: string
    author: string
    sale_price: number
    province: string
    description: string
    created_at: string
    updated_at: string
    publisher: string
    publish_year: number
    real_price: number
    condition: string
    translator?: string
    page_number: number
    status: number
    category: number
    front_image_asset: number
    back_image_asset: number
}

export interface CreatedBy {
    id: number
    first_name: string
    last_name: string
    phone_number: string
}

export interface Buyer {
    id: number
    first_name: string
    last_name: string
    phone_number: string
    profile: string
}

export interface Seller {
    id: number
    first_name: string
    last_name: string
    phone_number: string
    profile: string
}

export interface Address {
    id: number
    address_line: string
    postal_code: string
}
