import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import QueryInput from '../components/QueryInput';
import ResponseCard from '../components/ResponseCard';
import SummaryCard from '../components/SummaryCard';
import { chatAPI } from '../services/api';
import { AlertCircle } from 'lucide-react';

const HomePage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [chatData, setChatData] = useState(null);

  const handleQuery = async (prompt) => {
    setIsLoading(true);
    setError(null);
    try {
      // Get selected models from localStorage or default
      const savedModels = localStorage.getItem('selectedModels');
      const selectedModels = savedModels ? JSON.parse(savedModels) : ['OpenAI', 'Gemini', 'Claude', 'Mistral'];

      const res = await chatAPI.submitQuery({ prompt, selectedModels });
      setChatData(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred while fetching responses. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="text-center mb-8 mt-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-slate-800 dark:text-white tracking-tight">
            The Ultimate <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-purple-600">AI Consensus</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            Compare responses from ChatGPT, Gemini, Claude, and Mistral side-by-side.
          </p>
        </div>

        <QueryInput onSubmit={handleQuery} isLoading={isLoading} />

        {error && (
          <div className="max-w-4xl mx-auto mb-8 p-4 bg-rose-50 dark:bg-rose-900/30 border border-rose-200 dark:border-rose-800 rounded-xl flex items-start gap-3 text-rose-600 dark:text-rose-400">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <p>{error}</p>
          </div>
        )}

        {chatData && (
          <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <SummaryCard summary={chatData.summary} />
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {chatData.responses.map((response, index) => (
                <ResponseCard 
                  key={index} 
                  response={response} 
                  isBest={index === 0} // Highest score is first because sorted in backend
                />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default HomePage;
