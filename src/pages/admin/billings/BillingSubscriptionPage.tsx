import PaginationButtons from '@/components/Pagination';
import { DataTable } from '@/components/Tabel';
import type { Column, Subscription } from '@/types/types';
import { DollarSign, Users, CreditCard } from 'lucide-react';
import { useState } from 'react';
import SubscriptionsCard from './SubscriptionsCard';

interface statsProps {
    title: string;
    value: string;
    icon: any;
    iconBgColor: string;
}

const StatsCard = ({ title, value, icon: Icon, iconBgColor }: statsProps) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-gray-600">{title}</h3>
        <div className={`p-2 rounded-lg ${iconBgColor}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <p className="text-3xl font-bold text-gray-900">{value}</p>
    </div>
  );
};

const BillingSubscription = () => {
  
    const mockData = [
        {
            customer: 'admin@climater.com',
            plan: 'Climate App',
            status: 'Active',
            date: '13/05/2023 03:01',
            amount: '$1,200'
        },
        {
            customer: 'admin7@gmail.com',
            plan: 'Climate Forte 9.1.5',
            status: 'Disabled',
            date: '13/05/2023 03:30',
            amount: '$4,500'
        },
        {
            customer: 'admin122@gmail.com',
            plan: 'Wercic Word Launhing App',
            status: 'Active',
            date: '13/05/2022 07:20',
            amount: '$4,500'
        },
        {
            customer: 'jauh800@gmail.com',
            plan: 'Climate Fuser API',
            status: 'Active',
            date: '19/05/2022 05:29',
            amount: '$1,200'
        }
    ];

    const susbscriptionColumns: Column<Subscription>[] = [
        { key: 'customer', header: 'Customer' },
        { key: 'plan', header: 'Plan' },
        { 
          key: 'status', 
          header: 'Change Type',
          render: ({ status }) => (
            <span
              className={`inline-flex px-3 py-1 text-xs font-medium rounded-full whitespace-nowrap shrink-0 ${
                status === 'Active'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {status}
            </span>
          ),
         },
        { key: 'date', header: 'Date' },
        { key: 'amount', header: 'Amount' },
    ];

    const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className="min-h-screen md:p-7">
      <div className="max-w-7xl mx-auto">
        {/* Page Title */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-4xl font-bold text-gray-900">
            Billing & Subscriptions
          </h1>
        </div>

        {/* Page Heading */}
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Subscriptions & Billing Administration
        </h2>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6">
          <StatsCard
            title="Total Revenue (YTD)"
            value="$1.2M"
            icon={DollarSign}
            iconBgColor="bg-blue-100 text-blue-600"
          />
          <StatsCard
            title="Active Subscriptions"
            value="11,500"
            icon={Users}
            iconBgColor="bg-green-100 text-green-600"
          />
          <StatsCard
            title="Pending Credits"
            value="$4,500"
            icon={CreditCard}
            iconBgColor="bg-yellow-100 text-yellow-600"
          />
        </div>

        {/* Action Buttons */}
         <div className="flex flex-wrap gap-3 mb-6">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
             Issue Credit/Discount
            </button>
            <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
             Export Billing Reports
            </button>
        </div>

        {/* Subscription Table */}
        <div className="hidden lg:block">
            <DataTable<Subscription> data={mockData} columns={susbscriptionColumns} />
        </div>
        
        <div className="lg:hidden flex flex-col gap-2">
            {mockData.map((subscription, index) => (
                <SubscriptionsCard key={index} subscription={subscription} />
            ))}
        </div>

        <PaginationButtons
            currentPage={currentPage}
            totalPages={2}
            onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
};

export default BillingSubscription;