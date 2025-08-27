import { Transaction, TransactionResponse, ApiError } from '../types/transaction';
import { generateMockTransactions } from './mockData';

const API_BASE_URL = '/api';
const API_KEY = import.meta.env.VITE_YAYA_API_KEY || 'key-test_13817e87-33a9-4756-82e0-e6ac74be5f77';
const API_SECRET = import.meta.env.VITE_YAYA_API_SECRET || 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJhcGlfa2V5Ijoia2V5LXRlc3RfMTM4MTdlODctMzNhOS00NzU2LTgyZTAtZTZhYzc0YmU1Zjc3Iiwic2VjcmV0IjoiY2E5ZjJhMGM5ZGI1ZmRjZWUxMTlhNjNiMzNkMzVlMWQ4YTVkNGZiYyJ9.HesEEFWkY55B8JhxSJT4VPJTXZ-4a18wWDRacTcimNw';

// Configuration for demo mode
const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA !== 'false';

class ApiService {
  private mockTransactions: Transaction[] = [];
  private readonly itemsPerPage = 10;

  constructor() {
    // Initialize mock data
    this.mockTransactions = generateMockTransactions(50);
  }

  private async makeRequest(url: string, options: RequestInit = {}): Promise<any> {
    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${API_SECRET}`,
          'X-API-Key': API_KEY,
          ...options.headers,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new ApiError(`API Error: ${response.status} - ${errorText}`, response.status);
      }

      return await response.json();
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError('Network error occurred', 0);
    }
  }

  private getMockTransactions(page: number = 1, query: string = ''): TransactionResponse {
    let filteredTransactions = this.mockTransactions;

    // Apply search filter if query is provided
    if (query.trim()) {
      const searchQuery = query.toLowerCase();
      filteredTransactions = this.mockTransactions.filter(transaction =>
        transaction.id.toLowerCase().includes(searchQuery) ||
        transaction.sender.toLowerCase().includes(searchQuery) ||
        transaction.receiver.toLowerCase().includes(searchQuery) ||
        transaction.cause.toLowerCase().includes(searchQuery)
      );
    }

    // Calculate pagination
    const total = filteredTransactions.length;
    const totalPages = Math.ceil(total / this.itemsPerPage);
    const startIndex = (page - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    const paginatedTransactions = filteredTransactions.slice(startIndex, endIndex);

    return {
      data: paginatedTransactions,
      pagination: {
        current_page: page,
        total_pages: totalPages,
        per_page: this.itemsPerPage,
        total: total
      }
    };
  }

  async getTransactions(page: number = 1): Promise<TransactionResponse> {
    // Use mock data if enabled or if API fails
    if (USE_MOCK_DATA) {
      console.log('Using mock data for demonstration');
      return this.getMockTransactions(page);
    }

    const url = `${API_BASE_URL}/transaction/find-by-user?page=${page}`;
    
    try {
      const response = await this.makeRequest(url);
      
      // Transform the API response to match our expected format
      return {
        data: response.data || response,
        pagination: response.pagination || {
          current_page: page,
          total_pages: Math.ceil((response.total || response.length || 0) / 10),
          per_page: 10,
          total: response.total || response.length || 0
        }
      };
    } catch (error) {
      console.warn('API call failed, falling back to mock data:', error);
      return this.getMockTransactions(page);
    }
  }

  async searchTransactions(query: string, page: number = 1): Promise<TransactionResponse> {
    // Use mock data if enabled or if API fails
    if (USE_MOCK_DATA) {
      console.log('Using mock data for search demonstration');
      return this.getMockTransactions(page, query);
    }

    const url = `${API_BASE_URL}/transaction/search`;
    
    try {
      const response = await this.makeRequest(url, {
        method: 'POST',
        body: JSON.stringify({ 
          query: query,
          page: page 
        }),
      });
      
      // Transform the API response to match our expected format
      return {
        data: response.data || response,
        pagination: response.pagination || {
          current_page: page,
          total_pages: Math.ceil((response.total || response.length || 0) / 10),
          per_page: 10,
          total: response.total || response.length || 0
        }
      };
    } catch (error) {
      console.warn('API search failed, falling back to mock data:', error);
      return this.getMockTransactions(page, query);
    }
  }
}

export const apiService = new ApiService();