import type { Subscription } from '@/types/types';
import React from 'react';

interface subscriptionProps {
    subscription: Subscription;
}

const SubscriptionsCard = ({subscription}: subscriptionProps) => {
  return (
    <div className="p-5 space-y-3 bg-white border-t-2 shadow-md rounded-md">
        <div className="flex items-start justify-between">
            <div> 
            <p className="font-medium text-gray-900">
                {subscription.customer}
            </p>
            <p className="text-sm text-gray-600 mt-1">
                {subscription.plan}
            </p>
            </div>
        </div>
        <span
          className={`inline-flex px-3 py-1 text-xs font-medium rounded-full whitespace-nowrap shrink-0 ${
            subscription.status === 'Active'
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
          }`}
        >
          {subscription.status}
        </span>
        <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">{subscription.date}</p>
            <p className="font-semibold text-xl text-gray-900">
            {subscription.amount}
            </p>
        </div>
    </div>
  )
}

export default SubscriptionsCard