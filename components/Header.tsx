
import React from 'react';
import type { Page } from '../types';

interface HeaderProps {
  currentPage: Page;
  onLogout: () => void;
}

const pageTitles: Record<Page, string> = {
  dashboard: 'Dashboard',
  tests: 'Mock Tests',
  notes: 'My Notes',
  ai: 'AI Assistant',
};

const LogoutIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
    </svg>
);


const Header: React.FC<HeaderProps> = ({ currentPage, onLogout }) => {
  return (
    <header className="h-20 flex items-center justify-between px-6 lg:px-8 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">{pageTitles[currentPage]}</h2>
      <div className="flex items-center space-x-4">
        <div className="w-10 h-10 bg-slate-200 rounded-full">
            <img src="https://picsum.photos/100" alt="User Avatar" className="w-10 h-10 rounded-full"/>
        </div>
        <button
            onClick={onLogout}
            className="text-slate-500 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
            aria-label="Logout"
        >
            <LogoutIcon />
        </button>
      </div>
    </header>
  );
};

export default Header;
