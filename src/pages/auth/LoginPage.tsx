import { handleError, handleSuccess } from '@/lib/notification';
import axios from 'axios';
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import React, { useState } from 'react'
import { Link } from 'react-router'

interface LoginData {
    email: string;
    password: string;
}

const LoginPage = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const [loginData, setLoginData] = useState<LoginData>({
        email: '',
        password: '',
    });

    const BASE_URL = import.meta.env.VITE_BASE_URL;

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setLoading(true);
            const response = await axios.post(`${BASE_URL}/v1/auth/login`, loginData, {
                withCredentials: true
            });
            console.log(response.data);
            const {access_token} = response.data;
            localStorage.setItem('access_token', access_token);
            handleSuccess('User logged in successfully');

        } catch (error: any) {
            if(error.response) {
                console.log('Error in login', error.response.data);
                handleError(error.response.data.message);
            }
            else {
                console.log('Something went wrong', error.message);
                handleError(error.message);
            }
        } finally{
            setLoading(false);
        }
    };

    const handleGoogleLogin = () => {
        window.location.href = `${BASE_URL}/v1/auth/google`;
    };

  return (
    <div className='max-w-md w-full rounded-xl p-5 shadow-xl bg-white text-black'>
        <div className='mb-5 flex flex-col gap-2'>
            <h1 className='text-blue-500 text-3xl font-bold text-center'> Welcome Back </h1>
            <h2 className='text-gray-500 text-center'>Login in to continue</h2>
        </div>
        
        <form onSubmit={handleLogin}>
            <label className='flex flex-col font-semibold mb-4'>
                Email
                <input
                type='text' 
                name='email'
                autoFocus
                placeholder='Enter email' 
                value={loginData.email}
                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                className='border text-black p-3 rounded-lg mt-1 outline-0 font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500' />
            </label>
            <label className=' font-semibold mb-4'>
                Password
                <p className='flex items-center gap-2 border rounded-lg p-3 font-medium 
                focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500'>
                    <input 
                    name='password'
                    type={showPassword ? 'text': 'password'} 
                    placeholder='Enter password' 
                    value={loginData.password}
                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                    className=' text-black outline-0 w-full' />
                    { showPassword ? 
                    <Eye onClick={() => setShowPassword(!showPassword)} className='text-gray-600' /> 
                    : <EyeOff onClick={() => setShowPassword(!showPassword)} className='text-gray-600' /> }
                </p>
            </label>
            <p className='text-sm text-blue-500 my-2 text-right hover:underline cursor-pointer'>Forgot Password?</p>
            <div className='mt-6'>

                <button 
                onClick={handleGoogleLogin}
                className='w-full text-center p-3 rounded-lg font-semibold text-blue-500
                bg-gray-100 hover:bg-gray-200 mb-5 transition-colors cursor-pointer'>
                Google
                </button>
                
                <button type='submit'
                disabled={loading}
                className='w-full flex justify-center p-3 rounded-lg text-white bg-blue-500 hover:bg-blue-600 transition-colors cursor-pointer'>
                    {loading ? <Loader2 strokeWidth={2} className='w-6 h-6 animate-spin' /> : 'Login'}
                </button>
            </div>
        </form>

        <p className='text-sm text-gray-500 w-full text-center mt-4'>Don't have a account?
            <Link to='/register' className='ml-1 hover:text-blue-500 hover:underline cursor-pointer'>Register</Link>
        </p>
    </div>
  )
}

export default LoginPage