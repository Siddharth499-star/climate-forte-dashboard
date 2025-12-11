// UserManagement.tsx
import React, { useState } from 'react';
import type { Column, Key, User } from '@/types/types';
import PaginationButtons from '@/components/Pagination';
import { DataTable } from '@/components/Tabel';
import { Ban, CheckCircle, Edit2, Lock, Search } from 'lucide-react';

const mockKeys: Key[] = [
  {
    id: 'dh3',
    application: 'user1',
    user: 'admin@climater.com',
    permission: 'Full Access',
    usage: 1500,
    status: 'Active',
  },
  {
    id: 'a9f',
    application: 'weather-app',
    user: 'john.doe@gmail.com',
    permission: 'Viewer',
    usage: 423,
    status: 'Active',
  },
  {
    id: 'x3b',
    application: 'inventory-svc',
    user: 'julia_k@company.com',
    permission: 'Full Access',
    usage: 987,
    status: 'High Risk',
  },
  {
    id: 'p7d',
    application: 'insights-dashboard',
    user: 'mark.wilson@gmail.com',
    permission: 'Editor',
    usage: 2034,
    status: 'Active',
  },
  {
    id: 'k2m',
    application: 'fleet-tracker',
    user: 'raman_19@gmail.com',
    permission: 'Viewer',
    usage: 121,
    status: 'High Risk',
  },
];

const keyColumns: Column<Key>[] = [
  { key: 'id', header: 'Key ID' },
  { key: 'application', header: 'Application' },
  { key: 'user', header: 'User' },
  { key: 'permission', header: 'Permission' },
  { key: 'usage', header: 'Usage' },
  {
    key: 'status',
    header: 'Status',
    render: (user) => (
      <span
        className={
          'inline-flex px-2 py-1 text-xs font-medium rounded-full ' +
          (user.status === 'Active'
            ? 'bg-green-100 text-green-700'
            : 'bg-red-200 text-red-600')
        }
      >
        {user.status}
      </span>
    ),
  },
  { 
    key: 'id', 
    header: 'Actions', 
    render: (key) => (
      <div className="flex items-center gap-3">
        <button
          className="text-gray-500 hover:text-blue-600 border rounded-md p-2 transition-colors cursor-pointer"
          title="Edit"
        >
          Modify
        </button>
        <button
        className="text-red-500 bg-red-100 rounded-md p-2  transition-colors cursor-pointer"
        >
          Revoke
        </button>
      </div>
    )
  }
];


const KeyManagementPage: React.FC = () => {
  const [users, setUsers] = useState<Key[]>(mockKeys);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const handleAddUser = () => {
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
  };

  return (
    <div className="min-h-screen w-full md:p-7">
      <div className="mb-6">
      {/* Title and Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
          System-wide Key Management
        </h1>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative max-w-xl w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search"
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500
             focus-within:border-transparent transition-all focus-within:outline-0"
          />
        </div>
        <select className="p-3 border border-gray-300 rounded-lg focus:ring-2 
        focus-within:ring-blue-500 focus-within:border-transparent transition-all">
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>
    </div>
      
      <div className='hidden lg:block'>
        <DataTable<Key> data={mockKeys} columns={keyColumns} />
      </div>

      {/*<div className='lg:hidden'>
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>*/} 

      <PaginationButtons
        currentPage={currentPage}
        totalPages={2}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default KeyManagementPage;