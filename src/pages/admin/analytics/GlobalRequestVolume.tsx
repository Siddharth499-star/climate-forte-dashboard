import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';


const data = [
  { day: 'Mon', requests: 900000 },
  { day: 'Tue', requests: 1400000 },
  { day: 'Wed', requests: 1600000 },
  { day: 'Thu', requests: 1200000 },
];


const GlobalRequestVolume = () => {
  return (
    <div className="bg-white rounded-lg p-5 shadow-md border h-full">
      <h2 className="text-lg font-medium mb-4">Global Request Volume (Last 7 Days)</h2>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorReq" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <XAxis dataKey="day" />
            <YAxis />
            <CartesianGrid strokeDasharray="3 3" />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="requests"
              stroke="#3b82f6"
              fill="url(#colorReq)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};


export default GlobalRequestVolume;