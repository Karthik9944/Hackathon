
import React from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { 
  LayoutDashboard, 
  Camera, 
  Pipette, 
  Stethoscope, 
  Gavel, 
  Activity, 
  Languages,
  Zap,
  X,
  Target
} from 'lucide-react';

interface SidebarProps {
  lang: Language;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  toggleLang: () => void;
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ lang, activeTab, setActiveTab, toggleLang, isOpen, onClose }) => {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: TRANSLATIONS[lang].dashboard },
    { id: 'vision', icon: Camera, label: TRANSLATIONS[lang].vision },
    { id: 'strip', icon: Pipette, label: TRANSLATIONS[lang].strip },
    { id: 'medical', icon: Stethoscope, label: TRANSLATIONS[lang].medical },
    { id: 'legal', icon: Gavel, label: TRANSLATIONS[lang].legal },
    { id: 'iot', icon: Activity, label: TRANSLATIONS[lang].iot },
    { id: 'impact', icon: Target, label: TRANSLATIONS[lang].impact },
  ];

  return (
    <>
      <div 
        className={`fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-slate-950 text-slate-300 flex flex-col border-r border-slate-800 transition-transform duration-300 ease-in-out transform ${
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        <div className="p-8 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/40">
              <Zap className="text-white" size={24} fill="currentColor" />
            </div>
            <h2 className="text-2xl font-black text-white tracking-tighter">AquaVigil AI</h2>
          </div>
          <button onClick={onClose} className="lg:hidden p-2 text-slate-500 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 px-6 space-y-2 mt-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 font-bold ${
                activeTab === item.id 
                  ? 'bg-blue-600 text-white shadow-xl shadow-blue-900/20 translate-x-1' 
                  : 'hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon size={20} className={activeTab === item.id ? 'text-white' : 'text-slate-500'} />
              <span className={lang === 'ta' || lang === 'hi' ? 'tamil text-lg' : ''}>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-8 space-y-4 mt-auto">
          <button 
            onClick={toggleLang}
            className="w-full flex items-center justify-between px-6 py-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
          >
            <div className="flex items-center gap-3">
              <Languages size={18} className="text-blue-400" />
              <span className="text-xs font-bold uppercase tracking-widest">{lang} Mode</span>
            </div>
            <div className="text-[10px] font-black opacity-40 group-hover:opacity-100 transition-opacity">CHANGE</div>
          </button>
          
          <div className="px-6 py-4 bg-blue-500/10 rounded-2xl border border-blue-500/20">
             <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">Community Protection</p>
             <p className="text-[10px] text-slate-500 leading-tight">Secured by Forensic Community AI Engine</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
