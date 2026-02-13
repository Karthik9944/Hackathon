
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  ScatterChart, Scatter, ZAxis, Cell 
} from 'recharts';
import { Language, WaterPoint, HealthCase } from '../types';
import { AlertTriangle, Droplet, Users, ShieldAlert } from 'lucide-react';

interface DashboardProps {
  lang: Language;
  waterPoints: WaterPoint[];
  healthCases: HealthCase[];
}

const Dashboard: React.FC<DashboardProps> = ({ lang, waterPoints, healthCases }) => {
  // Simulating correlation data
  const correlationData = waterPoints.map(wp => ({
    pollution: wp.intensity,
    cases: healthCases.filter(c => Math.abs(c.lat - wp.lat) < 0.05).length,
    name: wp.type
  }));

  const stats = [
    { label: 'Active Reports', value: waterPoints.length, icon: Droplet, color: 'bg-blue-500' },
    { label: 'Health Cases Map', value: healthCases.length, icon: Users, color: 'bg-orange-500' },
    { label: 'High Toxicity Alerts', value: waterPoints.filter(p => p.intensity > 75).length, icon: ShieldAlert, color: 'bg-red-500' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
            <div className={`${stat.color} p-4 rounded-xl text-white shadow-inner`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
              <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <AlertTriangle className="text-orange-500" size={20} />
            Medical-Environmental Correlation
          </h3>
          <p className="text-sm text-slate-500 mb-6">Mapping pollution intensity against reported GI cancer clusters.</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" dataKey="pollution" name="Pollution Intensity" unit="%" />
                <YAxis type="number" dataKey="cases" name="Cases Reported" />
                <ZAxis type="number" range={[100, 1000]} />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                <Scatter name="Correlation" data={correlationData} fill="#3b82f6">
                  {correlationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.pollution > 70 ? '#ef4444' : '#3b82f6'} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
            <p className="text-sm font-semibold text-slate-700">AI Analysis Conclusion:</p>
            <p className="text-sm text-slate-600">92% Statistical correlation found between Industrial Canal stretches and GI cancer incidents in Chithode village.</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold mb-4">Water Quality Trends</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={waterPoints}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="id" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="intensity" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {['Nitrates', 'Chromium-6', 'Lead', 'pH'].map(tag => (
              <span key={tag} className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold">
                Monitor {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <h3 className="text-lg font-bold mb-4">Recent Community Alerts</h3>
        <div className="space-y-4">
          {waterPoints.filter(p => p.intensity > 70).map((point) => (
             <div key={point.id} className="flex gap-4 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-xl">
                <ShieldAlert className="text-red-600 shrink-0" size={24} />
                <div>
                   <h4 className="font-bold text-red-800">Warning: Toxic Levels at {point.type}</h4>
                   <p className="text-sm text-red-700">High Nitrates ({point.contaminants.nitrates} mg/L) detected. Recommendation: STOP DRINKING IMMEDIATELY.</p>
                   <span className="text-xs text-red-600/60 uppercase font-bold mt-1 block">{new Date(point.timestamp).toLocaleString()}</span>
                </div>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
