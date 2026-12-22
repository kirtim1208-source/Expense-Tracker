
import React from 'react'
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react'

const Summary = () => {
  return (
    <div className='grid grid-cols-4 gap-5'>

      /* Total Balance */
      <div className='bg-white p-5 rounded-xl shadow-sm'>
        <div className='flex items-center justify-between'>
          <p className='text-gray-500'>Total Balance</p>
          <Wallet className='text-purple-600' size={24} />
        </div>

        <h2 className='text-2xl font-bold text-[#172033] mt-3'>
          ₹13,500
        </h2>

        <p className='text-sm text-green-500 mt-2'>
          Your Available Balance
        </p>
      </div>

      /* Total Income */
      <div className='bg-white p-5 rounded-xl shadow-sm'>
        <div className='flex items-center justify-between'>
          <p className='text-gray-500'>Total Income</p>
          <TrendingUp className='text-green-500' size={24} />
        </div>

        <h2 className='text-2xl font-bold text-[#172033] mt-3'>
          ₹20,000
        </h2>

        <p className='text-sm text-green-500 mt-2'>
          Money Received
        </p>
      </div>

      /* Total Expenses */
      <div className='bg-white p-5 rounded-xl shadow-sm'>
        <div className='flex items-center justify-between'>
          <p className='text-gray-500'>Total Expenses</p>
          <TrendingDown className='text-red-500' size={24} />
        </div>

        <h2 className='text-2xl font-bold text-[#172033] mt-3'>
          ₹6,500
        </h2>

        <p className='text-sm text-red-500 mt-2'>
          Money Spent
        </p>
      </div>

      /* Monthly Savings */
      <div className='bg-white p-5 rounded-xl shadow-sm'>
        <div className='flex items-center justify-between'>
          <p className='text-gray-500'>Monthly Savings</p>
          <PiggyBank className='text-purple-600' size={24} />
        </div>

        <h2 className='text-2xl font-bold text-[#172033] mt-3'>
          ₹13,500
        </h2>

        <p className='text-sm text-green-500 mt-2'>
          This month's savings
        </p>
      </div>

    </div>
  )
}

export default Summary
