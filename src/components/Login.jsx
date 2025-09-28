import axios from 'axios';
import React, { useState } from 'react'
import { toast } from 'react-toastify';
import { backendURL } from '../App';

const Login = ({setToken}) => {
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');

    const onSubmitHandler = async(e) =>{
        e.preventDefault();
        try{
            const response = await axios.post(backendURL+'/api/user/admin',{email,password});
            if(response.data.success){
                setToken(response.data.token)
            }
            else{
                toast.error(response.data.message)
            }
        }
        catch(error){
            console.log(error);
            toast.error(error.message);
        }
    }

  return (
    <div className='flex items-center justify-center w-full min-h-screen'>
        <div className='bg-white shadow-md rounded-lg px-8 py-6 max-w-md'>
            <h1 className='text-2xl font-bold mb-4 text-center'>Admin Login</h1>
            <form onSubmit={(e)=>onSubmitHandler(e)}>
                <div className='mb-3 min-w-72'>
                    <p className='text-sm font-medium text-gray-700 mb-2'> Email</p>
                    <input type="email" onChange={(e)=>setEmail(e.target.value)} value={email} className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none' placeholder='your@email.com' required/>
                </div>
                <div className='mb-3 min-w-72'>
                    <p className='text-sm font-medium text-gray-700 mb-2'> Password</p>
                    <input type="password" onChange={(e)=>setPassword(e.target.value)} value={password} className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none' placeholder='Enter your Password' required/>
                </div>
                <button type="submit" className='cursor-pointer mt-2 w-full px-4 py-2 rounded-md text-white bg-black hover:bg-gray-700'>Login</button>
            </form>
        </div>
    </div>
  )
}

export default Login