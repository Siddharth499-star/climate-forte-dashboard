// components/QuotaLimits.tsx
import React from 'react';

interface QuotaItemProps {
  label: string;
  current: string;
  total: string;
  percentage: number;
}

const QuotaItem: React.FC<QuotaItemProps> = ({ label, current, total, percentage }) => {
  return (
    <div className="mb-6 last:mb-0">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span className="text-sm font-semibold text-gray-900">{percentage}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5 mb-1">
        <div 
          className="bg-blue-500 h-2.5 rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      <p className="text-xs text-gray-500 mt-1">
        {current} / {total}
      </p>
    </div>
  );
};

const QuotaLimits: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
      <h2 className="text-lg font-semibold mb-6 text-gray-800">Quota Limits</h2>
      
      <QuotaItem 
        label="API Calls (25k/30k)"
        current="25k"
        total="30k"
        percentage={30}
      />
      
      <QuotaItem 
        label="Storage (8GB/10GB)"
        current="8GB"
        total="10GB"
        percentage={10}
      />
    </div>
  );
};

export default QuotaLimits;