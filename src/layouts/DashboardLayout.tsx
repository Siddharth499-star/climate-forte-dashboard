import { Outlet } from 'react-router';
import Header from '../components/Header';

export default function DashboardLayout({SidebarComponent}: {SidebarComponent: React.ComponentType}) {
  return (
    <div className="w-full min-h-screen bg-gray-100">
      <Header />

      <div className="w-full flex">
        <SidebarComponent />

        <div className="flex-1 p-5">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
