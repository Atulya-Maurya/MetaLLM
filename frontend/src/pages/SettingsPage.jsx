import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { Settings as SettingsIcon, Check, Save } from 'lucide-react';

const SettingsPage = () => {
  const [selectedModels, setSelectedModels] = useState(['OpenAI', 'Gemini', 'Claude', 'Mistral']);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('selectedModels');
    if (saved) {
      setSelectedModels(JSON.parse(saved));
    }
  }, []);

  const toggleModel = (model) => {
    setSelectedModels(prev => 
      prev.includes(model) 
        ? prev.filter(m => m !== model)
        : [...prev, model]
    );
  };

  const handleSave = () => {
    if (selectedModels.length === 0) {
      alert("Please select at least one model");
      return;
    }
    localStorage.setItem('selectedModels', JSON.stringify(selectedModels));
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const models = [
    { id: 'OpenAI', name: 'OpenAI (ChatGPT)', desc: 'GPT-3.5/4 models' },
    { id: 'Gemini', name: 'Google Gemini', desc: 'Gemini Pro models' },
    { id: 'Claude', name: 'Anthropic Claude', desc: 'Claude 3 models' },
    { id: 'Mistral', name: 'Mistral AI', desc: 'Mistral Tiny/Small/Large' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-8 max-w-3xl">
        <div className="mb-8 border-b border-slate-200 dark:border-slate-800 pb-6">
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <SettingsIcon className="text-primary-500" />
            Settings
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Configure your MetaLLM experience</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-6 mb-6">
          <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-4">Active AI Models</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
            Select which AI models you want to query simultaneously. (Unchecking models can help save API costs).
          </p>

          <div className="space-y-3">
            {models.map(model => (
              <label 
                key={model.id}
                className={`flex items-center p-4 rounded-xl cursor-pointer border transition-all ${
                  selectedModels.includes(model.id)
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                    : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                <div className="relative flex items-start w-full">
                  <div className="flex items-center h-6">
                    <input
                      type="checkbox"
                      className="w-5 h-5 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                      checked={selectedModels.includes(model.id)}
                      onChange={() => toggleModel(model.id)}
                    />
                  </div>
                  <div className="ml-3 text-sm">
                    <span className={`font-semibold block ${selectedModels.includes(model.id) ? 'text-primary-700 dark:text-primary-400' : 'text-slate-700 dark:text-slate-300'}`}>
                      {model.name}
                    </span>
                    <span className="text-slate-500 dark:text-slate-500 text-xs">
                      {model.desc}
                    </span>
                  </div>
                </div>
              </label>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between">
            <p className="text-xs text-slate-400">Settings are saved to your browser.</p>
            <button
              onClick={handleSave}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-medium transition-all shadow-sm ${
                isSaved 
                  ? 'bg-emerald-500 text-white shadow-emerald-500/20' 
                  : 'bg-primary-600 hover:bg-primary-500 text-white shadow-primary-500/20'
              }`}
            >
              {isSaved ? (
                <><Check className="w-4 h-4" /> Saved</>
              ) : (
                <><Save className="w-4 h-4" /> Save Preferences</>
              )}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SettingsPage;
