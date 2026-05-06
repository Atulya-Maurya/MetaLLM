import React from 'react';
import { Sparkles } from 'lucide-react';

const SummaryCard = ({ summary }) => {
  if (!summary) return null;

  return (
    <div className="mb-8 p-6 rounded-2xl bg-gradient-to-br from-primary-50 to-indigo-50 dark:from-slate-800 dark:to-indigo-950/30 border border-primary-100 dark:border-primary-900/50 shadow-sm relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="flex items-start gap-4 relative z-10">
        <div className="mt-1 p-2 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 text-primary-500">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-2 flex items-center gap-2">
            AI Summary
          </h3>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm">
            {summary}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
