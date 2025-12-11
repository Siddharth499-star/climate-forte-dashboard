import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// #region Sample data
const data = [
  {
    time: 'Mon',
    requests: 2400,
  },
  {
    time: 'Tue',
    requests: 3100,
  },
  {
    time: 'Wed',
    requests: 2800,
  },
  {
    time: 'Thu',
    requests: 4200,
  },
  {
    time: 'Fri',
    requests: 3900,
  },
  {
    time: 'Sat',
    requests: 1800,
  },
  {
    time: 'Sun',
    requests: 1500,
  },
];

// #endregion
const SimpleAreaChart = () => {
  return (
    <div className='w-full bg-white rounded-md shadow-md p-3'>
        <h3 className='text-lg font-semibold mb-4 text-gray-800'>API Usage</h3>
        <div className="h-[300px] sm:h-[350px] md:h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                responsive
                data={data}
                margin={{
                    top: 10,
                    right: 30,
                    left: 1,
                    bottom: 6,
                }} >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" 
                    label={{ value: 'Time (days)', position: 'insideBottom', offset: -3 }} />
                    <YAxis label={{ value: 'Request Count', angle: -90, position: 'insideLeft' }}  />
                    <Tooltip />
                    <Area type="monotone" dataKey="requests" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    </div>
  );
};

export default SimpleAreaChart;