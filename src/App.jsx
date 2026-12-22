import React from 'react'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import Dashboard from './components/Dashboard'

const App = () => {
  return (
    <div className='flex min-h-screen bg-[#F5F6FF]'>
      <Sidebar/>
      <div className='flex-1'>
        <Navbar/>
        <Dashboard/>
      </div>
      
    </div>

  )
}

export default App
