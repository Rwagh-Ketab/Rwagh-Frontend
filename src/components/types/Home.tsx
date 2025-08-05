import { Tbook } from "./Book"

export type HomeT = {
  newest_books: Tbook[]
  highlighted_categories: HighlightedCategory[]
  rwagh_books: Tbook[]
}

export interface HighlightedCategory {
  id:number
  title: string
  books: Tbook[]
}

