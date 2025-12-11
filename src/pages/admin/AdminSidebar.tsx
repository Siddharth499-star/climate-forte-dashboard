import React from 'react';
import type { NavItem } from "@/types/types";
import {
  LayoutDashboard,
  AppWindow,
  Settings,
  CreditCard,
  KeyIcon,
  Users,
} from "lucide-react";


import { Link, useLocation } from "react-router";

const Sidebar = () => {

  const location = useLocation();

  const navItems: NavItem[] = [
    { name: "Global Analytics", icon: LayoutDashboard, url: "/admin/global-analytics" },
    { name: "User Management", icon: Users, url: "/admin/users-management" },
    { name: "App Management", icon: AppWindow, url: "/admin/apps-management" },
    { name: "Key Management", icon: KeyIcon, url: "/admin/key-management" },
    { name: "Billing & Subscriptions", icon: CreditCard, url: "/admin/billing-subscriptions" },
    { name: "Platform Settings", icon: Settings, url: "/admin/platform-settings" },
  ];

  return (
    <div className='hidden xl:block max-w-[300px] w-full min-h-screen p-5 bg-white'>
        <div className='flex flex-col gap-3'>
            {navItems.map((item) => (
              <Link to={item.url} key={item.name} className={`flex items-center gap-2 hover:text-blue-500 p-2 
              rounded-md cursor-pointer transition ${location.pathname === item.url ? "bg-blue-100 text-blue-500" : "text-gray-800"}`}>
                <item.icon size={20} />
                <p>{item.name}</p>
              </Link>
            ))}
        </div>
    </div>
  )
}

export default Sidebar