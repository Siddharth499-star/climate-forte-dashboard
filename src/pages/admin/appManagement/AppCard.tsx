// components/UserCard.tsx
import React from 'react';
import { Edit2, Ban, Lock, CheckCircle } from 'lucide-react';
import type { App } from '@/types/types';
import { Switch } from '@/components/ui/switch';

interface AppCardProps {
  app: App;
}

const AppCard: React.FC<AppCardProps> = ({ app }) => {
  const [status, setStatus] = React.useState(app.status);

  const handleEdit = () => {
    console.log('Edit user:', app.id);
  };

  const handleSuspend = () => {
    console.log('Suspend user:', app.id);
  };

  const handleLock = () => {
    console.log('Lock user:', app.id);
  };

  const handleActivate = () => {
    console.log('Activate user:', app.id);
  };

  return (
    <div className="p-4 space-y-3 max-w-full">
      {/* User Name and Status */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-gray-900 truncate">{app.appName}</h3>
          <p className="text-sm text-gray-600 mt-1 break-all">{app.owner}</p>
        </div>
        <span onClick={() => setStatus(status === 'enabled' ? 'disabled' : 'enabled')}>
          <Switch id='switch' checked={status === 'enabled'} />
          <label htmlFor='switch' className='ml-2'>{status}</label>
        </span>
      </div>

      {/* App Details */}
      <div className="grid gap-3 text-sm">
        <div className="min-w-0">
          <span className="text-gray-500 text-xs uppercase font-semibold block">Api Key Counts</span>
          <p className="text-gray-900 mt-1 truncate">{app.apiCounts}</p>
        </div>
        <div className="min-w-0">
          <span className="text-gray-500 text-xs uppercase font-semibold block">Usage (Last 24H)</span>
          <p className="text-gray-900 mt-1">{app.usage}</p>
        </div>
        <div className="col-span-1 min-w-0">
          <span className="text-gray-500 text-xs uppercase font-semibold block">Created Date</span>
          <p className="text-gray-900 mt-1 break-all">{app.createdAt}</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-2 pt-2 border-t-2 border-gray-100">
        <button
          onClick={handleEdit}
          className="flex-1 min-w-[100px] flex items-center justify-center gap-2 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
        >
          <Edit2 className="w-4 h-4 shrink-0" />
          <span className="truncate">Edit</span>
        </button>
        {status === 'enabled' ? (
          <button
            onClick={handleSuspend}
            className="flex-1 min-w-[100px] flex items-center justify-center gap-2 px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium"
          >
            <Ban className="w-4 h-4 shrink-0" />
            <span className="truncate">Suspend</span>
          </button>
        ) : (
          <button
            onClick={handleActivate}
            className="flex-1 min-w-[100px] flex items-center justify-center gap-2 px-3 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors text-sm font-medium"
          >
            <CheckCircle className="w-4 h-4 shrink-0" />
            <span className="truncate">Activate</span>
          </button>
        )}
        <button
          onClick={handleLock}
          className="px-3 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors shrink-0"
          title="Lock"
        >
          <Lock className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default AppCard;