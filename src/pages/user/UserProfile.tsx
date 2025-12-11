import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { handleError, handleSuccess } from '@/lib/notification';
import { Loader2 } from 'lucide-react';

const UserProfile = () => {
    const BASE_URL = import.meta.env.VITE_BASE_URL;
    const token = localStorage.getItem('access_token');
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const getUser = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`${BASE_URL}/v1/auth/me`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                }
            });
            console.log(response);
            console.log(response.data);
            setUser(response.data);
            handleSuccess('User fetched successfully');

        } catch (error: any) {
            console.log(error.response.data);
            handleError(error.response.data.message || "Something went wrong getting user");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getUser();
    }, []);

    return (
        <div className='w-full p-5'>
            {loading ? <Loader2 className='animate-spin' /> : (
                <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 items-center place-content-center'>
                    <h1>{user}</h1>
                </div>
            )}
        </div>
    );
}

export default UserProfile