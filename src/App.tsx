import React, { useState, useEffect } from 'react';
import { Wallet, AlertCircle } from 'lucide-react';
import { TransactionTable } from './components/TransactionTable';
import { SearchBar } from './components/SearchBar';
import { Pagination } from './components/Pagination';
import { Transaction, TransactionResponse, ApiError } from './types/transaction';
import { apiService } from './services/api';

function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [totalTransactions, setTotalTransactions] = useState(0);

  const fetchTransactions = async (page: number, query: string = '') => {
    setLoading(true);
    setError(null);
    
    try {
      let response: TransactionResponse;
      
      if (query.trim()) {
        response = await apiService.searchTransactions(query, page);
      } else {
        response = await apiService.getTransactions(page);
      }
      
      setTransactions(response.data);
      
      if (response.pagination) {
        setTotalPages(response.pagination.total_pages);
        setTotalTransactions(response.pagination.total);
      }
    } catch (err) {
      if (err instanceof ApiError) {
        setError(`Failed to load transactions: ${err.message}`);
      } else {
        setError('An unexpected error occurred');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Get page from URL params
    const urlParams = new URLSearchParams(window.location.search);
    const pageParam = urlParams.get('p');
    const page = pageParam ? parseInt(pageParam, 10) : 1;
    
    setCurrentPage(page);
    fetchTransactions(page, searchQuery);
  }, []);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    
    // Update URL with page parameter
    const url = new URL(window.location.href);
    if (page === 1) {
      url.searchParams.delete('p');
    } else {
      url.searchParams.set('p', page.toString());
    }
    window.history.pushState({}, '', url.toString());
    
    fetchTransactions(page, searchQuery);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
    
    // Update URL
    const url = new URL(window.location.href);
    url.searchParams.delete('p');
    window.history.pushState({}, '', url.toString());
    
    fetchTransactions(1, query);
  };

  const clearError = () => setError(null);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <div className="bg-blue-600 p-3 rounded-lg mr-4">
              <Wallet className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Transaction Dashboard</h1>
              <p className="text-gray-600">Monitor your YaYa Wallet transactions</p>
            </div>
          </div>

          {/* Stats and Search */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 px-4 py-3">
              <p className="text-sm text-gray-500">Total Transactions</p>
              <p className="text-2xl font-semibold text-gray-900">
                {loading ? '...' : totalTransactions.toLocaleString()}
              </p>
            </div>
            
            <SearchBar 
              onSearch={handleSearch}
              placeholder="Search by ID, sender, receiver, or cause..."
            />
          </div>

          {searchQuery && (
            <div className="mb-4">
              <p className="text-sm text-gray-600">
                Search results for: <span className="font-medium">"{searchQuery}"</span>
                <button
                  onClick={() => handleSearch('')}
                  className="ml-2 text-blue-600 hover:text-blue-800 text-sm underline"
                >
                  Clear search
                </button>
              </p>
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center">
              <AlertCircle className="w-5 h-5 text-red-500 mr-3" />
              <div className="flex-1">
                <p className="text-red-800">{error}</p>
              </div>
              <button
                onClick={clearError}
                className="text-red-500 hover:text-red-700 ml-4"
              >
                ×
              </button>
            </div>
          </div>
        )}

        {/* Transaction Table */}
        <TransactionTable 
          transactions={transactions} 
          loading={loading}
          currentUser="current_user"
        />

        {/* Pagination */}
        {!loading && totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}

        {/* Demo Notice */}
        <div className="mt-8 bg-amber-50 border border-amber-200 rounded-lg p-4">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <div className="w-2 h-2 bg-amber-400 rounded-full mt-2"></div>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-amber-800">Demo Mode Active</h3>
              <p className="text-sm text-amber-700 mt-1">
                This dashboard is currently using mock data for demonstration purposes. 
                The application is designed to seamlessly switch between mock data and real API calls. 
                Set <code className="bg-amber-100 px-1 rounded">VITE_USE_MOCK_DATA=false</code> in your environment 
                to attempt real API calls to YaYa Wallet endpoints.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;