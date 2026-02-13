
import React, { useState, useEffect } from 'react';
import { Activity, Gauge, Thermometer, Wind, RefreshCw, Radio, Zap, Waves, AlertTriangle } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

const IoTMonitor: React.FC<{ lang: string }> = ({ lang }) => {
  const [data, setData] = useState<any[]>([]);
  const [nodes, setNodes] = useState([
    { id: 'Node-1', name: 'River Inlet', status: 'Online', val: 1200 },
    { id: 'Node-2', name: 'Village Well A', status: 'Alert', val: 1850 },
    { id: 'Node-3', name: 'Canal Outlet', status: 'Online', val: 940 },
  ]);

  useEffect(() => {
    const initial = Array.from({ length: 30 }, (_, i) => ({
      time: i + ':00',
      tds: 1100 + Math.random() * 400,
      ph: 5.5 + Math.random() * 2,
      oxygen: 4 + Math.random() * 4
    }));
    setData(initial);

    const timer = setInterval(() => {
      setData(prev => [
        ...prev.slice(1),
        {
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          tds: 1100 + Math.random() * 400,
          ph: 5.5 + Math.random() * 2,
          oxygen: 4 + Math.random() * 4
        }
      ]);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'TDS (Total Solids)', val: '1420', unit: 'ppm', icon: Gauge, color: 'text-blue-500', bg: 'bg-blue-50' },
          { label: 'Conductivity', val: '2.4', unit: 'ms/cm', icon: Zap, color: 'text-emerald-500', bg: 'bg-emerald-50' },
          { label: 'Dissolved Oxygen', val: '4.2', unit: 'mg/L', icon: Waves, color: 'text-sky-500', bg: 'bg-sky-50' },
          { label: 'Network Health', val: '98%', unit: 'Active', icon: Radio, color: 'text-purple-500', bg: 'bg-purple-50' },
        ].map((m, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 flex flex-col justify-between">
            <div className="flex justify-between items-center mb-6">
               <div className={`${m.bg} ${m.color} p-3 rounded-2xl`}>
                 <m.icon size={20} />
               </div>
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{m.label}</span>
            </div>
            <div className="flex items-baseline gap-1">
               <span className="text-4xl font-black text-slate-800">{m.val}</span>
               <span className="text-xs font-bold text-slate-400">{m.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
           <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-xl font-bold">Predictive Toxicity Timeline</h3>
                <p className="text-sm text-slate-500">Real-time multisensor data from the 'Water Protection Squad' network.</p>
              </div>
              <div className="flex gap-4">
                 <span className="flex items-center gap-1 text-xs font-bold text-blue-500">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div> TDS
                 </span>
                 <span className="flex items-center gap-1 text-xs font-bold text-emerald-500">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div> pH
                 </span>
              </div>
           </div>

           <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorTds" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorOxygen" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="time" hide />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="tds" 
                    stroke="#3b82f6" 
                    strokeWidth={4} 
                    fillOpacity={1} 
                    fill="url(#colorTds)" 
                    animationDuration={1500}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="oxygen" 
                    stroke="#10b981" 
                    strokeWidth={4} 
                    fillOpacity={1} 
                    fill="url(#colorOxygen)" 
                    animationDuration={1500}
                  />
                </AreaChart>
              </ResponsiveContainer>
           </div>
        </div>

        <div className="space-y-6">
           <div className="bg-slate-900 rounded-3xl p-8 text-white h-full">
              <h3 className="text-xl font-bold mb-8">Node Surveillance</h3>
              <div className="space-y-6">
                 {nodes.map((node) => (
                   <div key={node.id} className="p-5 bg-white/5 border border-white/10 rounded-2xl">
                      <div className="flex justify-between items-center mb-4">
                        <h4 className="font-bold">{node.name}</h4>
                        <span className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase ${node.status === 'Alert' ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                          {node.status}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                         <div className="text-2xl font-black text-slate-100">{node.val} <span className="text-xs text-slate-500 font-bold">ppm</span></div>
                         <div className="w-12 h-12 flex items-center justify-center">
                            <Activity className={node.status === 'Alert' ? 'text-red-500 animate-pulse' : 'text-slate-700'} size={24} />
                         </div>
                      </div>
                   </div>
                 ))}
              </div>

              <div className="mt-8 p-6 bg-red-500/10 border border-red-500/20 rounded-2xl flex gap-4">
                 <AlertTriangle className="text-red-500 shrink-0" />
                 <div>
                    <h5 className="text-sm font-bold text-red-400">Night Discharge Detected</h5>
                    <p className="text-xs text-slate-400 mt-1">Sensor #2 detected a sudden TDS spike (800 -> 2400) at 02:14 AM. Logged as evidence.</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default IoTMonitor;
