import { useState } from 'react'
import './index.css'
import { Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import {ProtectedRoute} from './ProtectedRoute'
import Home from './pages/Home'
import InterviewReport from './pages/InterviewReport'

function App() {

  return (
    <>
    <Routes>
    <Route path="/register" element={<Register/>} />
    <Route path="/login" element={<Login/>} />
   <Route path="/" element={<ProtectedRoute><Home/></ProtectedRoute>}/>
   <Route path="/report/:id" element={<InterviewReport/>} />

    </Routes>
    </>
  )
}

export default App
