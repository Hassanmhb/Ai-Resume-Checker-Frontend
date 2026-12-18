import { createContext ,useState} from 'react'

 export const providerContext=createContext()


export const ProvideContext=({children}) =>{
    const [user, setUser]= useState(null)
    const [loading, setLoading] = useState(false)

  return (
    <providerContext.Provider value={{user,setUser,loading,setLoading}}>
        {children}
    </providerContext.Provider>
  )
}
