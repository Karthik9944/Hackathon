
import React, { useState } from 'react';
import { Gavel, FileText, Send, ShieldCheck, Loader2, Download, Search, CheckCircle2, Clock } from 'lucide-react';
import { draftLegalPetition } from '../services/geminiService';
import { Language, WaterPoint, HealthCase, LegalPetition } from '../types';

interface LegalActionProps {
  lang: Language;
  waterPoints: WaterPoint[];
  healthCases: HealthCase[];
}

const LegalAction: React.FC<LegalActionProps> = ({ lang, waterPoints, healthCases }) => {
  const [drafting, setDrafting] = useState(false);
  const [activePetition, setActivePetition] = useState<LegalPetition | null>(null);

  const [petitions] = useState<LegalPetition[]>([
    {
      id: 'P-001',
      title: 'Chithode Community vs. Industrial Discharge',
      date: '2025-05-12',
      status: 'Submitted',
      targetAuthority: 'TNPCB',
      evidenceCount: 14,
      content: '...'
    },
    {
      id: 'P-002',
      title: 'Pollution in Borewell Zone 4',
      date: '2025-05-20',
      status: 'Processing',
      targetAuthority: 'District Collector',
      evidenceCount: 8,
      content: '...'
    }
  ]);

  const handleDraft = async () => {
    setDrafting(true);
    try {
      const content = await draftLegalPetition({ waterPoints, healthCases }, lang);
      setActivePetition({
        id: 'P-' + Math.floor(Math.random() * 900 + 100),
        title: 'Community Health & Water Protection Petition',
        date: new Date().toISOString().split('T')[0],
        status: 'Draft',
        targetAuthority: 'National Green Tribunal',
        evidenceCount: waterPoints.length + healthCases.length,
        content
      });
    } catch (err) {
      console.error(err);
    } finally {
      setDrafting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h2 className="text-2xl font-bold">Evidence Vault</h2>
                <p className="text-slate-500 text-sm">Bundle your community's observations into a legal weapon.</p>
              </div>
              <div className="bg-slate-900 p-3 rounded-2xl text-white">
                <Gavel size={24} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">Water Evidence</p>
                <p className="text-2xl font-black text-blue-700">{waterPoints.length} Points</p>
              </div>
              <div className="p-4 bg-red-50 rounded-2xl border border-red-100">
                <p className="text-[10px] font-black text-red-400 uppercase tracking-widest mb-1">Health Cases</p>
                <p className="text-2xl font-black text-red-700">{healthCases.length} Cases</p>
              </div>
            </div>

            {!activePetition ? (
              <button 
                onClick={handleDraft}
                disabled={drafting}
                className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:bg-black transition-all shadow-xl shadow-slate-900/10"
              >
                {drafting ? <Loader2 className="animate-spin" /> : <FileText size={24} />}
                {drafting ? 'Bundling Evidence...' : 'Generate Legal Action Report'}
              </button>
            ) : (
              <div className="space-y-4 animate-in fade-in slide-in-from-left-4">
                 <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl max-h-[400px] overflow-y-auto text-sm font-mono leading-relaxed text-slate-700 whitespace-pre-wrap">
                    {activePetition.content}
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <button className="py-4 bg-emerald-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all">
                      <Send size={18} />
                      Send to TNPCB
                    </button>
                    <button className="py-4 bg-white border-2 border-slate-200 text-slate-700 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-all">
                      <Download size={18} />
                      Export Evidence PDF
                    </button>
                 </div>
              </div>
            )}
          </div>
        </div>

        <div className="bg-slate-900 rounded-3xl p-8 text-white flex flex-col">
          <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
             <ShieldCheck className="text-blue-400" size={24} />
             Action Tracker
          </h3>
          
          <div className="flex-1 space-y-6">
             {petitions.map((p) => (
               <div key={p.id} className="p-6 bg-white/5 border border-white/10 rounded-2xl flex justify-between items-center group hover:bg-white/10 transition-all">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                       <span className={`w-2 h-2 rounded-full ${p.status === 'Submitted' ? 'bg-emerald-400' : 'bg-orange-400'}`}></span>
                       <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{p.status}</span>
                    </div>
                    <h4 className="font-bold">{p.title}</h4>
                    <p className="text-xs text-slate-500 mt-1">ID: {p.id} • {p.evidenceCount} Bundled Evidences</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-bold text-slate-400 mb-2">{p.date}</div>
                    <button className="p-2 bg-white/5 rounded-lg text-white hover:bg-white/20">
                       <Search size={16} />
                    </button>
                  </div>
               </div>
             ))}
          </div>

          <div className="mt-8 p-6 bg-blue-600/20 border border-blue-500/30 rounded-2xl">
             <div className="flex gap-4">
               <div className="bg-blue-500 p-3 rounded-xl h-fit">
                  <CheckCircle2 size={24} />
               </div>
               <div>
                 <h4 className="font-bold text-blue-400">Winning Outcome: Erode Case #42</h4>
                 <p className="text-xs text-blue-100/70 mt-1">Following community reporting, TNPCB has ordered a temporary closure of 3 textile units in the Chithode cluster.</p>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalAction;
