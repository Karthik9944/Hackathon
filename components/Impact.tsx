
import React from 'react';
import { Target, TrendingUp, Shield, Users, TreePine, ArrowUpRight, HeartPulse, Gavel, Droplets, Globe, Star } from 'lucide-react';
import { Language } from '../types';

const Impact: React.FC<{ lang: Language }> = ({ lang }) => {
  const metrics = [
    { label: 'Legal Accountability', value: '12+', change: '+4 this month', description: 'Industrial units served notices based on community forensic evidence.', icon: Shield, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Early Detection', value: '82%', change: '+15%', description: 'Increase in gastric symptoms reported at "pre-cancerous" stages.', icon: HeartPulse, color: 'text-rose-500', bg: 'bg-rose-50' },
    { label: 'Citizen Scientists', value: '450', change: 'Erode Cluster', description: 'Active residents trained in AI vision and test strip reporting.', icon: Users, color: 'text-purple-500', bg: 'bg-purple-50' },
    { label: 'Eco Restoration', value: '2.4km', change: 'Canal Stretch', description: 'Distance of Chithode Canal showing reduction in industrial dye concentration.', icon: TreePine, color: 'text-emerald-500', bg: 'bg-emerald-50' },
  ];

  const longTermGoals = [
    {
      title: "Forensic Deterrence",
      icon: Gavel,
      color: "text-blue-600",
      description: "In the long run, AquaVigil AI creates a state of Forensic Deterrence where industrial polluters can no longer discharge toxic effluents with plausible deniability, ultimately driving the adoption of Zero Liquid Discharge (ZLD) systems."
    },
    {
      title: "Predictive Health Resilience",
      icon: Target,
      color: "text-rose-600",
      description: "By building Predictive Health Resilience, the platform shifts marginalized communities from terminal care to early-stage prevention by mapping pollution spikes against emerging symptoms."
    },
    {
      title: "Policy & Regulatory Reform",
      icon: Shield,
      color: "text-purple-600",
      description: "Our prototype enables Policy & Regulatory Reform by empowering citizens to present crowdsourced, legal-grade forensic data that environmental courts can no longer ignore."
    },
    {
      title: "Ecological Restoration",
      icon: Droplets,
      color: "text-emerald-600",
      description: "Ultimately, the cumulative impact is the Ecological Restoration of the Chithode Canal and Erode's groundwater, securing a toxic-free agricultural future for the next generation."
    }
  ];

  const sdgs = [
    { 
      id: 6, 
      name: "Clean Water & Sanitation", 
      target: "Primary Goal: Target 6.3", 
      color: "bg-sky-500", 
      isPrimary: true,
      desc: "AquaVigil AI is primarily anchored in SDG 6 as it establishes a community-led surveillance network to stop the dumping of hazardous textile dyes and untreated industrial effluents into the Chithode Canal." 
    },
    { 
      id: 3, 
      name: "Good Health & Well-being", 
      target: "Secondary Impact: Target 3.9", 
      color: "bg-emerald-500", 
      isPrimary: false,
      desc: "The project directly serves SDG 3 by identifying toxic chemical spikes that correlate with the high incidence of gastrointestinal cancers and other waterborne illnesses in the Erode region." 
    },
    { 
      id: 16, 
      name: "Peace, Justice & Institutions", 
      target: "Systemic Shift: Target 16.3", 
      color: "bg-blue-800", 
      isPrimary: false,
      desc: "Finally, the solution champions SDG 16 by providing marginalized citizens with the forensic technical leverage needed to secure legal accountability and environmental justice." 
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-16 py-4">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-100 rounded-full text-blue-600 text-xs font-black uppercase tracking-widest">
           Impact & Insights
        </div>
        <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">The Vision for <br/><span className="text-blue-600">Environmental Justice</span></h2>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg">
          AquaVigil AI is more than a tool; it's a systemic shift from anecdotal complaints to actionable forensic intelligence for the Erode community.
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((m, i) => (
          <div key={i} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className={`${m.bg} ${m.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6`}>
              <m.icon size={28} />
            </div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">{m.label}</h3>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-4xl font-black text-slate-800">{m.value}</span>
              <span className="text-xs font-bold text-emerald-500 flex items-center gap-0.5">
                <ArrowUpRight size={12} />
                {m.change}
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">{m.description}</p>
          </div>
        ))}
      </div>

      {/* SDG Alignment Section */}
      <div className="bg-white rounded-[3rem] p-8 md:p-12 border border-slate-200 shadow-sm overflow-hidden relative">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
          <Globe size={180} />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <Globe size={20} />
            </div>
            <h3 className="text-2xl font-black text-slate-900">Relevant Sustainable Development Goals</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sdgs.map((sdg) => (
              <div key={sdg.id} className={`p-6 rounded-[2rem] border transition-all group flex flex-col h-full ${sdg.isPrimary ? 'bg-blue-50/50 border-blue-200 shadow-lg shadow-blue-900/5' : 'border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-md'}`}>
                <div className="flex justify-between items-start mb-6">
                  <div className={`${sdg.color} w-12 h-12 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-slate-200 group-hover:scale-110 transition-transform`}>
                    {sdg.id}
                  </div>
                  {sdg.isPrimary && (
                    <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter flex items-center gap-1">
                      <Star size={10} fill="currentColor" /> Primary Anchor
                    </div>
                  )}
                </div>
                <h4 className="font-black text-slate-900 mb-2">{sdg.name}</h4>
                <p className={`text-xs font-bold uppercase tracking-wider mb-3 ${sdg.isPrimary ? 'text-blue-700' : 'text-slate-500'}`}>{sdg.target}</p>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">{sdg.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Long-Term Impact & Benefits */}
      <div className="space-y-8">
        <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3">
          <TrendingUp className="text-blue-600" />
          Long-Term Impact & Benefits
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {longTermGoals.map((goal, i) => (
            <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-200 flex gap-6 hover:border-blue-200 transition-colors group">
              <div className={`${goal.color} bg-slate-50 w-12 h-12 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                <goal.icon size={24} />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 mb-1">{goal.title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed">{goal.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Impact;
