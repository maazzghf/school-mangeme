import React from 'react'
import { Button } from './ui/button'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="w-full border-b bg-white shadow-lg">
  <div className="max-w-6xl mx-auto flex items-center justify-between gap-6 py-4 px-4">
  
    <Link to="/" className="flex items-center gap-2">
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black text-white font-semibold">
        T
      </span>
      <span className="text-xl font-semibold tracking-tight">School TRD</span>
    </Link>

   
    <ul className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
      <li><Link to="/" className="hover:text-black">Home</Link></li>
      <li><a href="#" className="hover:text-black">About</a></li>
      <li><a href="#" className="hover:text-black">Contact</a></li>
    </ul>

    
    <div className="flex items-center gap-4">
      <Link to='/login'>
        <Button size='sm'>Login</Button>
      </Link>
      <Link to='/register'>
        <Button size='sm'>Register</Button>
      </Link>
      <button className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border text-gray-700 hover:border-gray-900">
        <span className="i-lucide-menu h-5 w-5"></span>
      </button>
    </div>
  </div>
</nav>

  )
}

export default Navbar
