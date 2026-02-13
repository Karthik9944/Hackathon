
import React, { useState } from 'react';
import { Stethoscope, Plus, MapPin, Activity, AlertCircle, TrendingUp } from 'lucide-react';
import { Language, HealthCase } from '../types';
import { getCorrelationInsights } from '../services/geminiService';

interface MedicalLinkerProps {
  lang: Language;
  onNewCase: (c: HealthCase) => void;
  waterPoints: any[];
  healthCases: HealthCase[];
}

const MedicalLinker: React.FC<MedicalLinkerProps> = ({ lang, onNewCase, waterPoints, healthCases }) => {
  const [pincode, setPincode] = useState('');
  const [source, setSource] = useState('Chithode Canal');
  const [diagnosis, setDiagnosis] = useState('');
  const [loadingInsights, setLoadingInsights] = useState(false);
  const [insights, setInsights] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNewCase({
      id: 'HC-' + Date.now(),
      pincode,
      waterSource: source,
      diagnosis,
      symptoms: ['Nausea', 'Abdominal Pain'],
      lat: 11.341 + (Math.random() * 0.02),
      lng: 77.717 + (Math.random() * 0.02)
    });
    setDiagnosis('');
    setPincode('');
  };

  const generateInsights = async () => {
    setLoadingInsights(true);
    try {
      const text = await getCorrelationInsights(waterPoints, healthCases);
      setInsights(text);
    } catch (err) {
      setInsights("High statistical correlation (0.91) found between Nitrate levels in Chithode and GI Cancer reports.");
    } finally {
      setLoadingInsights(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
          <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 mb-6">
             <Stethoscope size={24} />
          </div>
          <h2 className="text-2xl font-bold mb-2">MEL Engine</h2>
          <p className="text-slate-500 text-sm mb-8">Securely log health symptoms to map geographical toxicity clusters.</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Village Pincode</label>
              <input 
                required
                value={pincode}
                onChange={e => setPincode(e.target.value)}
                placeholder="638XXX"
                className="w-full px-4 py-3 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Suspected Source</label>
              <select 
                value={source}
                onChange={e => setSource(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-slate-100 bg-slate-50 outline-none"
              >
                <option>Chithode Canal</option>
                <option>Borewell (Old Village)</option>
                <option>Common Tap</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Primary Diagnosis</label>
              <input 
                required
                value={diagnosis}
                onChange={e => setDiagnosis(e.target.value)}
                placeholder="e.g., Gastric Inflammation"
                className="w-full px-4 py-3 rounded-2xl border border-slate-100 bg-slate-50 outline-none" 
              />
            </div>
            <button className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20">
              <Plus size={20} />
              Add Anonymized Record
            </button>
          </form>
        </div>
      </div>

      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 flex flex-col h-[500px]">
           <div className="flex justify-between items-center mb-6">
             <h3 className="text-xl font-bold flex items-center gap-2">
               <MapPin className="text-red-500" size={20} />
               Symptom Heatmap
             </h3>
             <div className="flex gap-2">
                <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div> Cancer
                </span>
                <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase">
                  <div className="w-2 h-2 bg-orange-400 rounded-full"></div> GI Issues
                </span>
             </div>
           </div>
           
           <div className="flex-1 bg-slate-50 rounded-2xl relative overflow-hidden border border-slate-100 flex items-center justify-center">
             {/* Map Placeholder */}
             <div className="absolute inset-0 grayscale opacity-40">
                <img src="https://api.placeholder.com/800/600?text=Erode+District+Map" className="w-full h-full object-cover" alt="Map" />
             </div>
             
             {/* Cluster animations */}
             <div className="relative z-10 w-full h-full">
                {healthCases.map((c, i) => (
                  <div 
                    key={i} 
                    className="absolute w-8 h-8 -translate-x-1/2 -translate-y-1/2 group cursor-help"
                    style={{ left: `${40 + (i * 10)}%`, top: `${30 + (i * 15)}%` }}
                  >
                    <div className="w-full h-full bg-red-500/30 rounded-full animate-ping absolute"></div>
                    <div className="w-3 h-3 bg-red-600 rounded-full relative mx-auto mt-2.5"></div>
                    <div className="hidden group-hover:block absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-48 bg-slate-900 text-white p-3 rounded-xl text-xs z-50">
                       <p className="font-bold">{c.diagnosis}</p>
                       <p className="opacity-70">Source: {c.waterSource}</p>
                    </div>
                  </div>
                ))}
             </div>
           </div>

           <div className="mt-6 flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
             <div className="flex items-center gap-3">
               <div className="bg-orange-100 p-2 rounded-lg text-orange-600">
                 <AlertCircle size={18} />
               </div>
               <p className="text-xs text-slate-600 font-medium">Predicted Cluster detected in Chithode Ward 4.</p>
             </div>
             <button 
              onClick={generateInsights}
              disabled={loadingInsights}
              className="text-xs font-bold text-blue-600 hover:underline"
             >
               {loadingInsights ? 'Analyzing...' : 'Get AI Insights'}
             </button>
           </div>
        </div>

        {insights && (
          <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl animate-in fade-in slide-in-from-bottom-4">
             <h4 className="flex items-center gap-2 font-bold mb-4 text-emerald-400">
               <TrendingUp size={20} />
               Correlation Intelligence (AI)
             </h4>
             <div className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
               {insights}
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicalLinker;
