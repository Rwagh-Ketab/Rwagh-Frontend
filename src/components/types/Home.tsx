import { Tbook } from "./Book"

export type HomeT = {
  boost_books: Tbook[]
  newest_books: Tbook[]
  highlighted_categories: HighlightedCategory[]
  rwagh_books: Tbook[]
  reviews: []
}

export interface HighlightedCategory {
  id: number
  title: string
  books: Tbook[]
}

export type reviewer = {
  id: number,
  reviewer: {
    id: number,
    first_name: string,
    last_name: string,
    phone_number: string,
    profile: string
  },
  review: string,
  created_at: string
}