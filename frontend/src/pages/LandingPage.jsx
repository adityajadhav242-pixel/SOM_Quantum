import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldCheck, Activity, Brain, Link as LinkIcon, ArrowRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const LandingPage = () => {
  const { t } = useAppContext();

  return (
    <div className="min-h-screen pb-20">
      {/* Hero Section */}
      <section className="pt-20 pb-32 px-4 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-cyan-200/30 dark:bg-cyan-900/20 rounded-full blur-3xl -z-10"></div>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center md:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-50 dark:bg-cyan-900/30 border border-cyan-100 dark:border-cyan-800 text-cyan-700 dark:text-cyan-300 font-medium mb-6">
              <Activity size={18} className="animate-pulse" />
              <span>{t('detect_fake')}</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-slate-800 dark:text-white leading-tight mb-6 tracking-tight">
              {t('detect_fake')} <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">
                {t('with_ai')}
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl leading-relaxed">
              {t('hero_sub')}
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <Link to="/scan" className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold text-lg hover:shadow-xl hover:shadow-blue-500/30 transition-all flex items-center justify-center gap-2 group">
                {t('scan_now')}
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/blockchain" className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold text-lg border border-slate-200 dark:border-slate-700 hover:border-cyan-300 dark:hover:border-slate-500 hover:shadow-lg transition-all flex items-center justify-center gap-2 group">
                <LinkIcon size={20} className="text-blue-500 group-hover:scale-110 transition-transform" />
                {t('track_medicine')}
              </Link>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 relative"
          >
            <div className="relative z-10 glass-card p-8 aspect-square flex flex-col items-center justify-center">
               <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-2xl animate-pulse"></div>
               <ShieldCheck size={120} className="text-blue-500 dark:text-blue-400 mb-6 drop-shadow-lg" />
               <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">{t('verified_100')}</h3>
               <p className="text-slate-500 dark:text-slate-400 text-center">{t('secure_supply')}</p>
            </div>
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 glass-card p-4 rounded-2xl flex items-center gap-3 z-20"
            >
              <Brain className="text-cyan-500" />
              <div>
                <div className="text-sm font-semibold text-slate-800 dark:text-white">{t('ai_verif')}</div>
                <div className="text-xs text-green-500">Trust Score 98%</div>
              </div>
            </motion.div>
            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-6 -left-6 glass-card p-4 rounded-2xl flex items-center gap-3 z-20"
            >
              <LinkIcon className="text-blue-500" />
              <div>
                <div className="text-sm font-semibold text-slate-800 dark:text-white">{t('blockchain_ledger')}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Immutable Ledger</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-4">{t('how_protects')}</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">{t('how_protects_sub')}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<ScanIcon size={40} className="text-cyan-500" />}
              title={t('smart_ocr')}
              desc={t('smart_ocr_desc')}
            />
            <FeatureCard 
              icon={<Brain size={40} className="text-blue-500" />}
              title={t('ai_verif')}
              desc={t('ai_verif_desc')}
            />
            <FeatureCard 
              icon={<LinkIcon size={40} className="text-indigo-500" />}
              title={t('blockchain_ledger')}
              desc={t('blockchain_desc')}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const ScanIcon = ({className, size}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M3 7V5a2 2 0 0 1 2-2h2"></path>
        <path d="M17 3h2a2 2 0 0 1 2 2v2"></path>
        <path d="M21 17v2a2 2 0 0 1-2 2h-2"></path>
        <path d="M7 21H5a2 2 0 0 1-2-2v-2"></path>
        <rect x="7" y="7" width="10" height="10" rx="1"></rect>
    </svg>
);

const FeatureCard = ({ icon, title, desc }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-xl dark:hover:shadow-cyan-900/20 transition-all"
  >
    <div className="bg-slate-50 dark:bg-slate-900/50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-3">{title}</h3>
    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{desc}</p>
  </motion.div>
);

export default LandingPage;
