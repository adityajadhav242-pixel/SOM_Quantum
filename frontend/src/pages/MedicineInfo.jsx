import React, { useState } from 'react';
import { Search, Info, AlertOctagon, HeartPulse, CheckCircle, User, Baby, Activity } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const MedicineInfo = () => {
  const { t } = useAppContext();
  const [query, setQuery] = useState('');
  const [selectedAge, setSelectedAge] = useState('Adult');
  
  // Mock Data (Expanded)
  const medicines = [
    { 
      id: 1, name: 'Amoxicillin 500mg', uses: 'Treats bacterial infections', sideEffects: 'Nausea, vomiting, diarrhea', 
      dosages: { Child: '250mg once a day', Adult: '500mg twice a day', Elderly: '250mg twice a day' },
      safeUsage: 'Take with food to reduce stomach upset. Complete full course.', warnings: 'Do not use if allergic to penicillin.', type: 'Safe' 
    },
    { 
      id: 2, name: 'Ibuprofen 400mg', uses: 'Pain relief, fever reduction', sideEffects: 'Stomach pain, heartburn', 
      dosages: { Child: 'Not recommended under 12 without prescription', Adult: '400mg every 4-6 hours', Elderly: '200mg every 6 hours' },
      safeUsage: 'Do not exceed 3200mg/day.', warnings: 'May increase risk of heart attack if used long-term.', type: 'Caution' 
    },
    { 
      id: 3, name: 'Paracetamol 500mg', uses: 'Fever reducer, pain reliever', sideEffects: 'Liver damage if taken in excess', 
      dosages: { Child: '250mg every 6 hours', Adult: '500mg every 4-6 hours', Elderly: '500mg every 6 hours' },
      safeUsage: 'Do not exceed 4000mg/day.', warnings: 'Avoid alcohol while taking this medication.', type: 'Safe' 
    },
    { 
      id: 4, name: 'Lisinopril 10mg', uses: 'Treats high blood pressure', sideEffects: 'Dry cough, dizziness, headache', 
      dosages: { Child: 'Not recommended', Adult: '10mg once a day', Elderly: '5mg once a day' },
      safeUsage: 'Take at the same time every day. Drink plenty of water.', warnings: 'Do not use during pregnancy.', type: 'Caution' 
    },
    { 
      id: 5, name: 'Metformin 500mg', uses: 'Controls high blood sugar (Type 2 Diabetes)', sideEffects: 'Nausea, stomach upset, metallic taste', 
      dosages: { Child: 'Consult pediatric endocrinologist', Adult: '500mg twice a day with meals', Elderly: '500mg once a day' },
      safeUsage: 'Always take with meals to prevent stomach pain.', warnings: 'Risk of lactic acidosis. Avoid excessive alcohol.', type: 'Caution' 
    },
    { 
      id: 6, name: 'Cetirizine 10mg', uses: 'Relieves allergy symptoms', sideEffects: 'Drowsiness, dry mouth', 
      dosages: { Child: '5mg once a day', Adult: '10mg once a day', Elderly: '5mg once a day' },
      safeUsage: 'Best taken in the evening as it may cause drowsiness.', warnings: 'Do not drive or operate heavy machinery if drowsy.', type: 'Safe' 
    },
    { 
      id: 7, name: 'Omeprazole 20mg', uses: 'Treats acid reflux and ulcers', sideEffects: 'Headache, stomach pain, gas', 
      dosages: { Child: 'Consult doctor', Adult: '20mg once a day before breakfast', Elderly: '20mg once a day before breakfast' },
      safeUsage: 'Swallow whole, do not crush or chew.', warnings: 'Long-term use may increase risk of bone fractures.', type: 'Safe' 
    },
    { 
      id: 8, name: 'Azithromycin 250mg', uses: 'Treats respiratory and skin infections', sideEffects: 'Diarrhea, nausea, abdominal pain', 
      dosages: { Child: 'Based on body weight (mg/kg)', Adult: '500mg day 1, then 250mg for 4 days', Elderly: 'Same as adult' },
      safeUsage: 'Take exactly as prescribed even if symptoms improve.', warnings: 'May cause irregular heart rhythm in high-risk patients.', type: 'Caution' 
    }
  ];

  const filtered = medicines.filter(m => m.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-4">Medicine Dictionary</h1>
        <p className="text-slate-600 dark:text-slate-400">Search for medicines to learn about their uses, side effects, and safe usage guidelines.</p>
        
        <div className="max-w-2xl mx-auto mt-8 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search medicine name..." 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 outline-none transition-all shadow-sm"
            />
          </div>
          <div className="relative w-full sm:w-48 shrink-0">
             <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
             <select 
               value={selectedAge} 
               onChange={(e) => setSelectedAge(e.target.value)}
               className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 outline-none transition-all shadow-sm appearance-none cursor-pointer"
             >
               <option value="Child">Child</option>
               <option value="Adult">Adult</option>
               <option value="Elderly">Elderly</option>
             </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map(med => (
          <div key={med.id} className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-slate-100 dark:border-slate-700 relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-50 dark:bg-cyan-900/10 rounded-bl-full -z-10 transition-transform group-hover:scale-110"></div>
             
             <div className="flex justify-between items-start mb-6">
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white">{med.name}</h3>
                {med.type === 'Safe' ? (
                  <span className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 border border-green-200 dark:border-green-800">
                    <CheckCircle size={14} /> Safe
                  </span>
                ) : (
                  <span className="bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 border border-orange-200 dark:border-orange-800">
                    <AlertOctagon size={14} /> Caution
                  </span>
                )}
             </div>
             
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <div className="text-sm font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1 mb-1"><HeartPulse size={16} /> Uses</div>
                    <p className="text-slate-700 dark:text-slate-300 text-sm">{med.uses}</p>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1 mb-1"><Info size={16} /> Side Effects</div>
                    <p className="text-slate-700 dark:text-slate-300 text-sm">{med.sideEffects}</p>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1 mb-1"><CheckCircle size={16} /> Safe Usage</div>
                    <p className="text-slate-700 dark:text-slate-300 text-sm">{med.safeUsage}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-cyan-50 dark:bg-slate-900/50 p-4 rounded-xl border border-cyan-100 dark:border-slate-700">
                    <div className="text-sm font-bold text-cyan-700 dark:text-cyan-400 flex items-center justify-between mb-2">
                       <span className="flex items-center gap-1"><Activity size={16} /> Dosage ({selectedAge})</span>
                       {selectedAge === 'Child' ? <Baby size={18} /> : <User size={18} />}
                    </div>
                    <p className="text-slate-800 dark:text-slate-200 font-semibold">{med.dosages[selectedAge]}</p>
                  </div>

                  <div className="p-4 bg-red-50 dark:bg-red-900/10 rounded-xl border border-red-100 dark:border-red-900/30">
                    <div className="text-sm font-semibold text-red-600 dark:text-red-400 flex items-center gap-1 mb-1"><AlertOctagon size={16} /> Warnings</div>
                    <p className="text-red-700 dark:text-red-300 text-sm font-medium leading-snug">{med.warnings}</p>
                  </div>
                </div>
             </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center py-16 text-slate-500 text-lg">
            No medicines found matching "{query}"
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicineInfo;
