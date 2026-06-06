export type TransactionType = 'Income' | 'Expense';

export type PaymentMethod = 'Cash' | 'Credit Card' | 'Debit Card' | 'Bank Transfer';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string; // ISO date string YYYY-MM-DD
  paymentMethod: PaymentMethod;
  note?: string;
}

export type ViewState = 'Dashboard' | 'Transactions' | 'Analytics';
