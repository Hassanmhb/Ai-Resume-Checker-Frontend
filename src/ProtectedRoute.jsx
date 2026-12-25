
import { useContext } from 'react'
import { providerContext } from './context/UserContext';
import { Navigate } from 'react-router-dom'
import LoadingScreen from './components/LoadingScreen';

export function ProtectedRoute({children}) {
const values=useContext(providerContext)
  const {loading,user}=values

  if (loading) {
   return <LoadingScreen message="Checking your session..."/>
  }
    if (!user) {
        return (<Navigate to={"/login"}/>)
    }
  return children
}

