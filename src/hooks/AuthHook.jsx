import { useContext } from "react"
import {registerController,loginController,logoutController} from "../services/auth/authApi"
import {providerContext} from "../context/UserContext"

export const useAuth=()=>{
const context =useContext(providerContext)
const {setUser,setLoading}=context

    const handlerRegister=async({username,email,password})=>{
        setLoading(true)
      const data= await registerController({username,email,password})
      setUser(data.user)
      setLoading(false)
    }

      const handlerLogin=async({email,password})=>{
        setLoading(true)
      const data= await loginController({email,password})
      setUser(data.user)
      setLoading(false)
    }

      const handlerLogout=async()=>{
        setLoading(true)
      const data= await logoutController()
      setUser(null)
      setLoading(false)
    }
    return {handlerRegister,handlerLogin,handlerLogout}
}

