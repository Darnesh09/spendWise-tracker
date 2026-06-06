import { ArrowDownRight, ArrowUpRight, Wallet, CalendarDays } from 'lucide-react';
import { Transaction } from '../types';
import { formatCurrency, cn } from '../lib/utils';
import { isSameMonth } from 'date-fns';

interface StatsCardsProps {
  transactions: Transaction[];
  currentMonthDate: Date;
}

export function StatsCards({ transactions, currentMonthDate }: StatsCardsProps) {
  const totalIncome = transactions
    .filter(t => t.type === 'Income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'Expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const thisMonthExpenses = transactions
    .filter(t => t.type === 'Expense' && isSameMonth(new Date(t.date), currentMonthDate))
    .reduce((sum, t) => sum + t.amount, 0);

  const cards = [
    {
      title: 'Net Balance',
      amount: formatCurrency(balance),
      icon: <Wallet className="text-indigo-600 dark:text-indigo-400" size={20} />,
      bg: 'bg-indigo-100 dark:bg-indigo-500/10',
      trend: balance >= 0 ? 'positive' : 'negative'
    },
    {
      title: 'Total Income',
      amount: formatCurrency(totalIncome),
      icon: <ArrowUpRight className="text-emerald-600 dark:text-emerald-400" size={20} />,
      bg: 'bg-emerald-100 dark:bg-emerald-500/10',
    },
    {
      title: 'Total Expenses',
      amount: formatCurrency(totalExpense),
      icon: <ArrowDownRight className="text-rose-600 dark:text-rose-400" size={20} />,
      bg: 'bg-rose-100 dark:bg-rose-500/10',
    },
    {
      title: 'This Month\'s Expenses',
      amount: formatCurrency(thisMonthExpenses),
      icon: <CalendarDays className="text-amber-600 dark:text-amber-400" size={20} />,
      bg: 'bg-amber-100 dark:bg-amber-500/10',
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 flex-shrink-0">
      {cards.map((card, i) => (
        <div key={i} className="glass p-4 rounded-2xl flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-500 dark:text-slate-400 font-medium text-xs">{card.title}</h3>
            <div className={cn("p-1.5 rounded-lg", card.bg)}>
              {card.icon}
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {card.amount}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
