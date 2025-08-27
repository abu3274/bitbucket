import { Transaction } from '../types/transaction';

// Mock transaction data for demonstration purposes
export const mockTransactions: Transaction[] = [
  {
    id: "TXN-001-2024-001",
    sender: "abebe.@example.com",
    receiver: "current_user@yayawallet.com",
    amount: 1500.00,
    currency: "ETB",
    cause: "Payment for services",
    created_at: "2025-01-15T10:30:00Z",
    status: "completed"
  },
  {
    id: "TXN-001-2024-002",
    sender: "current_user@yayawallet.com",
    receiver: "alemu@example.com",
    amount: 750.50,
    currency: "ETB",
    cause: "Grocery shopping",
    created_at: "2025-01-15T14:22:00Z",
    status: "completed"
  },
  {
    id: "TXN-001-2024-003",
    sender: "current_user@yayawallet.com",
    receiver: "current_user@yayawallet.com",
    amount: 2000.00,
    currency: "ETB",
    cause: "Account top-up",
    created_at: "2025-01-16T09:15:00Z",
    status: "completed"
  },
  {
    id: "TXN-001-2024-004",
    sender: "merchant@store.com",
    receiver: "current_user@yayawallet.com",
    amount: 125.75,
    currency: "ETB",
    cause: "Refund for returned item",
    created_at: "2025-01-16T16:45:00Z",
    status: "completed"
  },
  {
    id: "TXN-001-2024-005",
    sender: "current_user@yayawallet.com",
    receiver: "utility@company.com",
    amount: 450.00,
    currency: "ETB",
    cause: "Electricity bill payment",
    created_at: "2024-01-17T11:30:00Z",
    status: "completed"
  },
  {
    id: "TXN-001-2024-006",
    sender: "salary@company.com",
    receiver: "current_user@yayawallet.com",
    amount: 15000.00,
    currency: "ETB",
    cause: "Monthly salary",
    created_at: "2025-01-18T08:00:00Z",
    status: "completed"
  },
  {
    id: "TXN-001-2024-007",
    sender: "current_user@yayawallet.com",
    receiver: "restaurant@food.com",
    amount: 85.25,
    currency: "ETB",
    cause: "Lunch payment",
    created_at: "2024-01-18T12:30:00Z",
    status: "completed"
  },
  {
    id: "TXN-001-2024-008",
    sender: "friend@example.com",
    receiver: "current_user@yayawallet.com",
    amount: 300.00,
    currency: "ETB",
    cause: "Shared dinner cost",
    created_at: "2024-01-19T19:15:00Z",
    status: "completed"
  },
  {
    id: "TXN-001-2024-009",
    sender: "current_user@yayawallet.com",
    receiver: "transport@bus.com",
    amount: 25.00,
    currency: "ETB",
    cause: "Bus fare",
    created_at: "2024-01-20T07:45:00Z",
    status: "completed"
  },
  {
    id: "TXN-001-2024-010",
    sender: "current_user@yayawallet.com",
    receiver: "current_user@yayawallet.com",
    amount: 5000.00,
    currency: "ETB",
    cause: "Bank transfer top-up",
    created_at: "2024-01-20T15:20:00Z",
    status: "completed"
  },
  {
    id: "TXN-001-2024-011",
    sender: "insurance@company.com",
    receiver: "current_user@yayawallet.com",
    amount: 2500.00,
    currency: "ETB",
    cause: "Insurance claim payout",
    created_at: "2025-01-21T10:00:00Z",
    status: "completed"
  },
  {
    id: "TXN-001-2024-012",
    sender: "current_user@yayawallet.com",
    receiver: "pharmacy@health.com",
    amount: 180.50,
    currency: "ETB",
    cause: "Medicine purchase",
    created_at: "2025-01-21T14:30:00Z",
    status: "completed"
  },
  {
    id: "TXN-001-2024-013",
    sender: "freelance@client.com",
    receiver: "current_user@yayawallet.com",
    amount: 3500.00,
    currency: "ETB",
    cause: "Freelance project payment",
    created_at: "2025-01-22T16:00:00Z",
    status: "completed"
  },
  {
    id: "TXN-001-2024-014",
    sender: "current_user@yayawallet.com",
    receiver: "subscription@service.com",
    amount: 99.99,
    currency: "ETB",
    cause: "Monthly subscription",
    created_at: "2025-01-23T09:30:00Z",
    status: "completed"
  },
  {
    id: "TXN-001-2024-015",
    sender: "bonus@company.com",
    receiver: "current_user@yayawallet.com",
    amount: 1000.00,
    currency: "ETB",
    cause: "Performance bonus",
    created_at: "2025-01-23T17:45:00Z",
    status: "completed"
  }
];

// Generate additional mock data for pagination testing
export const generateMockTransactions = (count: number = 100): Transaction[] => {
  const transactions: Transaction[] = [...mockTransactions];
  
  const senders = [
    "abebe@example.com", "alemu@example.com", "merchant@store.com",
    "salary@company.com", "friend@example.com", "insurance@company.com",
    "freelance@client.com", "bonus@company.com", "current_user@yayawallet.com"
  ];
  
  const receivers = [
    "current_user@yayawallet.com", "alemu@example.com", "utility@company.com",
    "restaurant@food.com", "transport@bus.com", "pharmacy@health.com",
    "subscription@service.com", "current_user@yayawallet.com"
  ];
  
  const causes = [
    "Payment for services", "Grocery shopping", "Account top-up", "Refund",
    "Bill payment", "Salary", "Lunch payment", "Shared cost", "Transport fare",
    "Medicine purchase", "Subscription", "Bonus", "Transfer"
  ];
  
  for (let i = mockTransactions.length; i < count; i++) {
    const sender = senders[Math.floor(Math.random() * senders.length)];
    const receiver = receivers[Math.floor(Math.random() * receivers.length)];
    const amount = Math.floor(Math.random() * 5000) + 10;
    const cause = causes[Math.floor(Math.random() * causes.length)];
    
    // Create some top-up transactions (same sender/receiver)
    const isTopUp = Math.random() < 0.1;
    const finalSender = isTopUp ? "current_user@yayawallet.com" : sender;
    const finalReceiver = isTopUp ? "current_user@yayawallet.com" : receiver;
    const finalCause = isTopUp ? "Account top-up" : cause;
    
    transactions.push({
      id: `TXN-001-2024-${String(i + 1).padStart(3, '0')}`,
      sender: finalSender,
      receiver: finalReceiver,
      amount: amount,
      currency: "ETB",
      cause: finalCause,
      created_at: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      status: "completed"
    });
  }
  
  return transactions.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
};