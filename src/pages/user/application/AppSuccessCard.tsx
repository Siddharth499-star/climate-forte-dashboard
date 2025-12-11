import { CheckCircle, Trash2 } from 'lucide-react'
import React, { useState } from 'react'
import { Link } from 'react-router';
import { Switch } from "@/components/ui/switch"
import axios from 'axios';
import { handleError, handleSuccess } from '@/lib/notification';

interface AppData {
    name: string;
    description: string;
};

interface AppList {
    id: string,
    name: string;
    description: string;
    createdAt: string;
    isActive: boolean;
}

interface AppSuccessCardProps {
    setShowInput: React.Dispatch<React.SetStateAction<boolean>>;
    setAppData: React.Dispatch<React.SetStateAction<AppData>>;
    app: AppList;
    editId: string,
    setEditId: React.Dispatch<React.SetStateAction<string>>;
};

const AppSuccessCard = ({ setShowInput, setAppData, app, editId, setEditId }: AppSuccessCardProps) => {

    const [status, setStatus] = useState(app.isActive);
    

    const deleteApp = async () => {
        try {
            const response = await axios.delete(`http://localhost:3000/v1/apps/id`);
            console.log(response.data);
            handleSuccess('Application deleted successfully');
        } catch (error) {
            console.log(error);
            handleError('Failed to delete application');
        }
    }

  return (
    <div className='max-w-sm w-full p-5 rounded-xl shadow-lg bg-white border-2 border-blue-500'>
        <CheckCircle className='text-blue-500 mb-4 shrink-0' />
        <div className='flex flex-col mb-5 gap-3 '>
            <p className='flex gap-2 items-center '>
                <span className='text-sm text-gray-500 font-semibold'>App Name:</span>
                <span className='text-blue-900 font-semibold'>{app.name}</span>
            </p>
            <p className='flex gap-2 items-center '>
                <span className='text-sm text-gray-500 font-semibold'>Created On:</span>
                <span className='text-blue-900 font-semibold'>{app.createdAt.split('T')[0]}</span>
            </p>

            <div className='flex items-center gap-5'>
                <span onClick={() => setStatus(!status)} 
                className="flex items-center gap-2 ">
                    <Switch 
                    id='switch'
                    checked={status} />
                    <label htmlFor='switch' className="text-xs">{status ? 'Active' : 'Inactive'}</label>
                 </span>
                 <span onClick={deleteApp}>
                    <Trash2 size={18} className='text-red-500 cursor-pointer' />
                 </span>
            </div>
        </div>

        <div className='grid grid-cols-2 gap-2 text-sm sm:text-base mt-5'>
            <Link to='/applications/analytics'
            className='p-2 rounded-md text-white text-center bg-linear-to-l from-blue-600 to-blue-400
            hover:bg-linear-to-r hover:from-blue-700 hover:to-blue-500 transition'>
                View Analytics
            </Link>
            <button
            onClick={() => {
                setShowInput(true);
                setAppData({
                    name: app.name,
                    description: app.description
                });
                setEditId(app.id)
            }}
            className='p-2 rounded-md text-black bg-gray-200 transition hover:bg-gray-300 
            cursor-pointer'>Edit App</button>
        </div>
    </div>
  )
}

export default AppSuccessCard;