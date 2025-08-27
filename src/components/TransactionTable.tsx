import React from 'react';
import { Transaction } from '../types/transaction';
import { ArrowDownLeft, ArrowUpRight, RefreshCw } from 'lucide-react';

interface TransactionTableProps {
  transactions: Transaction[];
  loading?: boolean;
  currentUser?: string;
}

export const TransactionTable: React.FC<TransactionTableProps> = ({
  transactions,
  loading = false,
  currentUser = 'current_user'
}) => {
  const getTransactionType = (transaction: Transaction) => {
    if (transaction.sender === transaction.receiver) {
      return 'topup';
    }
    return transaction.receiver === currentUser ? 'incoming' : 'outgoing';
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'incoming':
        return <ArrowDownLeft className="w-4 h-4 text-green-600" />;
      case 'outgoing':
        return <ArrowUpRight className="w-4 h-4 text-red-600" />;
      case 'topup':
        return <RefreshCw className="w-4 h-4 text-blue-600" />;
      default:
        return null;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'incoming':
        return 'bg-green-50 border-l-green-500';
      case 'outgoing':
        return 'bg-red-50 border-l-red-500';
      case 'topup':
        return 'bg-blue-50 border-l-blue-500';
      default:
        return 'bg-gray-50 border-l-gray-500';
    }
  };

  const formatAmount = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-500">Loading transactions...</p>
        </div>
      </div>
    );
  }

  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
        <p className="text-gray-500">No transactions found.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      {/* Desktop Table View */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Transaction ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Sender
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Receiver
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Amount
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Cause
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {transactions.map((transaction) => {
              const type = getTransactionType(transaction);
              return (
                <tr key={transaction.id} className={`hover:bg-gray-50 transition-colors border-l-4 ${getTypeColor(type)}`}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getTypeIcon(type)}
                      <span className={`ml-2 text-sm font-medium capitalize ${
                        type === 'incoming' ? 'text-green-600' : 
                        type === 'outgoing' ? 'text-red-600' : 'text-blue-600'
                      }`}>
                        {type}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">
                    {transaction.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {transaction.sender}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {transaction.receiver}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                    {formatAmount(transaction.amount, transaction.currency)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {transaction.cause}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDate(transaction.created_at)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="lg:hidden">
        {transactions.map((transaction) => {
          const type = getTransactionType(transaction);
          return (
            <div
              key={transaction.id}
              className={`border-l-4 ${getTypeColor(type)} p-4 border-b border-gray-200 last:border-b-0`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  {getTypeIcon(type)}
                  <span className={`ml-2 text-sm font-medium capitalize ${
                    type === 'incoming' ? 'text-green-600' : 
                    type === 'outgoing' ? 'text-red-600' : 'text-blue-600'
                  }`}>
                    {type}
                  </span>
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {formatAmount(transaction.amount, transaction.currency)}
                </span>
              </div>
              
              <div className="space-y-1">
                <p className="text-xs text-gray-500 font-mono">{transaction.id}</p>
                <p className="text-sm text-gray-900">
                  <span className="font-medium">From:</span> {transaction.sender}
                </p>
                <p className="text-sm text-gray-900">
                  <span className="font-medium">To:</span> {transaction.receiver}
                </p>
                <p className="text-sm text-gray-500">
                  <span className="font-medium">Cause:</span> {transaction.cause}
                </p>
                <p className="text-xs text-gray-400">
                  {formatDate(transaction.created_at)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};