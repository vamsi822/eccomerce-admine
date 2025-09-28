import React from 'react'
import { NavLink } from 'react-router-dom'
import { images } from '../assets/assets'

const SideBar = () => {
  return (
    <div className='w-[18%] min-h-screen border-r-2 border-gray-300 fixed'>
      <div className='flex flex-col gap-4 pt-6 pl-[20%] text-[15px]'>
        <NavLink to={'/add'} className='flex items-center border-gray-300 gap-3 border border-r-0 px-3 py-2 rounded-l'>
          <img src={images.add} alt="Add Icon" className='w-5 h-5' />
          <p className='hidden md:block'>Add Items</p>
        </NavLink>
        <NavLink to={'/list'} className='flex items-center border-gray-300 gap-3 border border-r-0 px-3 py-2 rounded-l'>
          <img src={images.list} alt="List Icon" className='w-5 h-5' />
          <p className='hidden md:block'>View Items</p>
        </NavLink>
        <NavLink to={'/orders'} className='flex items-center border-gray-300 gap-3 border border-r-0 px-3 py-2 rounded-l'>
          <img src={images.orders} alt="Orders Icon" className='w-5 h-5' />
          <p className='hidden md:block'>View Orders</p>
        </NavLink>
      </div>
    </div>
  )
}

export default SideBar