export interface Transaction {
  id: string;
  sender: string;
  receiver: string;
  amount: number;
  currency: string;
  cause: string;
  created_at: string;
  status?: string;
}

export interface TransactionResponse {
  data: Transaction[];
  pagination?: {
    current_page: number;
    total_pages: number;
    per_page: number;
    total: number;
  };
}

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}