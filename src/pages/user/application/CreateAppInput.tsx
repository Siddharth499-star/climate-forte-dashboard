import { handleError, handleSuccess } from '@/lib/notification';
import axios from 'axios';
import { Loader2, XCircle } from 'lucide-react'
import React, { useState } from 'react'

interface AppData {
    name: string;
    description: string;
};

interface CreateAppProps {
    setShowInput: React.Dispatch<React.SetStateAction<boolean>>;
    appData: AppData;
    setAppData: React.Dispatch<React.SetStateAction<AppData>>;
    setEditId: React.Dispatch<React.SetStateAction<string>>;
    editId: string
};

const CreateAppInput = ({setShowInput, appData, setAppData, setEditId, editId}: CreateAppProps) => {

    const [loading, setLoading] = useState(false);
    const BASE_URL = import.meta.env.VITE_BASE_URL;

    const handleCreateApp = async () => {
        const token = localStorage.getItem('access_token');
        //console.log('ACCESS_TOKEN', token);
        try {
            setLoading(true);
            const response = await axios.post(`${BASE_URL}/v1/apps`, appData, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });
            console.log(response.data);
            handleSuccess(response.data.message);
            setShowInput(false);
        } catch (error: any) {
            console.log(error.response.data);
           handleError(error.response.data.message || "Something went wrong"); 
        } finally {
            setLoading(false);
        }
    }

  return (
    <section className='fixed top-0 left-0 w-full h-screen flex justify-center items-center bg-black/40 backdrop-blur-xs z-90 p-2 transition-all'>
        <div className='max-w-md w-full px-5 py-7 relative rounded-xl text-black shadow-lg z-100 bg-white'>
            <h1 className='text-2xl font-semibold mb-5'>Create Application</h1>
            <button 
            onClick={() => {
                setShowInput(false);
                setAppData({
                    name: '',
                    description: ''
                });
                setEditId('')
            }}
            className='absolute top-2 right-2 text-black cursor-pointer hover:text-blue-600 transition' >
                <XCircle size={20}/>
            </button>

            <label className='flex flex-col gap-2 my-5'>
                <span className='font-semibold'>Application Name</span>
                <input 
                onChange={(e) => setAppData({...appData, name: e.target.value})}
                type='text' 
                placeholder='Enter app name...' 
                value={appData.name}
                className='p-2 outline text-black rounded-md
                focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition focus:outline-0' />
            </label>

            <label className='flex flex-col gap-2 my-5'>
                <span className='font-semibold'>Description</span>
                <textarea 
                onChange={(e) => setAppData({...appData, description: e.target.value})}
                placeholder='Enter app description...' 
                value={appData.description}
                className='p-2 h-20 outline text-black rounded-md
                focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition focus:outline-0' />
            </label>
            

            <div className='flex justify-end mt-8'>
                <button 
                onClick={handleCreateApp}
                disabled={loading}
                className='text-white flex justify-center text-sm bg-blue-500 rounded-full p-2 cursor-pointer'>
                    {loading ? <Loader2 className='animate-spin' /> : editId ? 'Edit' : 'Create'}
                </button>
            </div>
        </div>
    </section>
  )
}

export default CreateAppInput;