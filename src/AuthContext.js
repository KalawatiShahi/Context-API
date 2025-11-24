import React,{createContext,useState} from "react";

export const AuthContext = createContext();

export function AuthProvider({children}){
    const [user, setUser] = useState(null);

const  login = (name,email)=>{
    setUser({name,email});

    }
    const logout = ()=>{
    setUser(null);
    }
    return(
        <AuthProvider.Provider value = {{user,login,logout}}>
            {children}
        </AuthProvider.Provider>
    )
}

export default AuthContext
