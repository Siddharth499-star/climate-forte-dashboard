
import React from 'react';
import { Switch } from '@/components/ui/switch';


type Props = {
  globalRateLimit: boolean;
  ipRateLimit: boolean;
  onToggleGlobal: (v: boolean) => void;
  onToggleIP: (v: boolean) => void;
  deprecateOlder: boolean;
  onToggleDeprecate: (v: boolean) => void;
};


const SystemRateLimitPolicies: React.FC<Props> = ({
  globalRateLimit,
  ipRateLimit,
  onToggleGlobal,
  onToggleIP,
  deprecateOlder,
  onToggleDeprecate,
}) => {
  return (
    <div className="bg-white rounded-lg p-5 shadow-sm border">
      <div className="flex items-center gap-3 mb-3">
        <div className="rounded-full bg-blue-100 text-blue-700 w-8 h-8 flex items-center justify-center font-semibold">
          2
        </div>
        <h2 className="text-lg font-medium">System Rate-Limit Policies</h2>
      </div>


      <div className="flex items-center justify-between mb-3">
        <div>Enable Global Rate Limiting</div>
        <Switch checked={globalRateLimit} onCheckedChange={onToggleGlobal} />
      </div>


      <div className="flex items-center justify-between mb-3">
        <div>Enable IP-based Rate Limiting</div>
        <Switch checked={ipRateLimit} onCheckedChange={onToggleIP} />
      </div>


      <div className="flex items-start gap-3">
        <input
          id="deprecate"
          type="checkbox"
          checked={deprecateOlder}
          onChange={(e) => onToggleDeprecate(e.target.checked)}
          className="mt-1"
        />
        <label htmlFor="deprecate" className="text-sm text-gray-700">
          Deprecate Older Versions
        </label>
      </div>
    </div>
  );
};


export default SystemRateLimitPolicies;