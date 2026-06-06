import { Transaction } from './types';

export const initialTransactions: Transaction[] = [
  {
    id: 't1',
    title: 'Acme Corp Salary',
    amount: 5200,
    type: 'Income',
    category: 'Salary',
    date: '2026-06-01',
    paymentMethod: 'Bank Transfer',
    note: 'June payroll'
  },
  {
    id: 't2',
    title: 'Downtown Apartment Rent',
    amount: 1800,
    type: 'Expense',
    category: 'Housing',
    date: '2026-06-02',
    paymentMethod: 'Bank Transfer'
  },
  {
    id: 't3',
    title: 'Whole Foods Market',
    amount: 145.50,
    type: 'Expense',
    category: 'Groceries',
    date: '2026-06-04',
    paymentMethod: 'Credit Card',
    note: 'Weekly groceries'
  },
  {
    id: 't4',
    title: 'Electric Utility',
    amount: 85.20,
    type: 'Expense',
    category: 'Utilities',
    date: '2026-06-05',
    paymentMethod: 'Credit Card'
  },
  {
    id: 't5',
    title: 'Freelance Design Work',
    amount: 850,
    type: 'Income',
    category: 'Freelance',
    date: '2026-06-06',
    paymentMethod: 'Bank Transfer',
    note: 'Logo design for startup'
  },
  {
    id: 't6',
    title: 'Acme Corp Salary',
    amount: 5200,
    type: 'Income',
    category: 'Salary',
    date: '2026-05-01',
    paymentMethod: 'Bank Transfer',
    note: 'May payroll'
  },
  {
    id: 't7',
    title: 'Downtown Apartment Rent',
    amount: 1800,
    type: 'Expense',
    category: 'Housing',
    date: '2026-05-02',
    paymentMethod: 'Bank Transfer'
  },
  {
    id: 't8',
    title: 'Trader Joe\'s',
    amount: 110.30,
    type: 'Expense',
    category: 'Groceries',
    date: '2026-05-10',
    paymentMethod: 'Credit Card'
  },
  {
    id: 't9',
    title: 'Bistro Dining',
    amount: 75.00,
    type: 'Expense',
    category: 'Dining Out',
    date: '2026-05-15',
    paymentMethod: 'Credit Card',
    note: 'Dinner with friends'
  },
  {
    id: 't10',
    title: 'Internet Bill',
    amount: 60.00,
    type: 'Expense',
    category: 'Utilities',
    date: '2026-05-18',
    paymentMethod: 'Debit Card'
  }
];

export const CATEGORIES = [
  'Housing',
  'Food',
  'Groceries',
  'Dining Out',
  'Transport',
  'Entertainment',
  'Utilities',
  'Salary',
  'Freelance',
  'Investments',
  'Other'
];
