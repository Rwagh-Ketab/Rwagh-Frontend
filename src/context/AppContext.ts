import { User } from '@/types/User'
import React from 'react'

export type contextT = {
  access: string
  setAccess: React.Dispatch<React.SetStateAction<string>>
  user: User | null
  setUser: React.Dispatch<React.SetStateAction<User | null>>
}

export const AppContext = React.createContext<contextT>({
  access: '',
  setAccess: () => {},
  user: null,
  setUser: () => {}
})
