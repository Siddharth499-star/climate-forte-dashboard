// components/UsageBasedCost.tsx
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const usageData = [
  { month: 1, apiCalls: 35, storage: 15, bandwidth: 20 },
  { month: 3, apiCalls: 25, storage: 20, bandwidth: 30 },
  { month: 8, apiCalls: 30, storage: 50, bandwidth: 70 },
  { month: 12, apiCalls: 50, storage: 25, bandwidth: 35 },
];

const UsageBasedCost: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
      <h2 className="text-lg font-semibold mb-4 text-gray-800">Usage-based Cost</h2>
      
      <div className="flex flex-wrap gap-4 mb-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded"></div>
          <span className="text-gray-700">API Calls</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-400 rounded"></div>
          <span className="text-gray-700">Storage</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gray-400 rounded"></div>
          <span className="text-gray-700">Bandwidth</span>
        </div>
      </div>

      <div className="h-[220px] sm:h-[250px] md:h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={usageData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="month" 
              tick={{ fill: '#6b7280', fontSize: 11 }}
              axisLine={{ stroke: '#e5e7eb' }}
              label={{ value: 'Month', position: 'insideBottom', offset: -5, fontSize: 12 }}
            />
            <YAxis 
              tick={{ fill: '#6b7280', fontSize: 11 }}
              axisLine={{ stroke: '#e5e7eb' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '12px'
              }}
            />
            <Bar dataKey="apiCalls" stackId="a" fill="#3b82f6" />
            <Bar dataKey="storage" stackId="a" fill="#60a5fa" />
            <Bar dataKey="bandwidth" stackId="a" fill="#9ca3af" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default UsageBasedCost;