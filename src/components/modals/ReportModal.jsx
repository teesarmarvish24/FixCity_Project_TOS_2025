import React, { useState } from 'react';
import { X, Camera, AlertTriangle, CheckCircle, Loader } from 'lucide-react';
import { analyzeReportWithAI } from '../../services/aiService';

const ReportModal = ({ isOpen, onClose, onSubmit }) => {
  if (!isOpen) return null;
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ category: '', description: '', location: '', isSecurityThreat: false });
  const [aiData, setAiData] = useState(null);
  const [loading, setLoading] = useState(false);

  const categories = ['Potholes', 'Waste', 'Drainage', 'Lights'];

  const handleAnalyze = async () => {
    setLoading(true);
    const result = await analyzeReportWithAI(formData.category, "Lagos");
    setAiData(result);
    setLoading(false);
    setStep(3);
  };

  const handleSubmit = () => {
    onSubmit({ ...formData, ...aiData, id: Date.now() });
    onClose();
    setStep(1);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl border border-gray-200 dark:border-slate-700 p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400"><X size={24}/></button>
        
        {step === 1 && (
          <div className="grid grid-cols-2 gap-4 mt-8">
            {categories.map(cat => (
              <button key={cat} onClick={() => { setFormData({...formData, category: cat}); setStep(2); }} className="p-6 bg-gray-50 dark:bg-slate-800 rounded-xl text-slate-900 dark:text-white font-bold hover:bg-blue-600 hover:text-white transition">
                {cat}
              </button>
            ))}
          </div>
        )}

        {step === 2 && (
          <div className="text-center mt-8">
            <div className="border-2 border-dashed border-gray-300 dark:border-slate-700 rounded-xl p-8 mb-4">
              <Camera size={40} className="mx-auto text-blue-500 mb-2"/>
              <p className="text-slate-900 dark:text-white">Take Photo</p>
            </div>
            <div className="flex items-center justify-between bg-gray-50 dark:bg-slate-800 p-3 rounded-lg mb-4">
              <span className="text-slate-900 dark:text-white flex gap-2"><AlertTriangle className="text-red-500"/> Security Threat</span>
              <input type="checkbox" onChange={e => setFormData({...formData, isSecurityThreat: e.target.checked})} />
            </div>
            <button onClick={handleAnalyze} disabled={loading} className="w-full bg-blue-600 py-3 rounded-lg text-white font-bold">
              {loading ? <Loader className="animate-spin mx-auto"/> : "Analyze with AI"}
            </button>
          </div>
        )}

        {step === 3 && aiData && (
          <div className="mt-8">
            <div className="bg-gray-50 dark:bg-slate-800 p-4 rounded-lg mb-4">
              <p className="text-gray-500 text-xs uppercase">Est. Cost</p>
              <p className="text-2xl text-green-500 font-mono font-bold">{aiData.estimatedCost}</p>
            </div>
            <button onClick={handleSubmit} className="w-full bg-green-600 py-3 rounded-lg text-white font-bold flex justify-center gap-2">
              <CheckCircle/> Submit Report
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
export default ReportModal;