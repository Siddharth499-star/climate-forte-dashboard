import { useState } from 'react'
import './App.css';

import { Navigate, Route, Routes } from 'react-router';
import DashboardLayout from './layouts/DashboardLayout';
//import Dashboard from './components/Dashboard'
import LoginPage from './pages/auth/LoginPage';
import SignupPage from './pages/auth/SignupPage';
import AuthLayout from './layouts/AuthLayout';

import ApplicationTab from './pages/user/application/ApplicationPage';
import AppAnalytics from './pages/user/application/AppAnalytics';
import BillingTab from './pages/user/billing/BillingTab';
import DashboardHome from './pages/user/UserDashboardHome';
import SettingsPage from './pages/user/settings/SettingsPage';
import UserSidebar from './pages/user/UserSidebar';

import AdminSidebar from './pages/admin/AdminSidebar';
import UsersManagementPage from './pages/admin/userManagement/UserManagementPage';
import AppManagementPage from './pages/admin/appManagement/AppManagement';
import KeyManagementPage from './pages/admin/keyManagement/KeyManagementPage';
import BillingSubscription from './pages/admin/billings/BillingSubscriptionPage';
import PlatformSettings from './pages/admin/platform/PlatformSettings';
import GlobalAnalytics from './pages/admin/analytics/GlobalAnalytics';
import AuthSuccess from './pages/auth/AuthSuccess';
import UserProfile from './pages/user/UserProfile';

function App() {

  return (
    <>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path='/' element={<Navigate to = '/login' />} />
          <Route path='/login' element={<LoginPage />} />
          <Route path='/register' element={<SignupPage />} />
        </Route>

        <Route element={<DashboardLayout SidebarComponent={UserSidebar} />}> 
          <Route path='/dashboard' element={<DashboardHome />} /> 
          <Route path='/auth/success' element={<AuthSuccess />} />
          <Route path='/user/profile' element={<UserProfile />} />
          <Route path='/applications' element={<ApplicationTab />} /> 
          <Route path='/applications/analytics' element={<AppAnalytics />} />
          <Route path='/billing' element={<BillingTab />} />
          <Route path='/settings' element={<SettingsPage />} />
        </Route>

        <Route element={<DashboardLayout SidebarComponent={AdminSidebar} />}> 
          <Route path='/admin/global-analytics' element={<GlobalAnalytics />} />
          <Route path='/admin/users-management' element={<UsersManagementPage />} />
          <Route path='/admin/apps-management' element={<AppManagementPage />} />
          <Route path='/admin/key-management' element={<KeyManagementPage />} />
          <Route path='/admin/billing-subscriptions' element={<BillingSubscription />} />
          <Route path='/admin/platform-settings' element={<PlatformSettings />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
