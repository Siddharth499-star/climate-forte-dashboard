// components/ProfileTab.tsx
import React, { useState } from 'react';
import { Upload } from 'lucide-react';

const ProfileTab: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: 'John Smith',
    email: 'anaiqime@example.com',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveChanges = () => {
    console.log('Saving profile changes:', formData);
    // Implement save logic here
  };

  const handlePhotoUpload = () => {
    console.log('Upload photo clicked');
    // Implement photo upload logic here
  };

  return (
    <div className="max-w-4xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column - Form Fields */}
        <div className="space-y-6">
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Enter your email"
            />
          </div>
        </div>

        {/* Right Column - Profile Photo */}
        <div className="flex flex-col items-center md:items-start">
          <div
            onClick={handlePhotoUpload}
            className="w-40 h-40 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all group"
          >
            <Upload className="w-8 h-8 text-gray-400 group-hover:text-blue-500 transition-colors mb-2" />
            <span className="text-sm text-gray-500 group-hover:text-blue-500 transition-colors">
              Profile photo
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-2 text-center md:text-left">
            Click to upload (Max 5MB)
          </p>
        </div>
      </div>

      {/* Save Button */}
      <div className="mt-8 flex justify-start">
        <button
          onClick={handleSaveChanges}
          className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default ProfileTab;