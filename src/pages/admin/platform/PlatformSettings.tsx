import React, { useState } from 'react';
import ApiQuotaDefaults from './ApiQuotaDefault';
import SystemRateLimitPolicies from './SystemRateLimit';
import ApiVersionControl from './ApiVersionControl';
import MaintenanceAnnouncements from './MaintanenceAnnonucement';

const PlatformSettings = () => {
  const [dailyLimit, setDailyLimit] = useState<number>(1000);
  const [burstLimit, setBurstLimit] = useState<number>(100);
  const [globalRateLimit, setGlobalRateLimit] = useState<boolean>(true);
  const [ipRateLimit, setIpRateLimit] = useState<boolean>(true);
  const [defaultApiVersion, setDefaultApiVersion] = useState<string>('v1');
  const [deprecateOlder, setDeprecateOlder] = useState<boolean>(false);
  const [maintenanceText, setMaintenanceText] = useState<string>('');
  const [maintenanceDate, setMaintenanceDate] = useState<string>('2023-05-13');

  const handleSave = () => {
    // Replace with API call
    console.log('Saving settings', {
      dailyLimit,
      burstLimit,
      globalRateLimit,
      ipRateLimit,
      defaultApiVersion,
      deprecateOlder,
      maintenanceText,
      maintenanceDate,
    });
    alert('Settings saved (mock)');
  };

  return (
    <div className="md:p-7 w-full mx-auto">
      <h1 className="text-2xl sm:text-4xl font-bold mb-6">Platform Settings (Admin Settings)</h1>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Assuming ApiQuotaDefaults, SystemRateLimitPolicies, ApiVersionControl, MaintenanceAnnouncements are defined elsewhere */}
        
        <ApiQuotaDefaults
          dailyLimit={dailyLimit}
          burstLimit={burstLimit}
          onDailyChange={setDailyLimit}
          onBurstChange={setBurstLimit}
        />

        <SystemRateLimitPolicies
          globalRateLimit={globalRateLimit}
          ipRateLimit={ipRateLimit}
          onToggleGlobal={setGlobalRateLimit}
          onToggleIP={setIpRateLimit}
          deprecateOlder={deprecateOlder}
          onToggleDeprecate={setDeprecateOlder}
        />

        <ApiVersionControl
          defaultApiVersion={defaultApiVersion}
          onChangeVersion={setDefaultApiVersion}
          deprecateOlder={deprecateOlder}
          onToggleDeprecate={setDeprecateOlder}
        />

        <MaintenanceAnnouncements
          maintenanceText={maintenanceText}
          setMaintenanceText={setMaintenanceText}
          maintenanceDate={maintenanceDate}
          setMaintenanceDate={setMaintenanceDate}
        />
        
      </div>

      <div className="mt-6 flex justify-start">
        <button
          onClick={handleSave}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md shadow-sm"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default PlatformSettings;