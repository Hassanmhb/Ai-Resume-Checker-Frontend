import { useState } from 'react'
import './index.css'
import { Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import {ProtectedRoute} from './ProtectedRoute'
import Home from './pages/Home'
import InterviewReport from './pages/InterviewReport'
import MyReports from './pages/MyReports'

function App() {

  return (
    <>
    <Routes>
    <Route path="/register" element={<Register/>} />
    <Route path="/login" element={<Login/>} />
   <Route path="/" element={<ProtectedRoute><Home/></ProtectedRoute>}/>
   {/* <Route path="/report/:id" element={<InterviewReport/>} /> */}
   <Route path="/my-reports" element={<MyReports/>} />
<Route path="/report/:interviewId" element={<InterviewReport />} />
    </Routes>
    </>
  )
}

export default App
