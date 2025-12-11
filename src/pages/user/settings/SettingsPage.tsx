// Settings.tsx
import React, { useState } from 'react';
import ProfileTab from './ProfileTab';
import NotificationsTab from './NotificationsTab';
import SecurityTab from './SecurityTab';


type TabType = 'profile' | 'notifications' | 'security';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('profile');

  return (
    <div className="min-h-screen md:p-5">
      <h1 className="text-3xl md:text-4xl font-bold mb-6 md:mb-8 text-gray-800">Settings</h1>
      
      {/* Tabs Navigation */}
      <div className="bg-white rounded-t-xl shadow-sm border-b">
        <div className="md:hidden p-4">
            <select
            value={activeTab}
            onChange={(e) => setActiveTab(e.target.value as TabType)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
            <option value="profile">Profile</option>
            <option value="notifications">Notifications</option>
            <option value="security">Security</option>
            </select>
        </div>

            {/* Desktop: Tab Buttons */}
        <div className="hidden md:flex">
            <button
            onClick={() => setActiveTab('profile')}
            className={`px-6 py-4 font-medium text-sm transition-colors whitespace-nowrap ${
                activeTab === 'profile'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
            >
              Profile
            </button>
            <button
            onClick={() => setActiveTab('notifications')}
            className={`px-6 py-4 font-medium text-sm transition-colors whitespace-nowrap ${
                activeTab === 'notifications'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
            >
              Notifications
            </button>
            <button
            onClick={() => setActiveTab('security')}
            className={`px-6 py-4 font-medium text-sm transition-colors whitespace-nowrap ${
                activeTab === 'security'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
            >
              Security
            </button>
        </div>
    </div>

      {/* Tab Content */}
    <div className="bg-white rounded-b-xl shadow-sm p-6 md:p-8">
        {activeTab === 'profile' && <ProfileTab />}
        {activeTab === 'notifications' && <NotificationsTab />}
        {activeTab === 'security' && <SecurityTab />}
    </div>
  </div>
  );
};

export default Settings;