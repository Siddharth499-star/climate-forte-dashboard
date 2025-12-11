// Billing.tsx
import React from 'react';
import CurrentPlan from './CurrentPlan';
import UsageBasedCost from './UsageBasedCost';
import QuotaLimits from './QuotaLimt';
import BillingHistory from './BillingHistory';
import PaymentMethods from './PaymentMethod';

const Billing: React.FC = () => {
  return (
    <div className="min-h-screen md:p-5">
      <h1 className="text-3xl md:text-4xl font-bold mb-6 md:mb-8 text-gray-800">Billing</h1>
     
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
        <CurrentPlan />
        <UsageBasedCost />
        <QuotaLimits />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        <div className="lg:col-span-2">
          <BillingHistory />
        </div>
        <div className="lg:col-span-1">
          <PaymentMethods />
        </div>
      </div>
    </div>
  );
};

export default Billing;