import { useMemo } from 'react';
import { Transaction } from '../types';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { formatCurrency } from '../lib/utils';
import { format, parseISO } from 'date-fns';

interface AnalyticsProps {
  transactions: Transaction[];
}

export function Analytics({ transactions }: AnalyticsProps) {
  // Aggregate monthly data for income vs expense chart
  const monthlyData = useMemo(() => {
    const monthsMap = new Map<string, { monthDate: Date, income: number, expense: number }>();
    
    transactions.forEach(t => {
      const monthKey = t.date.substring(0, 7); // YYYY-MM
      if (!monthsMap.has(monthKey)) {
        monthsMap.set(monthKey, { monthDate: parseISO(`${monthKey}-01`), income: 0, expense: 0 });
      }
      
      const current = monthsMap.get(monthKey)!;
      if (t.type === 'Income') {
        current.income += t.amount;
      } else {
        current.expense += t.amount;
      }
    });

    return Array.from(monthsMap.values())
      .sort((a, b) => a.monthDate.getTime() - b.monthDate.getTime())
      .map(item => ({
        name: format(item.monthDate, 'MMM yyyy'),
        Income: item.income,
        Expenses: item.expense
      }));
  }, [transactions]);

  // Aggregate category data for all-time expenses
  const expenseByCategory = useMemo(() => {
    const categoryMap = new Map<string, number>();
    
    transactions.filter(t => t.type === 'Expense').forEach(t => {
      const current = categoryMap.get(t.category) || 0;
      categoryMap.set(t.category, current + t.amount);
    });

    return Array.from(categoryMap.entries())
      .sort((a, b) => b[1] - a[1]) // Sort desc by amount
      .map(([name, value]) => ({ name, value }));
  }, [transactions]);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="glass rounded-2xl p-6">
        <div className="mb-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Income vs Expenses</h3>
          <p className="text-[10px] text-slate-500 mt-1">Historical performance by month</p>
        </div>
        
        {monthlyData.length > 0 ? (
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-slate-200)" strokeOpacity={0.2} />
                <XAxis 
                  dataKey="name" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  tickFormatter={(val) => `$${val}`}
                />
                <Tooltip 
                  cursor={{ fill: 'rgba(148,163,184,0.1)' }}
                  contentStyle={{ backgroundColor: 'var(--color-white, #fff)', borderColor: 'var(--color-slate-200, #e2e8f0)', borderRadius: '8px', fontSize: '12px' }}
                  itemStyle={{ fontSize: '13px' }}
                  formatter={(value: number) => formatCurrency(value)}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '12px', color: '#94a3b8' }} />
                <Bar dataKey="Income" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={40} />
                <Bar dataKey="Expenses" fill="#f43f5e" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-40 flex items-center justify-center text-slate-500 text-sm">No data available</div>
        )}
      </div>

      <div className="glass rounded-2xl p-6">
        <div className="mb-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Top Expense Categories</h3>
          <p className="text-[10px] text-slate-500 mt-1">All-time breakdown</p>
        </div>
        
        {expenseByCategory.length > 0 ? (
          <div className="h-80 w-full relative">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={expenseByCategory} layout="vertical" margin={{ top: 10, right: 30, left: 10, bottom: 10 }}>
                 <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--color-slate-200)" strokeOpacity={0.2} />
                 <XAxis type="number" hide />
                 <YAxis type="category" dataKey="name" width={100} axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                 <Tooltip
                    cursor={{ fill: 'rgba(148,163,184,0.1)' }}
                    contentStyle={{ backgroundColor: 'var(--color-white, #fff)', borderColor: 'var(--color-slate-200, #e2e8f0)', borderRadius: '8px', fontSize: '12px' }}
                    itemStyle={{ fontSize: '13px' }}
                    formatter={(value: number) => [formatCurrency(value), 'Spent']}
                 />
                 <Bar dataKey="value" fill="#6366f1" radius={[0, 4, 4, 0]} barSize={24}>
                 </Bar>
               </BarChart>
             </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-40 flex items-center justify-center text-slate-500 text-sm">No expenses recorded yet</div>
        )}
      </div>
    </div>
  );
}
