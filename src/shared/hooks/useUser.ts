import { createContext, useContext, type Dispatch } from 'react'
import type { AppUser } from '../../modules/user'

export const UserContext = createContext<UserContextType | null>(null)

interface UserContextType {
    names: Array<string>
    age: number
    user: AppUser | null
    setNames: Dispatch<React.SetStateAction<string[]>>
    setAge: Dispatch<React.SetStateAction<number>>
    setUser: Dispatch<React.SetStateAction<AppUser | null>>
    logout: () => void
}

export const useUser = () => {
    const context = useContext(UserContext)

    if (context == null) {
        throw new Error("useUser debe usarse dentro del provedor")
    }

    return context
}