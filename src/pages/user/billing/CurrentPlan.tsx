// components/CurrentPlan.tsx
import React from 'react';

const CurrentPlan: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
      <h2 className="text-lg font-semibold mb-6 text-gray-800">Current Plan</h2>
      
      <div className="mb-6">
        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Pro Plan - $99/month
        </h3>
        <p className="text-gray-600 text-sm">
          Next billing date: Jan 1, 2026
        </p>
      </div>

      <button className="bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors font-medium w-full md:w-auto">
        Manage Plan
      </button>
    </div>
  );
};

export default CurrentPlan;