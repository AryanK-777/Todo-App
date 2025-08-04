import React from 'react'
import { SiGoogletasks } from "react-icons/si";

const Navbar = () => {
  return (
    <nav className='flex justify-around bg-blue-900 text-white py-2'>
        <div className="flex logo gap-4">
            <span className='font-bold my-1'><SiGoogletasks /></span>
            <span className='font-bold'>Todo Manager</span>
        </div>
      <ul className="flex gap-8 mx-9">
        <li className='cursor-pointer hover:font-bold transition-all'>Home</li>
        <li className='cursor-pointer hover:font-bold transition-all'>Tasks</li>
      </ul>
    </nav>
  )
}

export default Navbar
