import type { LucideIcon } from "lucide-react";

export interface NavItem {
  name: string;
  icon: LucideIcon;
  url: string;
};

export interface Column<T> {
  key: keyof T;              // which field to show
  header: string;            // column title
  render?: (row: T) => React.ReactNode; 
};

export interface User {
  id: string;
  username: string;
  email: string;
  role: string;
  status: string;
  appsOwned: number;
  joinedDate: string;
};


export interface App {
  id: string;
  appName: string;
  owner: string;
  status: string;
  apiCounts: string;
  usage: number;
  createdAt: string;
};

export interface Key {
  id: string;
  application: string;
  user: string;
  permission: string;
  usage: number;
  status: string;
};

export interface Subscription {
  customer: string;
  plan: string;
  status: string;
  date: string;
  amount: string;
};