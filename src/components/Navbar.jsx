import React from 'react'
import {Search,Bell,User} from 'lucide-react'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between bg-white px-8 py-5 shadow-sm'>
      
      <div>
        <h1 className='text-2xl font-bold -[#172033]'>Dashboard </h1>

        <p>Welcome back! Here's your financial overview</p>
      </div>

      <div className='flex items-center gap-5'>
        <div className='flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg'>
          <Search size={18} className='text-gray500' />
          <input type='text' placeholder='Search' className='bg-transparent ouline-now w-32'/>
        </div>
        <Bell size={22} className='text-gray-600'/>
        <div className='flex items-center gap-2'>
          <div className='bg-[#6D3BEE] text-white p-2 rounded-full'>
            <User size={20}/></div>
          <span className='font-medium text-[#172033]'>User</span>
        </div>
        
      </div>
      
    </div>
  )
}

export default Navbar
