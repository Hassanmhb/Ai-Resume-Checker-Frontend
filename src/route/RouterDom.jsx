
import React from 'react'
import { createContext } from 'react'

 const providerContext=createContext({children})


function RouterDom() {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(false)

  return (
    <providerContext.Provider value={{user,setUser,loading,setLoading}}>
        {children}
    </providerContext.Provider>
  )
}

export default RouterDom