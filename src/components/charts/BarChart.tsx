import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const SimpleBarChart = () => {

  const activeUsersData = [
    { day: 'Mon', activeUsers: 450 },
    { day: 'Tue', activeUsers: 520 },
    { day: 'Wed', activeUsers: 480 },
    { day: 'Thu', activeUsers: 610 },
    { day: 'Fri', activeUsers: 580 },
    { day: 'Sat', activeUsers: 320 },
    { day: 'Sun', activeUsers: 290 },
  ];

  return (
    <div className="bg-white p-3 rounded-lg shadow-md w-full">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">
            Active Users (Last 7 Days)
        </h3>
        <div className="h-[250px] sm:h-[350px] md:h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={activeUsersData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis 
                    dataKey="day" 
                    tick={{ fill: '#6b7280', fontSize: 12 }}
                    axisLine={{ stroke: '#d1d5db' }}
                    label={{ value: 'Time (days)', position: 'insideBottom', offset: -3 }} />
                    
                    <YAxis 
                    tick={{ fill: '#6b7280', fontSize: 12 }}
                    label={{ value: 'Active Users', angle: -90, position: 'insideLeft' }}
                    axisLine={{ stroke: '#d1d5db' }}
                    />
                    <Tooltip 
                    contentStyle={{ 
                        backgroundColor: '#fff', 
                        border: '1px solid #e5e7eb',
                        borderRadius: '6px'
                    }}
                    />
                    <Bar 
                    dataKey="activeUsers" 
                    fill="#3b82f6" 
                    radius={[8, 8, 0, 0]}
                    maxBarSize={60}
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
    </div>
  );
};

export default SimpleBarChart;