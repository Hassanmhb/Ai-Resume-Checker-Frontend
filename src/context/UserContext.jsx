import { createContext ,useState,useEffect} from 'react'
import { getMeController } from '../services/auth/authApi'

 export const providerContext=createContext()


export const ProvideContext=({children}) =>{
    const [user, setUser]= useState(null)
    const [loading, setLoading] = useState(true)

useEffect(() => {
    const getAndSetUser = async () => {
      try {
        const data = await getMeController();
        setUser(data.user);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false); // Chahe user mile ya error aaye, loading lazmi false hogi
      }
    };
    getAndSetUser();
  }, []);

    
  return (
    <providerContext.Provider value={{user,setUser,loading,setLoading}}>
        {children}
    </providerContext.Provider>
  )
}
