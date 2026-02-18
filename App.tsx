
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { UserProfile } from './types';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import Financing from './pages/Financing';
import CreditPassport from './pages/CreditPassport';
import MerchantPortal from './pages/MerchantPortal';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = !isDarkMode;
    setIsDarkMode(nextTheme);
    if (nextTheme) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar user={user} isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
        <main className="flex-1 bg-slate-50 dark:bg-slate-950 pb-8">
          <Routes>
            <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Onboarding onComplete={(profile) => setUser(profile)} />} />
            <Route path="/dashboard" element={user ? <Dashboard user={user} /> : <Navigate to="/" />} />
            <Route path="/financing" element={user ? <Financing user={user} /> : <Navigate to="/" />} />
            <Route path="/passport" element={user ? <CreditPassport user={user} /> : <Navigate to="/" />} />
            <Route path="/merchant" element={<MerchantPortal />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

const Navbar: React.FC<{ user: UserProfile | null, isDarkMode: boolean, toggleTheme: () => void }> = ({ user, isDarkMode, toggleTheme }) => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-12">
        <Link to="/" className="flex items-center gap-2">
          <div className="size-6 bg-brand rounded flex items-center justify-center text-white">
            <span className="material-symbols-outlined font-bold text-xs">bolt</span>
          </div>
          <h2 className="text-slate-900 dark:text-white text-base font-bold tracking-tight">Gignite</h2>
        </Link>

        {user && (
          <div className="hidden md:flex items-center gap-6">
            <Link to="/dashboard" className={`text-[11px] font-bold uppercase tracking-wider transition-colors ${isActive('/dashboard') ? 'text-brand' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}>Dashboard</Link>
            <Link to="/financing" className={`text-[11px] font-bold uppercase tracking-wider transition-colors ${isActive('/financing') ? 'text-brand' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}>Financing</Link>
            <Link to="/passport" className={`text-[11px] font-bold uppercase tracking-wider transition-colors ${isActive('/passport') ? 'text-brand' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}>Passport</Link>
          </div>
        )}

        <div className="flex items-center gap-3">
          <button onClick={toggleTheme} className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined text-slate-500 text-base">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
          </button>
          {user ? (
            <div className="flex items-center gap-2 pl-3 border-l border-slate-200 dark:border-slate-800">
               <div className="size-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center text-[10px] font-bold">
                {user.name.charAt(0)}
               </div>
               <span className="text-[11px] font-semibold hidden sm:inline text-slate-900 dark:text-white">{user.name.split(' ')[0]}</span>
            </div>
          ) : (
            <Link to="/merchant" className="text-[11px] font-bold text-brand hover:underline uppercase">Enterprise</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default App;
