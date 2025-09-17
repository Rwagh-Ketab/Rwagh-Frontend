import { User } from '@/types/User'
import React from 'react'

export type contextT = {
  access: string | undefined | null
  setAccess: React.Dispatch<React.SetStateAction<string | undefined | null>>
  user: User | null
  setUser: React.Dispatch<React.SetStateAction<User | null>>
}

export const AppContext = React.createContext<contextT>({
  access: '',
  setAccess: () => {},
  user: null,
  setUser: () => {}
})
