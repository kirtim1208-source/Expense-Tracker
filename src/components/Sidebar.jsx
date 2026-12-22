import React from 'react'
import {LayoutDashboard,ArrowLeftRight,Wallet,Settings} from 'lucide-react'

const Sidebar = () => {
  return (
    <div className='w-64 min-h-screen bg-[#111b3C] text-white p-6'>

         <h2 className='text-2xl font-bold mb-10'>Expense Tracker</h2>


    <div className='space-y-4'>
      <div className="flex items-center gap-3 bg-[#6D3BEE] p-3 rounded-lg">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </div>

      <div className='flex items-center gap-3 p-3'>
         <ArrowLeftRight size={20} />
        <span>Transaction</span>
      </div>

     
    <div className='flex items-center gap-3 p-3'>
     <Wallet size={22} />
     <span>My Wallet</span>
    </div>

      <div className='flex items-center gap-3 p-3'>
        <Settings size={20}/>
        <span>Settings</span>
      </div>


    </div>
      

    </div>
  )
}

export default Sidebar
