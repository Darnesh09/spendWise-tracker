import { Transaction } from '../types';
import { StatsCards } from './StatsCards';
import { formatCurrency, cn } from '../lib/utils';
import { format, parseISO } from 'date-fns';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

interface DashboardProps {
  transactions: Transaction[];
  onViewAllTransactions: () => void;
}

export function Dashboard({ transactions, onViewAllTransactions }: DashboardProps) {
  const currentMonthDate = new Date();
  
  // Sort transactions by date descending
  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <StatsCards transactions={transactions} currentMonthDate={currentMonthDate} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Simple visual category breakdown of this month's expenses */}
        <div className="glass rounded-2xl p-5 flex flex-col h-full">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-6">Current Month Expenses</h3>
          
          {(() => {
            const currentMonthTransactions = transactions.filter(t => t.type === 'Expense' && t.date.startsWith(format(currentMonthDate, 'yyyy-MM')));
            
            if (currentMonthTransactions.length === 0) {
              return <div className="flex-1 flex items-center justify-center text-slate-500 text-sm">No expenses this month</div>;
            }

            const total = currentMonthTransactions.reduce((sum, t) => sum + t.amount, 0);
            
            // Group by category
            const categorySums: Record<string, number> = {};
            currentMonthTransactions.forEach(t => {
              categorySums[t.category] = (categorySums[t.category] || 0) + t.amount;
            });

            // Sort by amount
            const sortedCategories = Object.entries(categorySums)
              .sort(([,a], [,b]) => b - a)
              .slice(0, 5);

            const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#f43f5e', '#0ea5e9'];
            const data = sortedCategories.map(([name, value]) => ({ name, value }));

            return (
              <div className="flex-1 flex flex-col items-center justify-center -mt-2">
                <div className="h-44 w-full max-w-[200px] relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={85}
                        paddingAngle={4}
                        dataKey="value"
                        stroke="none"
                      >
                        {data.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value: number) => formatCurrency(value)}
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                     <span className="text-xl font-bold text-slate-800 dark:text-white">{formatCurrency(total)}</span>
                     <span className="text-[10px] text-slate-500 font-medium">Total</span>
                  </div>
                </div>
                <div className="w-full mt-4 space-y-2.5 px-2">
                  {data.map((item, i) => {
                    const percentage = Math.round((item.value / total) * 100);
                    return (
                     <div key={item.name} className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                           <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }}></div>
                           <span className="text-slate-600 dark:text-slate-300 font-medium">{item.name} <span className="text-slate-400 font-normal ml-1">({percentage}%)</span></span>
                        </div>
                        <span className="text-slate-900 dark:text-white font-semibold">{formatCurrency(item.value)}</span>
                     </div>
                  )})}
                </div>
              </div>
            );
          })()}
        </div>

        {/* Recent Transactions List */}
        <div className="glass rounded-2xl p-5 flex flex-col h-full overflow-hidden">
          <div className="flex items-center justify-between mb-4 border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Recent Transactions</h3>
            <button 
              onClick={onViewAllTransactions}
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors"
            >
              View All
            </button>
          </div>
          
          <div className="flex-1 overflow-auto scrollbar-hide -mx-5 px-5">
            <table className="w-full text-left border-collapse">
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {recentTransactions.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group">
                    <td className="py-3">
                      <div className="font-medium text-sm text-slate-900 dark:text-slate-200">{t.title}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">{format(parseISO(t.date), 'MMM d, yyyy')} • {t.paymentMethod}</div>
                    </td>
                    <td className="py-3 px-2">
                      <span className={cn(
                        "px-2 py-0.5 rounded-full text-[10px] font-medium hidden sm:inline-flex",
                        t.type === 'Income' ? "bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-500" : "bg-indigo-100 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-500"
                      )}>
                        {t.category}
                      </span>
                    </td>
                    <td className={cn(
                      "py-3 text-right text-sm font-medium",
                      t.type === 'Income' ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
                    )}>
                      {t.type === 'Income' ? '+' : '-'}{formatCurrency(t.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
