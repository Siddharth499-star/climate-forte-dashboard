// components/BillingHistory.tsx
import React from 'react';
import { Download } from 'lucide-react';

interface Invoice {
  id: string;
  date: string;
  invoiceId: string;
  amount: string;
}

const invoices: Invoice[] = [
  { id: '1', date: '09/11/2024', invoiceId: '8020302013', amount: '$99.00' },
  { id: '2', date: '09/11/2024', invoiceId: '8020302011', amount: '$19.50' },
  { id: '3', date: '09/10/2024', invoiceId: '8020302012', amount: '$39.00' },
];

const BillingHistory: React.FC = () => {

  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
      <h2 className="text-lg font-semibold mb-6 text-gray-800">Billing History</h2>
      
      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Invoice ID</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Amount</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Download</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="py-4 px-4 text-sm text-gray-800">{invoice.date}</td>
                <td className="py-4 px-4 text-sm text-gray-800">{invoice.invoiceId}</td>
                <td className="py-4 px-4 text-sm font-medium text-gray-900">{invoice.amount}</td>
                <td className="py-4 px-4">
                  <button
                    className="text-gray-600 hover:text-blue-600 transition-colors"
                    aria-label="Download invoice"
                  >
                    <Download size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        {invoices.map((invoice) => (
          <div key={invoice.id} className="bg-gray-50 rounded-lg p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold text-gray-500 uppercase">Date</span>
              <span className="text-sm text-gray-800">{invoice.date}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold text-gray-500 uppercase">Invoice ID</span>
              <span className="text-sm text-gray-800">{invoice.invoiceId}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold text-gray-500 uppercase">Amount</span>
              <span className="text-sm font-medium text-gray-900">{invoice.amount}</span>
            </div>
            <button
              className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 text-sm font-medium"
            >
              <Download size={18} />
              Download Invoice
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BillingHistory;