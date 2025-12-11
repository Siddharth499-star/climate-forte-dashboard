import React from 'react';
import GlobalRequestVolume from './GlobalRequestVolume';
import RegionalHeatmap from './RegionalHeatmap';
import EndpointUsageChart from './EndpointUsageChart';
import StatsCard from './StatsCards';
import { AlertTriangle, BarChart2, Users } from 'lucide-react';


const GlobalUsageDashboard = () => {
  return (
    <div className="md:p-7 space-y-6">
      <h1 className="text-2xl md:text-4xl font-bold mb-4">Global Usage & Analytics</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatsCard 
          title="Total Requests (24h)"
          value="1.5M"
          icon={BarChart2}
          iconBgColor="bg-blue-100 text-blue-600"
        />
        <StatsCard 
          title="Active Users"
          value="12.5K"
          icon={Users}
          iconBgColor="bg-green-100 text-green-600"
        />
        <StatsCard 
          title="Global Error Rate"
          value="0.05%"
          icon={AlertTriangle}
          iconBgColor="bg-red-100 text-red-600"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <GlobalRequestVolume />
        </div>
        <div className="lg:col-span-1">
          <EndpointUsageChart />
        </div>
      </div>
      <RegionalHeatmap />
    </div>
  );
};


export default GlobalUsageDashboard;