import React, { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Layout from './pages/Layout.jsx'
import ResumeBuilder from './pages/ResumeBuilder.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Preview from './pages/Preview.jsx'
import { useDispatch } from 'react-redux'
import api from './configs/api.js'
import { setLoading, login, logout } from './app/features/authSlice.js'
import {Toaster} from 'react-hot-toast'

const App = () => {

  const dispatch = useDispatch()

  const getUserData = async () => {
    const token = localStorage.getItem('token')
    try {
      if (token) {
        const { data } = await api.get('/api/users/data', { headers: { Authorization: token } })
        if (data.user) {
          dispatch(login({ token, user: data.user }))
        } else {
          localStorage.removeItem('token')
          dispatch(logout())
        }
      }
    } catch (error) {
      localStorage.removeItem('token')
      dispatch(logout())
      console.log(error.message)
    } finally {
      dispatch(setLoading(false))
    }
  }

  useEffect(()=>{
    getUserData()
  },[])

  return (
    <> 
    <Toaster/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="login" element={<Login />} />

        <Route path="app" element={<Layout />} >
           <Route index element={<Dashboard />} />
           <Route path='builder/:resumeId' element={<ResumeBuilder />} />
        </Route>

        <Route path="view/:resumeId" element={<Preview />} />

      </Routes>
    </>
  )
}

export default App