import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = ({setToken}) => {
  return (
    <div className='flex items-center py-2 px-[4%] justify-between  w-full bg-[#f2f2f2]'>
      <Link to={'/add'}  className='text-3xl flex items-center justify-center gap-2'>Shopify Admin<span className='text-6xl mb-6 text-[#f28d23] leading-6'>.</span></Link>
      <button onClick={()=>setToken('')} className='cursor-pointer bg-gray-600 text-white px-5 py-2 sm:px-7 rounded-full text-xs sm:text-sm'>Logout</button>
    </div>
  )
}

export default Navbar