import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheck, Menu, X, Moon, Sun, Mic, Settings, LogOut, Volume2, ScanLine, AlertTriangle, Info, ArrowLeft } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showBranding, setShowBranding] = useState(false);
  const { theme, setTheme, language, user, logout, t, speak } = useAppContext();
  const location = useLocation();
  const navigate = useNavigate();
  const [isListening, setIsListening] = useState(false);
  const [showVoiceGuide, setShowVoiceGuide] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState('');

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
      alert("Voice features are not supported on this browser. Please use Chrome.");
      return;
    }

    const recognition = new SpeechRecognition();
    const langMap = { en: 'en-US', hi: 'hi-IN', mr: 'mr-IN' };
    recognition.lang = langMap[language] || 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
      setShowVoiceGuide(true);
      setLiveTranscript('');
      const promptMap = {
        en: "Listening. You can say 'Scan' or 'Emergency'.",
        hi: "मैं सुन रही हूँ। आप 'स्कैन' या 'आपातकालीन' कह सकते हैं।",
        mr: "मी ऐकत आहे. आपण 'स्कॅन' किंवा 'आणीबाणी' म्हणू शकता."
      };
      speak(promptMap[language] || promptMap.en);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript.toLowerCase();
      setLiveTranscript(transcript);
      
      const matches = (keywords) => keywords.some(k => transcript.includes(k.toLowerCase()));

      // Feedback for what was heard
      const heardMsg = {
        en: `You said: ${transcript}`,
        hi: `आपने कहा: ${transcript}`,
        mr: `तुम्ही म्हणालात: ${transcript}`
      };
      speak(heardMsg[language] || heardMsg.en);

      setTimeout(() => {
        if (matches(['scan', 'check', 'camera', 'photo', 'label', 'स्कैन', 'जांच', 'फोटो', 'स्कॅन', 'तपासा', 'कॅमेरा'])) {
          speak(t('scan_now'));
          navigate('/scan');
          setShowVoiceGuide(false);
        } else if (matches(['sos', 'emergency', 'help', 'hospital', 'doctor', 'ambulance', 'आपातकालीन', 'मदद', 'अस्पताल', 'डॉक्टर', 'एंबुलेंस', 'आणीबाणी', 'मदत', 'दवाखाना', 'रुग्णवाहिका'])) {
          speak(t('sos'));
          navigate('/sos');
          setShowVoiceGuide(false);
        } else if (matches(['back', 'previous', 'return', 'पिछला', 'पीछे', 'परत', 'मागे'])) {
          speak(language === 'hi' ? "पीछे जा रहे हैं" : language === 'mr' ? "मागे जात आहे" : "Going back");
          navigate(-1);
          setShowVoiceGuide(false);
        } else if (matches(['home', 'start', 'main', 'होम', 'शुरुआत', 'मुख्यपृष्ठ', 'सुरुवात', 'मेनू'])) {
          speak(t('home'));
          navigate('/');
          setShowVoiceGuide(false);
        } else {
          const fallback = {
            en: "Try saying 'Scan' or 'SOS' clearly.",
            hi: "कृपया 'स्कैन' या 'आपातकालीन' साफ बोलें।",
            mr: "कृपया 'स्कॅन' किंवा 'आणीबाणी' स्पष्ट बोला."
          };
          speak(fallback[language] || fallback.en);
        }
      }, 800);
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    try {
      recognition.start();
    } catch (e) {
      setIsListening(false);
    }
  };

  return (
    <nav className="sticky top-0 z-[100] glass-card mx-4 mt-4 px-6 py-4 flex justify-between items-center rounded-2xl dark:bg-slate-900/80 dark:border-slate-700/50">
      <div className="flex items-center gap-4">
        {/* Back Button */}
        {location.pathname !== '/' && (
          <button 
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-600 dark:text-slate-300 transition-all active:scale-90"
            title="Go Back"
          >
            <ArrowLeft size={24} />
          </button>
        )}
        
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
          
          <AnimatePresence>
            {showBranding && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 10 }}
                className="absolute top-12 left-0 w-max bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-2 rounded-xl shadow-lg z-50 font-bold tracking-wide"
              >
                Safety of Medicine
              </motion.div>
            )}
          </AnimatePresence>
        </div>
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
            <button onClick={handleLogout} className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-red-500 transition-colors" title={t('logout')}>
              <LogOut size={20} />
            </button>
          </div>
        ) : (
          <Link to="/login" className="ml-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white px-6 py-2.5 rounded-xl shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5">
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
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-0 w-full glass-card p-4 flex flex-col gap-4 md:hidden shadow-2xl dark:bg-slate-900/95 dark:border-slate-700"
          >
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path} onClick={() => setIsOpen(false)} className="p-2 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg">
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
              <Link to="/login" onClick={() => setIsOpen(false)} className="p-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg text-center font-medium">
                {t('login')}
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Voice Guide Modal */}
      <AnimatePresence>
        {showVoiceGuide && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 w-full h-screen z-[10000] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl"
            onClick={() => { setShowVoiceGuide(false); setIsListening(false); }}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 40 }}
              className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-[3rem] p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] border-2 border-white/10 relative overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              <button onClick={() => setShowVoiceGuide(false)} className="absolute top-6 right-6 p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors z-10">
                <X size={20} className="text-slate-400" />
              </button>

              <div className="text-center mb-8">
                <div className="relative inline-block mb-4">
                  <div className="absolute inset-0 bg-blue-500/30 rounded-full animate-ping"></div>
                  <div className="relative p-5 bg-gradient-to-br from-blue-500 to-cyan-600 text-white rounded-full shadow-xl">
                    <Mic size={32} />
                  </div>
                </div>
                <h3 className="text-xl font-black dark:text-white mb-2">Listening...</h3>
                <div className="min-h-[1.5rem]">
                  {liveTranscript && (
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-blue-600 dark:text-blue-400 font-bold italic">
                      "{liveTranscript}"
                    </motion.p>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { cmd: 'Scan Medicine', label: 'स्कैन', icon: <ScanLine size={18} className="text-blue-500" /> },
                  { cmd: 'Emergency SOS', label: 'आपातकालीन', icon: <AlertTriangle size={18} className="text-red-500" /> },
                  { cmd: 'Go Back', label: 'पीछे', icon: <ArrowLeft size={18} className="text-purple-500" /> },
                  { cmd: 'Go Home', label: 'होम', icon: <ShieldCheck size={18} className="text-green-500" /> }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-blue-500/30 transition-all cursor-pointer">
                    <div className="p-2 bg-white dark:bg-slate-800 rounded-lg shadow-sm">
                      {item.icon}
                    </div>
                    <div className="text-left">
                      <p className="font-black text-sm dark:text-white">{item.cmd}</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">{item.label}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800 text-center">
                <div className="flex justify-center gap-1.5 h-6 items-center">
                  {[1, 2, 3, 4, 5].map(i => (
                    <motion.div 
                      key={i}
                      animate={{ height: [8, 24, 8] }}
                      transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                      className="w-1.5 bg-blue-500 rounded-full"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
