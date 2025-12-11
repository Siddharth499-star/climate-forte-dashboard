// components/PaymentMethods.tsx
import React from 'react';
import { CreditCard } from 'lucide-react';

const PaymentMethods: React.FC = () => {

  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
      <h2 className="text-lg font-semibold mb-6 text-gray-800">Payment Methods</h2>
      
      <div className="bg-linear-to-br from-blue-400 to-blue-600 rounded-lg p-5 mb-6 text-white shadow-md">
        <div className="flex items-start justify-between mb-4">
          <CreditCard size={32} className="opacity-90" />
          <div className="text-xs font-medium opacity-80">VISA</div>
        </div>
        <div className="mt-6">
          <p className="text-sm opacity-90 mb-1">Card Number</p>
          <p className="text-lg font-semibold tracking-wider">•••• •••• •••• 1234</p>
        </div>
        <div className="mt-4">
          <p className="text-xs opacity-75">Visa ending in 1234</p>
        </div>
      </div>

      <button
        className="w-full bg-gray-900 text-white py-3 rounded-lg hover:bg-gray-800 transition-colors font-medium text-sm"
      >
        Add Payment Method
      </button>
    </div>
  );
};

export default PaymentMethods;