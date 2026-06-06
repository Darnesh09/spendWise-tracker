/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { ViewState, Transaction } from './types';
import { initialTransactions } from './mockData';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { Transactions } from './components/Transactions';
import { Analytics } from './components/Analytics';
import { TransactionForm } from './components/TransactionForm';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('Dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);
  
  // Transaction Form State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  const handleSaveTransaction = (transaction: Transaction) => {
    setTransactions(prev => {
      const exists = prev.find(t => t.id === transaction.id);
      if (exists) {
        return prev.map(t => t.id === transaction.id ? transaction : t);
      } else {
        return [...prev, transaction];
      }
    });
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const openFormForNew = () => {
    setEditingTransaction(null);
    setIsFormOpen(true);
  };

  const openFormForEdit = (t: Transaction) => {
    setEditingTransaction(t);
    setIsFormOpen(true);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'Dashboard':
        return (
          <Dashboard 
            transactions={transactions} 
            onViewAllTransactions={() => setCurrentView('Transactions')} 
          />
        );
      case 'Transactions':
        return (
          <Transactions 
            transactions={transactions} 
            onEdit={openFormForEdit}
            onDelete={handleDeleteTransaction}
            onAdd={openFormForNew}
          />
        );
      case 'Analytics':
        return <Analytics transactions={transactions} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-50 overflow-hidden transition-colors duration-200">
      <Sidebar 
        currentView={currentView} 
        onChangeView={setCurrentView} 
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />
      
      <div className="flex-1 flex flex-col h-full w-full overflow-hidden relative">
        <Header 
          onMenuClick={() => setIsSidebarOpen(true)} 
          title={currentView}
          theme={theme}
          onToggleTheme={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
        />
        
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-7xl mx-auto h-full">
            {renderContent()}
          </div>
        </main>
      </div>

      <TransactionForm 
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        transaction={editingTransaction}
        onSave={handleSaveTransaction}
      />
    </div>
  );
}

