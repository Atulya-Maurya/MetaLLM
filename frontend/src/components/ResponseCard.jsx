import React, { useState } from 'react';
import { Copy, Check, ChevronDown, ChevronUp, Bot } from 'lucide-react';

const ResponseCard = ({ response, isBest }) => {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(response.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getModelColor = (modelName) => {
    switch(modelName) {
      case 'OpenAI': return 'from-emerald-400 to-teal-500';
      case 'Gemini': return 'from-blue-400 to-indigo-500';
      case 'Claude': return 'from-amber-400 to-orange-500';
      case 'Mistral': return 'from-rose-400 to-pink-500';
      default: return 'from-slate-400 to-slate-500';
    }
  };

  return (
    <div className={`relative bg-white dark:bg-slate-800 rounded-2xl shadow-lg border transition-all duration-300 ${isBest ? 'border-amber-400 dark:border-amber-500 shadow-amber-500/10' : 'border-slate-200 dark:border-slate-700'} flex flex-col h-full overflow-hidden hover:shadow-xl`}>
      {isBest && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-300 to-orange-500"></div>
      )}
      
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50">
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br ${getModelColor(response.model)} text-white shadow-sm`}>
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-100">{response.model}</h3>
            <div className="flex gap-2 text-xs text-slate-500 dark:text-slate-400">
              {response.durationMs && <span>{Math.round(response.durationMs)}ms</span>}
              <span>Score: {response.score}</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {isBest && (
            <span className="px-2 py-1 bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 text-xs font-semibold rounded-md border border-amber-200 dark:border-amber-800">
              Top Pick
            </span>
          )}
          <button 
            onClick={handleCopy}
            className="p-1.5 text-slate-400 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-slate-700 rounded-md transition-colors"
            title="Copy response"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
      </div>
      
      <div className={`p-5 text-slate-700 dark:text-slate-300 text-sm leading-relaxed ${!expanded && response.content.length > 300 ? 'line-clamp-6' : ''}`}>
        <div className="whitespace-pre-wrap">{response.content}</div>
      </div>
      
      {response.content.length > 300 && (
        <div className="mt-auto p-3 border-t border-slate-100 dark:border-slate-700 flex justify-center bg-slate-50/50 dark:bg-slate-800/50">
          <button 
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-primary-500 transition-colors"
          >
            {expanded ? (
              <>Show Less <ChevronUp className="w-3 h-3" /></>
            ) : (
              <>Read More <ChevronDown className="w-3 h-3" /></>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default ResponseCard;
