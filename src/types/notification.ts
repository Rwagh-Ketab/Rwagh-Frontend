export type notifications = notification[]

export interface notification {
  id: number
  message: string
  is_read: boolean
  created_at: string
  type: string
  link: string
}


