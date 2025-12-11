import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';


const data = [
  { endpoint: '/auth/login', usage: 3200 },
  { endpoint: '/users', usage: 2900 },
  { endpoint: '/payments', usage: 2100 },
  { endpoint: '/analytics', usage: 1800 },
  { endpoint: '/uploads', usage: 1200 },
];


const EndpointUsageChart = () => {
  return (
    <div className="bg-white rounded-lg p-5 shadow-md border h-full">
      <h2 className="text-lg font-medium mb-4">Endpoint Usage Distribution (Top 5)</h2>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="endpoint" tick={{ fontSize: 12 }} interval={0} angle={-20} textAnchor="end" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="usage" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};


export default EndpointUsageChart;