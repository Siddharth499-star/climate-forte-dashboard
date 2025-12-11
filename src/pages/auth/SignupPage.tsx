import { handleError, handleSuccess } from '@/lib/notification';
import axios from 'axios';
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import React, { useState } from 'react'
import { Link } from 'react-router';

//npm run dev -- --host

interface RegisterData {
    name: string;
    email: string;
    password: string;
};

const SignupPage = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    
    const [registerData, setRegisterData] = useState<RegisterData>({
        name: '',
        email: '',
        password: '',
    }); 
    const BASE_URL = import.meta.env.VITE_BASE_URL;

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setLoading(true);
            const response = await axios.post(`${BASE_URL}/v1/auth/register`, registerData,{
                withCredentials: true
            });
            console.log(response.data);
            handleSuccess('User registered successfully');

        } catch (error: any) {
            if(error.response) {
                console.log('Error in register', error.response.data);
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

  return (
    <div className='max-w-md w-full rounded-xl p-5 shadow-xl bg-white text-black'>
        <div className='mb-5 flex flex-col gap-2'>
            <h1 className='text-blue-500 text-3xl font-bold text-center'> Create an Account </h1>
            <h2 className='text-gray-500 text-center'>Get started with free account </h2>
        </div>

       <form onSubmit={handleRegister}>
            <label className='flex flex-col font-semibold mb-4'>
                Username
                <input 
                name='username'
                type='text'
                value={registerData.name}
                onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                autoFocus 
                placeholder='Enter username' 
                className='border text-black p-3 rounded-lg mt-1 outline-0 font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500' />
            </label>

            <label className='flex flex-col font-semibold mb-4'>
                Email
                <input 
                name='email'
                value={registerData.email}
                onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                type='text' 
                placeholder='Enter email' 
                className='border text-black p-3 rounded-lg mt-1 font-medium outline-0 focus:ring-2 focus:ring-blue-500 focus:border-blue-500' />
            </label>

            <label className=' font-semibold mb-4'>
                Password
                <p className='flex items-center gap-2 border rounded-lg p-3 font-medium 
                focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500'>
                    <input 
                    name='password'
                    type={showPassword ? 'text': 'password'} 
                    value={registerData.password}
                    onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                    placeholder='Enter password' 
                    className=' text-black outline-0 w-full' />

                    {showPassword ? <Eye onClick={() => setShowPassword(!showPassword)} className='text-gray-600' /> 
                    : <EyeOff onClick={() => setShowPassword(!showPassword)} className='text-gray-600' />}
                </p>
            </label>

            <div className='mt-10'>
                <button className='w-full text-center p-3 rounded-lg font-semibold text-blue-500
                bg-gray-100 hover:bg-gray-200 mb-5 transition-colors cursor-pointer'>
                Google
                </button>
                <button 
                type='submit'
                disabled={loading}
                className='w-full flex justify-center p-3 rounded-lg text-white bg-blue-500 hover:bg-blue-600 transition-colors cursor-pointer'>
                    {loading ? <Loader2 strokeWidth={2} className='w-6 h-6 animate-spin' /> : 'Register'}
                </button>
            </div>
       </form>

        <p className='text-sm text-gray-500 w-full text-center mt-4'>Already have an account?
            <Link to='/' className='ml-1 hover:text-blue-500 hover:underline cursor-pointer'>Login</Link>
        </p>
    </div>
  )
}

export default SignupPage