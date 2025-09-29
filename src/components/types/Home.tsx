import { Tbook } from "@/types/Book"
import { Article } from "./article"

export type HomeT = {
  boost_books: Tbook[]
  newest_books: Tbook[]
  highlighted_categories: HighlightedCategory[]
  rwagh_books: Tbook[]
  reviews: []
  newest_articles: Article[]
}

export interface HighlightedCategory {
  id: number
  title: string
  books: Tbook[]
}

export type reviewer = {
  id: number,
  reviewer: Author,
  review: string,
  created_at: string
}

export type Author = {
  id: number,
  first_name: string,
  last_name: string,
  phone_number: string,
  profile: string,
  address_line:string,
  postal_code:string
}