import { Menu, Sun, Moon } from 'lucide-react';
import { format } from 'date-fns';

interface HeaderProps {
  onMenuClick: () => void;
  title: string;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Header({ onMenuClick, title, theme, onToggleTheme }: HeaderProps) {
  const today = new Date();
  
  return (
    <header className="h-16 bg-white/50 dark:bg-slate-950/50 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 lg:px-8 shrink-0 backdrop-blur-sm z-10">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="p-2 -ml-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden text-slate-500 dark:text-slate-400"
        >
          <Menu size={24} />
        </button>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-white tracking-tight">{title}</h1>
      </div>
      
      <div className="flex items-center gap-4 text-sm font-medium text-slate-500 dark:text-slate-400">
        <button 
          onClick={onToggleTheme}
          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500 focus:outline-none transition-colors"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <span className="hidden sm:inline">{format(today, 'EEEE, MMMM d, yyyy')}</span>
      </div>
    </header>
  );
}
