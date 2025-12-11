// components/NotificationsTab.tsx
import React, { useState } from 'react';
import { Check } from 'lucide-react';

interface NotificationPreference {
  id: string;
  label: string;
  enabled: boolean;
}

const NotificationsTab: React.FC = () => {
  const [preferences, setPreferences] = useState<NotificationPreference[]>([
    { id: 'usage-alerts', label: 'Usage Alerts', enabled: true },
    { id: 'billing-alerts', label: 'Billing Alerts', enabled: true },
    { id: 'product-updates', label: 'Product Updates', enabled: true },
    { id: 'product-updates-estimated', label: 'Product Updates (estimated)', enabled: false },
    { id: 'billing-alerts-2', label: 'Billing Alerts', enabled: false },
    { id: 'product-updates-2', label: 'Product Updates', enabled: true },
  ]);

  const togglePreference = (id: string) => {
    setPreferences(prev =>
      prev.map(pref =>
        pref.id === id ? { ...pref, enabled: !pref.enabled } : pref
      )
    );
  };

  const handleSavePreferences = () => {
    console.log('Saving notification preferences:', preferences);
    // Implement save logic here
  };

  return (
    <div className="max-w-2xl w-full">
      <h2 className="text-lg font-semibold text-gray-800 mb-6">Notifications</h2>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-base font-semibold text-gray-800 mb-4">Alert Types</h3>
        
        <div className="space-y-3">
          {preferences.map((pref) => (
            <label
              key={pref.id}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div
                onClick={() => togglePreference(pref.id)}
                className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                  pref.enabled
                    ? 'bg-blue-600 border-blue-600'
                    : 'border-gray-300 group-hover:border-blue-400'
                }`}
              >
                {pref.enabled && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
              </div>
              <span className="text-sm text-gray-700">{pref.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Save Button */}
      <div className="mt-6">
        <button
          onClick={handleSavePreferences}
          className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Save Preferences
        </button>
      </div>
    </div>
  );
};

export default NotificationsTab;