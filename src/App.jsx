import React, { useEffect, useState } from 'react'
import Login from './components/Login'
import { ToastContainer } from 'react-toastify';
import Navbar from './components/Navbar';
import { Route, Routes } from 'react-router-dom';
import Add from './pages/Add';
import List from './pages/List';
import Orders from './pages/Orders';
import SideBar from './components/SideBar';


export const backendURL = import.meta.env.VITE_BACKEND_URL;
export const currency = "$";

const App = () => {

  const [token, setToken] = useState(localStorage.getItem('token') ? localStorage.getItem('token') : '');

  useEffect(() => {
    localStorage.setItem('token', token)
  }, [token])

  return (
    <div>
      <ToastContainer />

      {
        token === "" ?
          <Login setToken={setToken} />
          :
          <>
          <div className='fixed w-full '>

            <Navbar setToken={setToken} />
            <hr className='border-gray-300 pb-[60px]' />
          </div>
            <div className='flex w-full pt-[65px]'> 

              <SideBar />
              <div className='w-[70%] flex ml-[18%] justify-center my-8 text-gray-500 text-base'>
                <Routes>
                  <Route path='/add' element={<Add token={token} />} />
                  <Route path='/list' element={<List token={token} />} />
                  <Route path='/orders' element={<Orders />} />
                </Routes>

              </div>
            </div>
          </>
      }
    </div>
  )
}

export default App