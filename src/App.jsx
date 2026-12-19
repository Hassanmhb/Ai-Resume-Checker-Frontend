import { useState } from 'react'
import './index.css'
import { Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import {ProtectedRoute} from './ProtectedRoute'

function App() {

  return (
    <>
    <Routes>
    <Route path="/register" element={<Register/>} />
    <Route path="/login" element={<Login/>} />
   <Route path="/" element={<ProtectedRoute><h1>welcome to the home page</h1></ProtectedRoute>}/>

    </Routes>
    </>
  )
}

export default App
