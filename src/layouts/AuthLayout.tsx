import React from 'react'
import { Outlet } from 'react-router'

const AuthLayout = () => {
  return (
    <div className='w-full min-h-screen bg-gray-100 flex justify-center items-center p-2'>
        <Outlet />
    </div>
  )
}

export default AuthLayout;