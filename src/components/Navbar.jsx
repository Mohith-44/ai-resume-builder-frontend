import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logo from '../assets/logo.svg'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../app/features/authSlice'

const NavBar = () => {

    const {user} = useSelector(state => state.auth)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const logoutuser = () => {
        navigate('/')
        dispatch(logout())
    }

  return (
    <div className='shadow bg-white'> 
      <nav className='flex items-center justify-between max-w-7xl mx-auto px-4 py-3.5 text-slate-800 transition-all'> 
        <Link to='/'>
          <img src={logo} alt="Resume Builder" className='h-11 w-auto' />
        </Link>
        <div className='flex items-center gap-4 text-sm'>
            <p className='text-sm text-slate-600'>Welcome, <span className='font-medium'>{user.name}</span></p>
            <button onClick={logoutuser} className='text-sm text-slate-600 border border-slate-950 px-6 py-2 rounded-full hover:text-slate-800' >LogOut</button>  
        </div>
      </nav>
    </div>
  )
}

export default NavBar
