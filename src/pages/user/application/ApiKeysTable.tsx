import React from 'react'
import { PlusCircleIcon } from 'lucide-react';
import { apiKeys } from '@/helpers/data';

const ApiKeysTab = () => {
    //const [showInput, setShowInput] = useState(false);

  return (
    <div className='w-full'>
        {/* showInput && <CreateAppInput setShowInput={setShowInput} /> */}
        <div className="flex justify-end ">
            <button 
            className="flex items-center gap-2 p-2 rounded-md bg-blue-600 text-white
            hover:bg-blue-500 transition cursor-pointer">
            <PlusCircleIcon className="w-5 h-5" />
            <span>Create New API Key</span>
            </button>
        </div>
        <div className='shadow-md hidden xl:block'>
            <div className='grid grid-cols-5 font-bold items-center gap-2 bg-blue-100 p-3 rounded-t-md mt-3 border-b'>
                <h3>Key Name</h3>
                <h3>Permissions</h3>
                <h3>Last Activity</h3>
                <h3>IP/Domain Restriction</h3>
                <h3>Actions</h3>
            </div>
            <div>
                {apiKeys.map((apiKey) => (
                    <div key={apiKey.id} className='grid grid-cols-5 gap-2 items-center bg-white p-3 rounded-b-md border-b'>
                        <p>{apiKey.name}</p>
                        <p>{apiKey.permissions}</p>
                        <p>{apiKey.lastActivity}</p>
                        <p>{apiKey.restriction}</p>
                        <p className='flex items-center gap-3'>
                            <button className='text-gray-800 p-2 rounded-md border border-gray-600 hover:bg-gray-100 transition cursor-pointer'>
                                Regenerate
                            </button>
                            <button className='text-red-500 p-2 rounded-md border border-gray-600 hover:bg-red-100 transition cursor-pointer'>
                                Revoke
                            </button>
                        </p>
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default ApiKeysTab