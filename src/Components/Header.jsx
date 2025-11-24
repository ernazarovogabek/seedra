import React, { useState } from 'react'
import Logo from '../assets/img/Logo.png'
import { NavLink } from 'react-router-dom'
import { HiMenu, HiX } from 'react-icons/hi'

const Header = () => {
const [open, setOpen] = useState(false)

return ( <header className="bg-white shadow-md"> <div className="max-w-[1300px] mx-auto flex justify-between items-center p-4">
<div className="flex items-center gap-4"> <img src={Logo} alt="Logo" className="h-10 w-auto" /> </div>


    
    <nav className="hidden md:flex gap-10 items-center">
      <NavLink className={({ isActive }) => isActive ? "text-red-500" : ""} to="/allproducts">ALLPRODUCTS</NavLink>
      <NavLink className={({ isActive }) => isActive ? "text-red-500" : ""} to="/aboutseerda">ABOUTSEERDA</NavLink>
      <NavLink className={({ isActive }) => isActive ? "text-red-500" : ""} to="/ourblog">OURBLOG</NavLink>
      <NavLink className={({ isActive }) => isActive ? "text-red-500" : ""} to="/contact">CONTACT</NavLink>

      
      <div className="relative">
        <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-gray-600"></i>
        <input
          type="text"
          placeholder="Search"
          className="border rounded px-3 py-2 pl-10 outline-none"
        />
      </div>
    </nav>

   
    <div className="hidden md:flex items-center gap-4">
      <i className="fa-regular fa-heart text-xl cursor-pointer text-green-300"></i>
      <i className="fas fa-shopping-cart text-xl cursor-pointer text-green-300"></i>
    </div>

    
    <div className="md:hidden flex items-center gap-2">
      <i className="fa-regular fa-heart text-xl cursor-pointer text-green-400"></i>
      <i className="fas fa-shopping-cart text-xl cursor-pointer text-green-400"></i>
      <button onClick={() => setOpen(!open)}>
        {open ? <HiX size={28} /> : <HiMenu size={28} />}
      </button>
    </div>
  </div>

  
  {open && (
    <nav className="md:hidden flex flex-col gap-4 px-4 text-center pb-4">
      <NavLink className={({ isActive }) => isActive ? "text-red-500" : ""} to="/allproducts">ALLPRODUCTS</NavLink>
      <NavLink className={({ isActive }) => isActive ? "text-red-500" : ""} to="/aboutseerda">ABOUTSEERDA</NavLink>
      <NavLink className={({ isActive }) => isActive ? "text-red-500" : ""} to="/ourblog">OURBLOG</NavLink>
      <NavLink className={({ isActive }) => isActive ? "text-red-500" : ""} to="/contact">CONTACT</NavLink>

     
      <div className="relative mt-2">
        <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-gray-600"></i>
        <input
          type="text"
          placeholder="Search"
          className="w-full border rounded px-3 py-2 pl-10 outline-none"
        />
      </div>
    </nav>
  )}
</header>


)
}

export default Header
