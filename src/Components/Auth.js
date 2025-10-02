import { Children, createContext, useContext, useState } from "react";


export const Auth = createContext(null)

export const contextProvider = ({Children}) => {
    const [user, setUser] = useState(null)
    const login = (user) => {
        setUser(user)
    }
    const logout = () => {
        setUser(null)
    }
    return <contextProvider value={{user, login, logout}}>
        {Children}
    </contextProvider>
}


export const useAuth = () => {
    return useContext(Auth)
}