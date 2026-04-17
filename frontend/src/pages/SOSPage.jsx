import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, PhoneCall, MapPin, Hospital, Search } from 'lucide-react';

const SOSPage = () => {
  const [locationStr, setLocationStr] = useState('Detecting location...');

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocationStr(`${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`);
        },
        (error) => {
          setLocationStr('New York, NY'); // fallback
        }
      );
    }
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="bg-red-500 rounded-3xl p-8 md:p-12 text-white shadow-2xl shadow-red-500/20 text-center relative overflow-hidden mb-12">
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-red-400 rounded-full blur-3xl opacity-50 z-0"
        />
        <div className="relative z-10">
          <AlertTriangle size={64} className="mx-auto mb-6 text-white" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Emergency SOS</h1>
          <p className="text-red-100 text-lg mb-8 max-w-xl mx-auto">
            If you experience severe side effects or suspect a life-threatening reaction to a medication, seek immediate help.
          </p>
          <button className="bg-white text-red-600 font-bold text-2xl px-12 py-6 rounded-full shadow-xl hover:scale-105 transition-transform flex items-center gap-3 mx-auto">
            <PhoneCall size={28} />
            Call Emergency (112)
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Nearby Hospitals & Poison Control</h2>
          
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input type="text" placeholder="Search hospitals or pharmacies..." className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none" />
          </div>

          <div className="grid gap-6">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-start gap-4 hover:shadow-md transition-shadow cursor-pointer">
              <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-xl text-blue-600 dark:text-blue-400">
                <Hospital size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white">City General Hospital</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-3">2.4 miles away • Open 24/7</p>
                <button className="text-blue-600 dark:text-blue-400 font-semibold flex items-center gap-2 hover:underline">
                  <MapPin size={16} /> Get Directions
                </button>
              </div>
            </div>
            
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-start gap-4 hover:shadow-md transition-shadow cursor-pointer">
              <div className="bg-purple-50 dark:bg-purple-900/30 p-4 rounded-xl text-purple-600 dark:text-purple-400">
                <PhoneCall size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white">Poison Control Center</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-3">Available 24/7 for medical advice</p>
                <p className="text-2xl font-bold text-slate-800 dark:text-white mb-2">1-800-222-1222</p>
                <span className="bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 text-xs px-2 py-1 rounded font-semibold">TOLL FREE</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 h-[500px] bg-slate-200 dark:bg-slate-800 rounded-3xl overflow-hidden shadow-inner relative border border-slate-200 dark:border-slate-700">
           <div className="absolute top-4 left-4 z-10 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-4 py-2 rounded-lg shadow font-medium text-sm text-slate-700 dark:text-slate-300 flex items-center gap-2">
             <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
             Live Map • {locationStr}
           </div>
           {/* Fallback openstreetmap iframe to avoid API key requirements for hackathon */}
           <iframe 
             width="100%" 
             height="100%" 
             style={{ border: 0 }} 
             loading="lazy" 
             allowFullScreen 
             src={`https://www.openstreetmap.org/export/embed.html?bbox=-74.02,40.71,-73.98,40.75&layer=mapnik`}
           ></iframe>
        </div>
      </div>
    </div>
  );
};

export default SOSPage;
