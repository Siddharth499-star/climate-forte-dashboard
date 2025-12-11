import React, { useEffect, useState } from 'react'
import CreateAppInput from './CreateAppInput';
import AppSuccessCard from './AppSuccessCard';
import { Loader2, PlusCircleIcon } from 'lucide-react';
import axios from 'axios';
import { handleError, handleSuccess } from '@/lib/notification';

interface AppData {
    name: string;
    description: string;
}

interface AppList {
  id: string,
  name: string;
  description: string;
  createdAt: string;
  isActive: boolean;
};

const ApplicationTab = () => {
  const [showInput, setShowInput] = useState(false);
  const [appData, setAppData] = useState<AppData>({
    name: '',
    description: ''
  });
  const [appList, setAppList] = useState<AppList[]>([]);
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState('');

  const BASE_URL = import.meta.env.VITE_BASE_URL;

  const token = localStorage.getItem('access_token');
  console.log('APPS DATA', appList);

  const getAllApps = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${BASE_URL}/v1/apps`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        }
      });
      console.log(response);
      console.log(response.data);
      setAppList(response.data);
      handleSuccess('Apps fetched successfully');

    } catch (error: any) {
      console.log(error.response.data);
      handleError(error.response.data.message || "Something went wrong getting all");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='w-full p-5'>
      { showInput && 
      <CreateAppInput 
        setShowInput={setShowInput} 
        appData={appData} 
        setAppData={setAppData}
        editId={editId}
        setEditId={setEditId} 
      /> }

      <div className="flex md:flex-row flex-col justify-between items-start md:items-center gap-2 ">
        <h2
        className='text-3xl md:text-4xl font-bold mb-3 capitalize'>Applications</h2>
        <button onClick={getAllApps}
          className="flex items-center gap-2 p-2 rounded-md bg-blue-500 text-white
          hover:bg-blue-600 transition cursor-pointer">
          <PlusCircleIcon className="w-5 h-5" />
          <span>Get Apps</span>
        </button>
        <button onClick={() => setShowInput(true)}
          className="flex items-center gap-2 p-2 rounded-md bg-blue-500 text-white
          hover:bg-blue-600 transition cursor-pointer">
          <PlusCircleIcon className="w-5 h-5" />
          <span>Create New Application</span>
        </button>
      </div>
      
      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-3 underline uppercase">Your Apps:</h3>
        {loading ? <Loader2 className='animate-spin'/> : (
          <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 items-center place-content-center'>
              {appList.map((app) => (
              <AppSuccessCard 
              key={app.id} 
              setShowInput={setShowInput} 
              setAppData={setAppData} 
              app={app} 
              editId={editId}
              setEditId={setEditId}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ApplicationTab