
import React, { useState, useRef } from 'react';
import { Camera, Upload, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { analyzeWaterImage } from '../services/geminiService';
import { Language, WaterPoint } from '../types';

interface VisionAnalyzerProps {
  lang: Language;
  onNewReport: (p: WaterPoint) => void;
}

const VisionAnalyzer: React.FC<VisionAnalyzerProps> = ({ lang, onNewReport }) => {
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const startAnalysis = async () => {
    if (!image) return;
    setLoading(true);
    try {
      const data = await analyzeWaterImage(image);
      setResult(data);
      
      // Fix: Add missing properties to satisfy WaterPoint type and use correct response fields
      const newPoint: WaterPoint = {
        id: Math.random().toString(36).substr(2, 9),
        lat: 11.341, // Defaulting for demo
        lng: 77.717,
        timestamp: new Date().toISOString(),
        type: 'Canal',
        intensity: data.overall_intensity,
        contaminants: {
           pH: 6.5,
           nitrates: 0,
           chromium: 0,
           lead: 0,
           tds: 1400, // Default values for required properties
           turbidity: 45
        },
        visualEvidence: image,
        status: data.overall_intensity > 75 ? 'Critical' : data.overall_intensity > 40 ? 'Warning' : 'Safe'
      };
      onNewReport(newPoint);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-6 text-slate-800">Visual Evidence Analyzer</h2>
        <p className="text-slate-500 mb-8">
          Upload a photo of colored water or residue on your household utensils. 
          The AI will analyze the color spectrum to identify industrial dyes and metals.
        </p>

        {!image ? (
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-300 rounded-3xl h-64 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-colors group"
          >
            <div className="bg-slate-100 p-4 rounded-full group-hover:scale-110 transition-transform">
              <Camera className="text-slate-400" size={32} />
            </div>
            <span className="mt-4 text-slate-500 font-medium">Capture or Upload Image</span>
            <input 
              type="file" 
              className="hidden" 
              ref={fileInputRef} 
              accept="image/*" 
              onChange={handleFileChange} 
            />
          </div>
        ) : (
          <div className="relative rounded-3xl overflow-hidden border border-slate-200">
            <img src={image} className="w-full h-80 object-cover" alt="Captured evidence" />
            <button 
              onClick={() => setImage(null)}
              className="absolute top-4 right-4 bg-white/90 backdrop-blur p-2 rounded-full shadow-lg"
            >
              <Upload size={18} className="text-slate-700" />
            </button>
          </div>
        )}

        {image && !result && (
          <button
            onClick={startAnalysis}
            disabled={loading}
            className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-600/20 disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" /> : <CheckCircle size={20} />}
            {loading ? 'Analyzing Spectrum...' : 'Analyze Evidence'}
          </button>
        )}

        {result && (
          <div className="mt-8 space-y-4 animate-in fade-in slide-in-from-bottom-4">
            <div className={`p-4 rounded-2xl border flex items-start gap-4 ${result.overall_intensity > 70 ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'}`}>
              <AlertCircle className={result.overall_intensity > 70 ? 'text-red-500' : 'text-green-500'} size={24} />
              <div>
                <h4 className="font-bold">Analysis Result: Intensity {result.overall_intensity}%</h4>
                <p className="text-sm text-slate-600">{result.medical_risk}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {result.contaminants.map((c: any, i: number) => (
                <div key={i} className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <span className="text-xs font-bold text-slate-400 uppercase">{c.name}</span>
                  <p className="text-lg font-bold text-slate-800">{c.level}</p>
                  <div className="w-full bg-slate-200 h-1 mt-2 rounded-full overflow-hidden">
                    <div className="bg-blue-500 h-full" style={{ width: `${c.hazard_rating * 10}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
            
            <button 
              onClick={() => { setResult(null); setImage(null); }}
              className="w-full py-3 text-blue-600 font-medium hover:bg-blue-50 rounded-xl"
            >
              Analyze Another Sample
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default VisionAnalyzer;
