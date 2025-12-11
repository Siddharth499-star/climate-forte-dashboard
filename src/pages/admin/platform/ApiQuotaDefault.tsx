import React from 'react';

type Props = {
  dailyLimit: number;
  burstLimit: number;
  onDailyChange: (v: number) => void;
  onBurstChange: (v: number) => void;
};

const ApiQuotaDefaults: React.FC<Props> = ({ dailyLimit, burstLimit, onDailyChange, onBurstChange }) => {
  return (
    <div className="bg-white rounded-lg p-5 shadow-sm border">
      <div className="flex items-center gap-3 mb-3">
        <div className="rounded-full bg-blue-100 text-blue-700 w-8 h-8 flex items-center justify-center font-semibold">
          1
        </div>
        <h2 className="text-lg font-medium">API Quota Defaults</h2>
      </div>

      <label className="block text-sm text-gray-600 mb-2">Daily Request Limit</label>
      <input
        type="number"
        value={dailyLimit}
        onChange={(e) => onDailyChange(Number(e.target.value))}
        className="w-full p-2 border rounded-md mb-4"
        min={0}
      />

      <label className="block text-sm text-gray-600 mb-2">Burst Limit</label>
      <input
        type="number"
        value={burstLimit}
        onChange={(e) => onBurstChange(Number(e.target.value))}
        className="w-full p-2 border rounded-md"
        min={0}
      />
    </div>
  );
};

export default ApiQuotaDefaults;
