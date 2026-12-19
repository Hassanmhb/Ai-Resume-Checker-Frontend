
import { useContext } from 'react'
import { providerContext } from './context/UserContext';
import { Navigate } from 'react-router-dom'

export function ProtectedRoute({children}) {
const values=useContext(providerContext)
  const {loading,user}=values

  if (loading) {
   return <h1>LOADING ....</h1>
  }
    if (!user) {
        return (<Navigate to={"/login"}/>)
    }
  return children
}

