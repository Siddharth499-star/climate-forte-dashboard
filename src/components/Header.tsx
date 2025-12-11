
import React from 'react'
import { CloudSunRain, LogOut, UserCircle2 } from 'lucide-react';
import axios from 'axios';
import { handleError, handleSuccess } from '@/lib/notification';
import { Link } from 'react-router';

const Header = () => {
    
    const logout = async () => {
        try {
            const response = await axios.post('http://localhost:3000/v1/auth/logout');
            console.log(response.data);
            handleSuccess('Logout successful');
        } catch (error) {
            console.log(error);
            handleError('Logout failed');
        }
    }

  return (
    <section className='w-full flex justify-between py-3 px-7 border-b border-gray-400 bg-white'>
        <div className='flex items-center gap-2 text-base md:text-2xl text-gray-700 font-semibold'> 
            <CloudSunRain size={25} className='text-blue-500' />
            ClimateForte
        </div>

        <div className='flex items-center gap-4 sm:mr-3'>
            <Link to='/user/profile' className='flex items-center gap-2 bg-gray-300 p-2 rounded-full'>
                <UserCircle2 size={17} />
                <span className='hidden sm:block text-sm'>User</span>
            </Link>

            <button 
            className='bg-blue-500 text-white p-1 rounded-md'
            onClick={logout}>
                <LogOut size={17}/>
            </button>
        </div>
    </section>
  )
}

export default Header
