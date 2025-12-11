// UserManagement.tsx
import React, { useState } from 'react';
import type { App, Column } from '@/types/types';
import PaginationButtons from '@/components/Pagination';
import { Ban, CheckCircle, Edit2, Lock, Search } from 'lucide-react';
import { DataTable } from '@/components/Tabel';
import AppCard from './AppCard';
import { Switch } from '@/components/ui/switch';

const mockApps: App[] = [ 
  {
    id: '1',
    appName: 'Climate Forte',
    owner: 'user1',
    status: 'enabled',
    apiCounts: '3',
    usage: 33,
    createdAt: '13/05/2023 03:01',
  },
  {
    id: '2',
    appName: 'Weather App',
    owner: 'user2',
    status: 'disabled',
    apiCounts: '5',
    usage: 55,
    createdAt: '13/05/2023 03:30',
  },
  {
    id: '3',
    appName: 'Blob App',
    owner: 'user2',
    status: 'disabled',
    apiCounts: '1',
    usage: 12,
    createdAt: '13/05/2023 07:20',
  },
  {
    id: '4',
    appName: 'Climate App',
    owner: 'user4',
    status: 'disabled',
    apiCounts: '1',
    usage: 12,
    createdAt: '13/05/2022 05:38',
  },
  {
    id: '5',
    appName: 'Team User',
    owner: 'user5',
    status: 'enabled',
    apiCounts: '4',
    usage: 30,
    createdAt: '13/05/2022 03:29',
  },
  {
    id: '6',
    appName: 'admin app',
    owner: 'user1',
    status: 'disabled',
    apiCounts: '5',
    usage: 50,
    createdAt: '13/26/2022 05:39',
  },
];

const appColumns: Column<App>[] = [
  { key: 'id', header: 'ID' },
  { key: 'appName', header: 'App Name' },
  { key: 'owner', header: 'Owner' },
  { 
    key: 'status', 
    header: 'Status',
    render: (app) => (
      <span className='flex items-center gap-2'>
        <Switch checked={app.status === 'enabled'} />
        {app.status} 
      </span>
    ) 
  },
  { key: 'apiCounts', header: 'API Counts' },
  { key: 'usage', header: 'Usage' },
  { key: 'createdAt', header: 'Created Date'},
  { 
    key: 'id', 
    header: 'Actions', 
    render: (app) => (
      <div className="flex items-center gap-3">
        <button
          className="text-gray-500 hover:text-blue-600 transition-colors cursor-pointer"
          title="Edit"
        >
          <Edit2 className="w-4 h-4" />
        </button>
        {app.status === 'Active' ? (
          <button
            
            className="text-gray-500 hover:text-red-600 transition-colors cursor-pointer"
            title="Suspend"
          >
            <Ban className="w-4 h-4" />
          </button>
        ) : (
          <button
            
            className="text-gray-500 hover:text-green-600 transition-colors cursor-pointer"
            title="Activate"
          >
            <CheckCircle className="w-4 h-4" />
          </button>
        )}
        <button

          className="text-gray-500 hover:text-gray-700 transition-colors cursor-pointer"
          title="Lock"
        >
          <Lock className="w-4 h-4" />
        </button>
      </div>
    )
  }
];


const AppManagement: React.FC = () => {
  const [apps, setApps] = useState<App[]>(mockApps);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

 /* const handleAddUser = () => {
    console.log('Add new user clicked');
    // Implement add user logic
  };

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    // Implement search logic
  };

  const handleFilter = () => {
    console.log('Filter clicked');
    // Implement filter logic
  };*/

  return (
    <div className="min-h-screen w-full md:p-7">
      <div className="mb-6">
      {/* Title and Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
          System-wide App Management
        </h1>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative max-w-xl w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search"
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>
      </div>
    </div>

    <div className='hidden lg:block'>
      <DataTable<App> data={mockApps} columns={appColumns} />
    </div>
    
    <div className='block lg:hidden'>
      {mockApps.map((app) => (
        <AppCard key={app.id} app={app} />
      ))}
    </div>

      {/* Pagination */}
      <PaginationButtons
        currentPage={currentPage}
        totalPages={2}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default AppManagement;