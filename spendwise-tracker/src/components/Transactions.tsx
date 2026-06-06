import { useState, useMemo } from 'react';
import { Transaction } from '../types';
import { CATEGORIES } from '../mockData';
import { formatCurrency, cn } from '../lib/utils';
import { format, parseISO } from 'date-fns';
import { Search, Filter, Download, Pencil, Trash2, Plus } from 'lucide-react';

interface TransactionsProps {
  transactions: Transaction[];
  onEdit: (t: Transaction) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
}

export function Transactions({ transactions, onEdit, onDelete, onAdd }: TransactionsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('All');
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [filterMonth, setFilterMonth] = useState<string>(format(new Date(), 'yyyy-MM'));

  // Generate available months for filter
  const availableMonths = useMemo(() => {
    const months = new Set<string>();
    transactions.forEach(t => {
      months.add(t.date.substring(0, 7)); // YYYY-MM
    });
    // Ensure current month is there
    months.add(format(new Date(), 'yyyy-MM'));
    return Array.from(months).sort().reverse();
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const matchesSearch = t.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === 'All' || t.type === filterType;
      const matchesCategory = filterCategory === 'All' || t.category === filterCategory;
      const matchesMonth = filterMonth === 'All' || t.date.startsWith(filterMonth);
      return matchesSearch && matchesType && matchesCategory && matchesMonth;
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions, searchTerm, filterType, filterCategory, filterMonth]);

  const generateCSV = () => {
    if (filteredTransactions.length === 0) {
      alert("No transaction data available to export for the selected filters.");
      return;
    }

    const headers = ['Date', 'Title', 'Type', 'Category', 'Amount', 'Payment Method', 'Note'];
    const csvContent = [
      headers.join(','),
      ...filteredTransactions.map(t => [
        t.date,
        `"${t.title.replace(/"/g, '""')}"`,
        t.type,
        `"${t.category}"`,
        t.amount,
        `"${t.paymentMethod}"`,
        `"${(t.note || '').replace(/"/g, '""')}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    
    // Format filename like spendwise_report_2026-06.csv
    const monthStr = filterMonth === 'All' ? 'all_time' : filterMonth;
    link.setAttribute('download', `spendwise_report_${monthStr}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="glass flex flex-col rounded-2xl overflow-hidden h-full">
      <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40">
        <div className="flex items-center gap-4">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Transaction History</h3>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={generateCSV}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-bold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
          >
            <Download size={14} />
            <span className="hidden sm:inline">Export</span>
          </button>
          <button 
            onClick={onAdd}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-bold bg-indigo-600 text-white rounded hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-500/20"
          >
            <Plus size={14} />
            <span className="hidden sm:inline">Add New</span>
          </button>
        </div>
      </div>

      <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" size={14} />
          <input 
            type="text" 
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-8 pr-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all"
          />
        </div>
        
        <select 
          value={filterMonth}
          onChange={(e) => setFilterMonth(e.target.value)}
          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all outline-none cursor-pointer"
        >
          <option value="All">All Months</option>
          {availableMonths.map(m => (
            <option key={m} value={m}>{format(parseISO(`${m}-01`), 'MMMM yyyy')}</option>
          ))}
        </select>

        <select 
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all cursor-pointer"
        >
          <option value="All">All Types</option>
          <option value="Income">Income</option>
          <option value="Expense">Expense</option>
        </select>

        <select 
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all cursor-pointer"
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto flex-1 scrollbar-hide bg-white dark:bg-slate-950/20">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead className="bg-slate-50 dark:bg-slate-900/30 sticky top-0 z-10">
            <tr className="text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-200 dark:border-slate-800">
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Transaction</th>
              <th className="px-6 py-3">Category</th>
              <th className="px-6 py-3 text-right">Amount</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-3 whitespace-nowrap text-xs text-slate-500 dark:text-slate-400">
                    {format(parseISO(t.date), 'MMM d, yyyy')}
                  </td>
                  <td className="px-6 py-3">
                    <div className="font-medium text-sm text-slate-900 dark:text-slate-200">{t.title}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{t.paymentMethod}</div>
                  </td>
                  <td className="px-6 py-3">
                    <span className={cn(
                      "inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium",
                      t.type === 'Income' ? "bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-500" : "bg-indigo-100 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-500"
                    )}>
                      {t.category}
                    </span>
                  </td>
                  <td className="px-6 py-3 whitespace-nowrap text-right font-medium text-sm">
                    <span className={cn(t.type === 'Income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-800 dark:text-rose-400')}>
                      {t.type === 'Income' ? '+' : '-'}{formatCurrency(t.amount)}
                    </span>
                  </td>
                  <td className="px-6 py-3 whitespace-nowrap text-right text-sm">
                    <div className="flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => onEdit(t)}
                        className="p-1 text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-white transition-colors"
                      >
                        <Pencil size={14} />
                      </button>
                      <button 
                        onClick={() => {
                          if(confirm('Are you sure you want to delete this transaction?')) {
                            onDelete(t.id);
                          }
                        }}
                        className="p-1 text-slate-400 dark:text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-slate-500 text-sm">
                  <div className="flex flex-col items-center justify-center">
                    <Filter className="w-8 h-8 opacity-20 mb-3" />
                    <p className="font-semibold text-slate-600 dark:text-slate-400">No transactions found</p>
                    <p className="text-[10px] mt-1 text-slate-500">Try adjusting your filters or add a new transaction.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
