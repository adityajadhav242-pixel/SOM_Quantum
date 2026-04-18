import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck, Menu, X, Moon, Sun, Mic, Settings, LogOut } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showBranding, setShowBranding] = useState(false);
  const { theme, setTheme, language, user, logout, t, speak } = useAppContext();
  const location = useLocation();
  const [isListening, setIsListening] = useState(false);

  const navLinks = [
    { name: t('home'), path: '/' },
    { name: t('scan'), path: '/scan' },
    { name: t('info'), path: '/info' },
    { name: t('blockchain'), path: '/blockchain' },
    { name: t('sos'), path: '/sos' },
  ];

  if (user) {
    navLinks.splice(2, 0, { name: t('dashboard'), path: '/dashboard' });
  }

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const handleLogout = () => {
    logout();
  };

  const handleVoice = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    const langMap = { en: 'en-US', hi: 'hi-IN', mr: 'mr-IN' };
    recognition.lang = langMap[language] || 'en-US';
    recognition.continuous = false;

    recognition.onstart = () => {
      setIsListening(true);
      speak(t('voice_listening'));
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript.toLowerCase();
      console.log("Speech heard: ", transcript);
      
      if (transcript.includes("scan") || transcript.includes("स्कैन") || transcript.includes("स्कॅन")) {
        window.location.href = "/scan";
      } else if (transcript.includes("home") || transcript.includes("होम") || transcript.includes("मुख्यपृष्ठ")) {
        window.location.href = "/";
      } else if (transcript.includes("sos") || transcript.includes("emergency") || transcript.includes("आपातकालीन") || transcript.includes("आणीबाणी")) {
        window.location.href = "/sos";
      } else if (transcript.includes("dashboard") || transcript.includes("डैशबोर्ड") || transcript.includes("डॅशबोर्ड")) {
         if(user) window.location.href = "/dashboard";
      } else if (transcript.includes("info") || transcript.includes("जानकारी") || transcript.includes("माहिती")) {
         window.location.href = "/info";
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  return (
    <nav className="sticky top-0 z-50 glass-card mx-4 mt-4 px-6 py-4 flex justify-between items-center rounded-2xl dark:bg-slate-900/80 dark:border-slate-700/50">
      <div 
        className="flex items-center gap-2 cursor-pointer relative"
        onClick={() => {
          setShowBranding(true);
          setTimeout(() => setShowBranding(false), 3000);
        }}
      >
        <div className="bg-gradient-to-br from-cyan-400 to-blue-600 p-2 rounded-xl text-white shadow-lg shadow-cyan-200 dark:shadow-cyan-900/30">
          <ShieldCheck size={28} />
        </div>
        <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-cyan-600 dark:from-blue-400 dark:to-cyan-300">
          SOM
        </span>
        
        {/* Animated Branding Popup */}
        <AnimatePresence>
          {showBranding && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 10 }}
              className="absolute top-12 left-0 w-max bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-2 rounded-xl shadow-[0_0_20px_#0ea5e9] z-50 font-bold tracking-wide"
            >
              Safety of Medicine
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-6 font-medium text-slate-600 dark:text-slate-300">
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors ${
              location.pathname === link.path ? 'text-cyan-600 dark:text-cyan-400 font-semibold' : ''
            }`}
          >
            {link.name}
          </Link>
        ))}

        <div className="h-6 w-px bg-slate-300 dark:bg-slate-600 mx-2"></div>

        <button onClick={handleVoice} className={`p-2 rounded-full transition-colors ${isListening ? 'bg-red-100 text-red-500 animate-pulse' : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400'}`} title="Voice Command">
          <Mic size={20} />
        </button>

        <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors" title="Toggle Theme">
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        
        <Link to="/settings" className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors" title="Settings">
          <Settings size={20} />
        </Link>

        {user ? (
          <div className="flex items-center gap-3 ml-2">
            <span className="text-sm font-semibold bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full">{user.role}</span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-red-500 transition-colors"
              title={t('logout')}
            >
              <LogOut size={20} />
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="ml-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white px-6 py-2.5 rounded-xl shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5"
          >
            {t('login')}
          </Link>
        )}
      </div>

      {/* Mobile Nav Toggle */}
      <div className="md:hidden flex items-center gap-4">
        <button onClick={handleVoice} className={`p-2 rounded-full ${isListening ? 'text-red-500 animate-pulse' : 'text-slate-600 dark:text-slate-300'}`}>
          <Mic size={24} />
        </button>
        <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 dark:text-slate-300">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-20 left-0 w-full glass-card p-4 flex flex-col gap-4 md:hidden shadow-2xl dark:bg-slate-900/95 dark:border-slate-700">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="p-2 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg"
            >
              {link.name}
            </Link>
          ))}
          <div className="flex justify-around py-2 border-t border-slate-200 dark:border-slate-700 mt-2">
             <button onClick={toggleTheme} className="p-2 text-slate-600 dark:text-slate-300">
                {theme === 'light' ? <Moon size={24} /> : <Sun size={24} />}
             </button>
             <Link to="/settings" onClick={() => setIsOpen(false)} className="p-2 text-slate-600 dark:text-slate-300">
                <Settings size={24} />
             </Link>
          </div>
          {user ? (
             <button onClick={() => { handleLogout(); setIsOpen(false); }} className="p-2 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg text-center font-medium">
               {t('logout')}
             </button>
          ) : (
            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="p-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg text-center font-medium"
            >
              {t('login')}
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
