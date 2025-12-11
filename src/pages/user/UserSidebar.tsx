import type { NavItem } from "@/types/NavItems";
import {
  LayoutDashboard,
  AppWindow,
  Settings,
  CreditCard,
} from "lucide-react";
import React from 'react';

import { Link, useLocation } from "react-router";

const Sidebar = () => {

  const location = useLocation();

  const navItems: NavItem[] = [
    { name: "Dashboard", icon: LayoutDashboard, url: "/dashboard" },
    { name: "Applications", icon: AppWindow, url: "/applications" },
    { name: "Billing", icon: CreditCard, url: "/billing" },
    { name: "Settings", icon: Settings, url: "/settings" },
  ];

  return (
    <div className='hidden lg:block max-w-[300px] w-full min-h-screen p-5 bg-white'>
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