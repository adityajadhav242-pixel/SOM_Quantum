import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Globe, Moon, Sun, Monitor } from 'lucide-react';

const Settings = () => {
  const { language, setLanguage, theme, setTheme } = useAppContext();

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-8">Settings</h1>
      
      <div className="space-y-6">
        {/* Language Settings */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl">
              <Globe size={24} />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-slate-800 dark:text-white">Language Selection</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Choose your preferred app language.</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {['en', 'hi', 'mr'].map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`p-4 rounded-xl border-2 text-center font-medium transition-all ${
                  language === lang 
                    ? 'border-cyan-500 bg-cyan-50 dark:bg-cyan-900/20 text-cyan-700 dark:text-cyan-300' 
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-cyan-200 dark:hover:border-slate-600'
                }`}
              >
                {lang === 'en' && 'English'}
                {lang === 'hi' && 'हिंदी (Hindi)'}
                {lang === 'mr' && 'मराठी (Marathi)'}
              </button>
            ))}
          </div>
        </div>

        {/* Theme Settings */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-xl">
              <Monitor size={24} />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-slate-800 dark:text-white">Appearance</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Toggle between light and dark mode.</p>
            </div>
          </div>
          
          <div className="flex gap-4">
             <button
                onClick={() => setTheme('light')}
                className={`flex-1 flex items-center justify-center gap-2 p-4 rounded-xl border-2 font-medium transition-all ${
                  theme === 'light' 
                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300' 
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-purple-200 dark:hover:border-slate-600'
                }`}
              >
                <Sun size={20} /> Light
              </button>
              <button
                onClick={() => setTheme('dark')}
                className={`flex-1 flex items-center justify-center gap-2 p-4 rounded-xl border-2 font-medium transition-all ${
                  theme === 'dark' 
                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300' 
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-purple-200 dark:hover:border-slate-600'
                }`}
              >
                <Moon size={20} /> Dark
              </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
