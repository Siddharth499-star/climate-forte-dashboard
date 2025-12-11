import React from 'react'
import { Users, Gauge, Activity } from 'lucide-react'
import ApiKeysTab from './ApiKeysTable';
import { apiKeys } from '@/helpers/data';
import SimpleAreaChart from '../../../components/charts/AreaChart';
import SimpleBarChart from '../../../components/charts/BarChart';

const AppAnalytics = () => {
    const stats = [
        {
            name: "Total Users",
            value: 5000,
            icon: <Users size={18} className='text-blue-500 shrink-0' />,
        },
        {
            name: "App API Calls",
            value: 3452,
            icon: <Gauge size={18} className='text-green-500 shrink-0' />,
        },
        {
            name: "Active Sessions",
            value: 234,
            icon: <Activity size={18} className='text-yellow-500 shrink-0' />,
        },
    ];

  return (
    <div className='md:p-5'>
        <h1 className='text-2xl font-semibold'>App Analytics (My App Name)</h1>

        <div className='grid grid-cols-2 md:grid-cols-3 items-start gap-3 mt-5'>
            {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                <div
                    key={stat.name}
                    className={`
                    flex flex-col items-start gap-2 bg-white p-4 rounded-md shadow-md

                    ${index === 2 ? "col-span-2 md:col-span-1" : ""}
                    `}
                >
                    <div className="flex md:items-center flex-col md:flex-row gap-2">
                        <span className='h-auto w-max p-2 rounded-full bg-gray-100'>{Icon}</span>
                        <p className="text-sm text-gray-500 font-semibold">{stat.name}</p>
                    </div>
                    <p className="text-black text-xl font-bold">{stat.value}</p>
                </div>
                );
            })}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-7">
            <SimpleAreaChart />
            <SimpleBarChart />
        </div>

        <div className='mt-10'>
            <ApiKeysTab />

            {/* Mobile Card View - Hidden on medium and larger screens */}
            {apiKeys.map((apiKey) => (
                <div className='xl:hidden bg-white rounded-md border my-3'>
                    <div className='p-4 space-y-3'>
                        <div className='flex justify-between items-start border-b pb-2'>
                            <span className='font-semibold text-gray-600 text-sm'>Key Name</span>
                            <span className='font-medium'>{apiKey.name}</span>
                        </div>
                        <div className='flex justify-between items-start border-b pb-2'>
                            <span className='font-semibold text-gray-600 text-sm'>Permissions</span>
                            <span>{apiKey.permissions}</span>
                        </div>
                        <div className='flex justify-between items-start border-b pb-2'>
                            <span className='font-semibold text-gray-600 text-sm'>Last Activity</span>
                            <span>{apiKey.lastActivity}</span>
                        </div>
                        <div className='flex justify-between items-start border-b pb-2'>
                            <span className='font-semibold text-gray-600 text-sm'>IP/Domain Restriction</span>
                            <span>{apiKey.restriction}</span>
                        </div>
                        <div className='flex items-center gap-2 pt-2'>
                            <button className='text-gray-800 w-full py-2 rounded-md border border-gray-600
                             hover:bg-gray-100 transition cursor-pointer text-sm'>
                                Regenerate
                            </button>
                            <button className='text-red-500 w-full py-2 rounded-md border border-gray-600
                             hover:bg-red-100 transition cursor-pointer text-sm'>
                                Revoke
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default AppAnalytics