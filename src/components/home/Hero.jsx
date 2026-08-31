import React from 'react'
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const Hero = () => {
    
    const {user} = useSelector(state => state.auth)
    
    const[mobileOpen, setMobileOpen] = React.useState(false); 

  return (
    <>
            <style>
                {`
                    @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap');
                    *{font-family: "Geist", sans-serif; }
                `}
            </style>

            <div className='flex flex-col items-center bg-linear-to-b from-[#2F8CFF] to-white px-4 pt-6'>
                <nav className="flex items-center justify-between bg-[#4E9EFF] border border-white/40 rounded-full pl-4 md:pl-6 pr-3 md:pr-2 py-1.5 w-full max-w-3xl" >
                    <a href="https://prebuiltui.com">
                       <img src="/logo.svg" alt="logo" className='h-11 w-auto' />
                    </a>
                    <div className={`max-md:absolute max-md:bg-black/50 max-md:h-[785px] max-md:overflow-hidden max-md:transition-[width] max-md:duration-300 max-md:top-0 max-md:left-0 max-md:flex-col max-md:justify-center max-md:backdrop-blur flex items-center gap-8 z-50 md:gap-6 md:absolute md:left-1/2 md:-translate-x-1/2 ${mobileOpen ? 'max-md:w-full' : 'max-md:w-0'}`}>
                        <a href="#" onClick={() => setMobileOpen(false)} className="text-slate-950 hover:text-sky-100 transition-colors text-sm">Home</a>
                        <a href="#" onClick={() => setMobileOpen(false)} className="text-slate-950 hover:text-sky-100 transition-colors text-sm">Features</a>
                        <a href="#" onClick={() => setMobileOpen(false)} className="text-slate-950 hover:text-sky-100 transition-colors text-sm">Testimonials</a>
                        <a href="#" onClick={() => setMobileOpen(false)} className="text-slate-950 hover:text-sky-100 transition-colors text-sm">Contact</a>

                        <button onClick={() => setMobileOpen(false)} className="md:hidden bg-slate-950 text-white p-2 rounded-md aspect-square font-medium transition hover:bg-slate-900">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M18 6 6 18" /><path d="m6 6 12 12" />
                            </svg>
                        </button>
                    </div>

                    <div className="flex items-center gap-2">
                        <Link to="/login?state=login" hidden={user}>
                            <button className="hidden md:inline-block bg-white hover:bg-slate-950/95 hover:text-sky-100 text-zinc-600 px-6 py-3 rounded-full text-sm transition cursor-pointer">
                                Login / Sign up
                            </button>
                        </Link>
                        <Link to='/app' className='hidden md:inline-block bg-white hover:bg-slate-950/95 hover:text-sky-100 text-zinc-600 px-6 py-3 rounded-full text-sm transition cursor-pointer' hidden={!user}> 
                            DashBoard
                        </Link>
                        <button onClick={() => setMobileOpen(true)} className="md:hidden bg-white text-zinc-800 p-1.5 rounded-md aspect-square font-medium transition hover:bg-slate-950/95 hover:text-sky-100">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M4 12h16" /><path d="M4 18h16" /><path d="M4 6h16" />
                            </svg>
                        </button>
                    </div>
                </nav>

                <h1 className='text-5xl md:text-[60px]/18 text-white text-center max-w-[700px] mt-24 md:mt-30 bg-clip-text leading-tight font-medium tracking-tighter'>Land Your Dream Job With Our <span className='inline-flex items-center px-4 py-2 rounded-sm bg-slate-950/95 text-sky-100 backdrop-blur-sm border border-sky-500/20'>AI-Powered</span> Platform</h1>
                <p className="text-sm md:text-base/6.5 text-white text-center max-w-[480px] mt-2">
                    Create stunning, ATS-optimized resumes in minutes using AI-powered writing, editing, and smart templates.
                </p>

                <div className='flex gap-4 mt-8'>
                <Link to="/login?state=register">
                    <button className="bg-slate-950 border border-slate-950 hover:bg-white hover:text-slate-950 text-white text-xm px-6 py-3 rounded-full tracking-tight transition cursor-pointer">
                        Get started for free
                    </button>
                </Link>
                <Link to="/login?state=login">
                    <button className="bg-white hover:bg-slate-950 hover:text-white text-xm text-slate-950 px-6 py-3 rounded-full tracking-tight transition cursor-pointer border border-white">
                        Login
                    </button>
                </Link>
                </div>

                
            </div>
    </>
  )
}

export default Hero