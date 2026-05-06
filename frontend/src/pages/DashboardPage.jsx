import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { chatAPI } from '../services/api';
import { Calendar, ChevronRight, MessageSquare, Bot, History, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const DashboardPage = () => {
  const [chats, setChats] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchChats = async () => {
      try {
        const res = await chatAPI.getChats();
        setChats(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchChats();
  }, []);

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-8 max-w-5xl">
        <div className="mb-8 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <MessageSquare className="text-primary-500" />
              Chat History
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-2">View your past queries and comparisons</p>
          </div>
          <Link to="/" className="px-4 py-2 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-lg font-medium hover:bg-primary-100 dark:hover:bg-primary-900/50 transition-colors">
            New Query
          </Link>
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-24 bg-white dark:bg-slate-800 rounded-2xl animate-pulse border border-slate-100 dark:border-slate-700"></div>
            ))}
          </div>
        ) : chats.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <div className="w-16 h-16 bg-slate-50 dark:bg-slate-700/50 rounded-full flex items-center justify-center mx-auto mb-4">
              <History className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-700 dark:text-slate-200 mb-2">No history yet</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-6">Start comparing AI models to see your history here.</p>
            <Link to="/" className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-500 transition-colors shadow-md shadow-primary-500/20">
              Start a query <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {chats.map((chat) => (
              <div key={chat._id} className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow group">
                <div className="flex flex-col sm:flex-row gap-4 sm:items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <Calendar className="w-3.5 h-3.5" />
                    {formatDate(chat.createdAt)}
                  </div>
                  <div className="flex items-center gap-1">
                    {chat.responses.map(r => (
                      <div key={r._id} className="w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-700 flex items-center justify-center tooltip text-xs" title={r.model}>
                        {r.model.charAt(0)}
                      </div>
                    ))}
                  </div>
                </div>
                
                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 line-clamp-1 mb-2">
                  "{chat.prompt}"
                </h3>
                
                {chat.summary && (
                  <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl">
                    <span className="font-semibold text-primary-500 mr-1">Summary:</span>
                    {chat.summary}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;
