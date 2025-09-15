import { Author } from "./Home"

export interface Article {
    id: number
    author: Author
    title: string
    cover: string
    created_at: string
    content:string
}


