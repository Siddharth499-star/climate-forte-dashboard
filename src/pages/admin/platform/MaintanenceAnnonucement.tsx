import React from 'react';

type Props = {
  maintenanceText: string;
  setMaintenanceText: (v: string) => void;
  maintenanceDate: string;
  setMaintenanceDate: (v: string) => void;
};

const MaintenanceAnnouncements: React.FC<Props> = ({
  maintenanceText,
  setMaintenanceText,
  maintenanceDate,
  setMaintenanceDate,
}) => {
  return (
    <div className="bg-white rounded-lg p-5 shadow-sm border">
      <div className="flex items-center gap-3 mb-3">
        <div className="rounded-full bg-blue-100 text-blue-700 w-8 h-8 flex items-center justify-center font-semibold">
          4
        </div>
        <h2 className="text-lg font-medium">Maintenance Announcements</h2>
      </div>

      <label htmlFor="maintenance-announcement" className="block text-sm text-gray-600 mb-2">
        Maintenance Announcement
      </label>
      <textarea
        id="maintenance-announcement"
        value={maintenanceText}
        onChange={(e) => setMaintenanceText(e.target.value)}
        className="w-full p-3 border rounded-md h-28 mb-3"
      />

      <label htmlFor="schedule-maintenance" className="block text-sm text-gray-600 mb-2">
        Schedule Maintenance
      </label>
      <input
        id="schedule-maintenance"
        type="date"
        value={maintenanceDate}
        onChange={(e) => setMaintenanceDate(e.target.value)}
        className="w-full p-2 border rounded-md"
      />
    </div>
  );
};

export default MaintenanceAnnouncements;