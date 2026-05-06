import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BrainCircuit, LogOut, History, Settings, Home } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="glass-panel sticky top-0 z-50 px-6 py-4 flex justify-between items-center shadow-sm">
      <Link to="/" className="flex items-center gap-2 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-purple-600 dark:from-primary-400 dark:to-purple-400">
        <BrainCircuit className="text-primary-500 w-8 h-8" />
        MetaLLM
      </Link>
      
      <div className="flex items-center gap-6">
        {user ? (
          <>
            <Link to="/" className="flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
              <Home className="w-5 h-5" />
              <span className="hidden sm:inline">Query</span>
            </Link>
            <Link to="/dashboard" className="flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
              <History className="w-5 h-5" />
              <span className="hidden sm:inline">History</span>
            </Link>
            <Link to="/settings" className="flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
              <Settings className="w-5 h-5" />
              <span className="hidden sm:inline">Settings</span>
            </Link>
            <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-2"></div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200 hidden md:inline">
                {user.name}
              </span>
              <button 
                onClick={handleLogout}
                className="flex items-center gap-1 text-rose-500 hover:text-rose-600 transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-slate-600 dark:text-slate-300 hover:text-primary-500 font-medium transition-colors">
              Log in
            </Link>
            <Link to="/signup" className="bg-primary-600 hover:bg-primary-500 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-md shadow-primary-500/20">
              Sign up
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
