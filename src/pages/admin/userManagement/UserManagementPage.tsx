// UserManagement.tsx
import React, { useState } from 'react';
import type { Column, User } from '@/types/types';
import PaginationButtons from '@/components/Pagination';
import { DataTable } from '@/components/Tabel';
import { Ban, CheckCircle, Edit2, Lock, Search } from 'lucide-react';
import UserCard from './UserCard';

const mockUsers: User[] = [
  {
    id: '1',
    username: 'user1',
    email: 'admin@climater.com',
    role: 'Manager',
    status: 'Active',
    appsOwned: 4,
    joinedDate: '13/05/2023 03:01',
  },
  {
    id: '2',
    username: 'user2',
    email: 'user2@ilimateforte.com',
    role: 'Manager',
    status: 'Active',
    appsOwned: 2,
    joinedDate: '13/05/2023 03:30',
  },
  {
    id: '3',
    username: 'user3',
    email: 'user3@ilimateforte.com',
    role: 'Manager',
    status: 'Active',
    appsOwned: 2,
    joinedDate: '13/05/2023 07:20',
  },
  {
    id: '4',
    username: 'user4',
    email: 'user4@ilimateforte.com',
    role: 'Team user',
    status: 'Suspended',
    appsOwned: 0,
    joinedDate: '13/05/2022 05:38',
  },
  {
    id: '5',
    username: 'user5',
    email: 'user5@ilimateforte.com',
    role: 'Manager',
    status: 'Active',
    appsOwned: 2,
    joinedDate: '13/05/2022 03:29',
  },
  {
    id: '6',
    username: 'user6',
    email: 'user6@ilimateforte.com',
    role: 'Manager',
    status: 'Suspended',
    appsOwned: 0,
    joinedDate: '13/26/2022 05:39',
  },
];

const UserManagementPage: React.FC = () => {
  
  const [status, setStatus] = useState('Active');
  
  const userColumns: Column<User>[] = [
    { key: 'id', header: 'ID' },
    { key: 'username', header: 'Username' },
    { key: 'email', header: 'Email' },
    { key: 'role', header: 'Role' },
    {
      key: 'status',
      header: 'Status',
      render: (user) => (
        <span
          className={
            'inline-flex px-2 py-1 text-xs font-medium rounded-full ' +
            (user.status === 'Active'
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-600')
          }>
          {user.status}
        </span>
      ),
    },
    { key: 'appsOwned', header: 'Apps Owned' },
    { key: 'joinedDate', header: 'Joined Date'},
    { 
      key: 'id', 
      header: 'Actions', 
      render: (user) => (
        <div className="flex items-center gap-3">
          <button
            className="text-gray-500 hover:text-blue-600 transition-colors cursor-pointer"
            title="Edit"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          {user.status === 'Active' ? (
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

  const [users, setUsers] = useState<User[]>(mockUsers);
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
          System-wide User Management
        </h1>
        <button className='py-1 px-3 rounded-md bg-blue-500 text-white'>Add New User</button>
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
        <DataTable<User> data={mockUsers} columns={userColumns} />
      </div>

      <div className='lg:hidden'>
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>

      <PaginationButtons
        currentPage={currentPage}
        totalPages={2}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default UserManagementPage;