
import React, { useState, useEffect } from 'react';
import { TRANSLATIONS } from './constants';
import { Language, WaterPoint, HealthCase } from './types';
import Dashboard from './components/Dashboard';
import VisionAnalyzer from './components/VisionAnalyzer';
import StripReader from './components/StripReader';
import MedicalLinker from './components/MedicalLinker';
import LegalAction from './components/LegalAction';
import IoTMonitor from './components/IoTMonitor';
import Sidebar from './components/Sidebar';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [waterPoints, setWaterPoints] = useState<WaterPoint[]>([]);
  const [healthCases, setHealthCases] = useState<HealthCase[]>([]);

  useEffect(() => {
    const mockPoints: WaterPoint[] = [
      { id: '1', lat: 11.341, lng: 77.717, timestamp: new Date().toISOString(), type: 'Canal', intensity: 85, contaminants: { pH: 4.5, nitrates: 50, chromium: 0.8, lead: 0.1, tds: 1400, turbidity: 45 }, status: 'Critical' },
      { id: '2', lat: 11.350, lng: 77.725, timestamp: new Date().toISOString(), type: 'Borewell', intensity: 60, contaminants: { pH: 5.5, nitrates: 30, chromium: 0.2, lead: 0.05, tds: 900, turbidity: 20 }, status: 'Warning' },
    ];
    setWaterPoints(mockPoints);
    
    const mockCases: HealthCase[] = [
      { id: 'h1', pincode: '638001', waterSource: 'Chithode Canal', diagnosis: 'Gastric Cancer', symptoms: ['Vomiting', 'Weight Loss'], lat: 11.342, lng: 77.718 },
      { id: 'h2', pincode: '638001', waterSource: 'Chithode Canal', diagnosis: 'GI Inflammation', symptoms: ['Pain', 'Nausea'], lat: 11.343, lng: 77.719 },
    ];
    setHealthCases(mockCases);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard lang={lang} waterPoints={waterPoints} healthCases={healthCases} />;
      case 'vision': return <VisionAnalyzer lang={lang} onNewReport={(p) => setWaterPoints(prev => [p, ...prev])} />;
      case 'strip': return <StripReader lang={lang} onNewReport={(p) => setWaterPoints(prev => [p, ...prev])} />;
      case 'medical': return <MedicalLinker lang={lang} onNewCase={(c) => setHealthCases(prev => [c, ...prev])} waterPoints={waterPoints} healthCases={healthCases} />;
      case 'legal': return <LegalAction lang={lang} waterPoints={waterPoints} healthCases={healthCases} />;
      case 'iot': return <IoTMonitor lang={lang} />;
      default: return <Dashboard lang={lang} waterPoints={waterPoints} healthCases={healthCases} />;
    }
  };

  const cycleLanguage = () => {
    if (lang === 'en') setLang('ta');
    else if (lang === 'ta') setLang('hi');
    else setLang('en');
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      <Sidebar 
        lang={lang} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        toggleLang={cycleLanguage} 
      />
      <main className="flex-1 overflow-y-auto p-4 md:p-12">
        <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
            <h1 className={`text-4xl font-black text-slate-900 tracking-tight ${lang === 'ta' || lang === 'hi' ? 'tamil' : ''}`}>
              {TRANSLATIONS[lang].title}
            </h1>
            <p className="text-slate-500 font-medium text-lg">{TRANSLATIONS[lang].motto}</p>
          </div>
          <div className="flex items-center gap-4 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
             <div className="bg-red-50 text-red-600 px-4 py-2 rounded-xl text-xs font-black animate-pulse flex items-center gap-2">
                <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                LIVE ALERT: Chithode Canal 2.4x WHO Toxicity
             </div>
             <div className="h-8 w-px bg-slate-200"></div>
             <button onClick={cycleLanguage} className="p-2 hover:bg-slate-50 rounded-lg text-slate-600 font-bold text-xs uppercase">
                {lang}
             </button>
          </div>
        </header>
        <div className="pb-12">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
