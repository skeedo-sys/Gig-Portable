
import React, { useState } from 'react';
import { UserProfile } from '../types';

interface OnboardingProps {
  onComplete: (user: UserProfile) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [isVerifying, setIsVerifying] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', platforms: [] as string[] });

  const platformsList = [
    { id: 'uber', name: 'Uber', icon: 'drive_eta' },
    { id: 'upwork', name: 'Upwork', icon: 'work_history' },
    { id: 'doordash', name: 'DoorDash', icon: 'delivery_dining' },
    { id: 'fiverr', name: 'Fiverr', icon: 'design_services' }
  ];

  const handleTogglePlatform = (id: string) => {
    setFormData(prev => ({ ...prev, platforms: prev.platforms.includes(id) ? prev.platforms.filter(p => p !== id) : [...prev.platforms, id] }));
  };

  const startVerification = () => {
    setIsVerifying(true);
    setTimeout(() => { setIsVerifying(false); setStep(3); }, 2000);
  };

  return (
    <div className="min-h-[calc(100vh-56px)] flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4">
      <div className={`w-full bg-white dark:bg-slate-900 p-8 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xl transition-all duration-300 ${step === 3 ? 'max-w-3xl' : 'max-w-md'}`}>
        <div className="mb-8 flex items-center gap-4">
           {[1, 2, 3].map(s => (
             <div key={s} className={`h-1 flex-1 rounded-full transition-colors ${s <= step ? 'bg-brand' : 'bg-slate-100 dark:bg-slate-800'}`}></div>
           ))}
        </div>

        {step === 1 && (
          <div className="space-y-6">
            <header className="space-y-1">
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">Gig Credit Passport</h1>
              <p className="text-xs text-slate-500 font-medium">Create your portable financial identity.</p>
            </header>
            <div className="space-y-4">
              <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-xs focus:ring-1 focus:ring-brand outline-none" placeholder="Legal Full Name" />
              <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-xs focus:ring-1 focus:ring-brand outline-none" placeholder="Active Email Address" />
            </div>
            <button disabled={!formData.name || !formData.email} onClick={() => setStep(2)} className="w-full bg-slate-900 text-white text-[11px] font-bold uppercase tracking-[0.2em] py-4 rounded shadow-md disabled:opacity-50">Continue</button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <header className="space-y-1">
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">Platform Nodes</h1>
              <p className="text-xs text-slate-500 font-medium">Sync your earnings streams to establish a score.</p>
            </header>
            <div className="grid grid-cols-2 gap-3">
              {platformsList.map(p => (
                <button key={p.id} onClick={() => handleTogglePlatform(p.id)} className={`flex items-center gap-3 px-4 py-3 rounded border-2 transition-all ${formData.platforms.includes(p.id) ? 'border-brand bg-brand/5 text-brand' : 'border-slate-100 dark:border-slate-800 text-slate-400 hover:border-slate-200'}`}>
                  <span className="material-symbols-outlined text-[20px]">{p.icon}</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest">{p.name}</span>
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="flex-1 bg-slate-50 dark:bg-slate-800 text-slate-500 font-bold py-4 rounded text-[11px] uppercase tracking-widest">Back</button>
              <button disabled={formData.platforms.length === 0 || isVerifying} onClick={startVerification} className="flex-[2] bg-brand text-white font-bold py-4 rounded text-[11px] uppercase tracking-widest shadow-lg shadow-brand/20 flex items-center justify-center gap-2">
                {isVerifying ? 'Syncing...' : 'Verify History'}
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-10 animate-in fade-in zoom-in-95 duration-500">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-slate-100 dark:border-slate-800 pb-8">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="size-8 bg-success/10 text-success rounded flex items-center justify-center"><span className="material-symbols-outlined text-[20px]">verified</span></div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Analysis Complete</h1>
                </div>
                <p className="text-xs text-slate-500 font-medium">Income verification established across {formData.platforms.length} platform(s).</p>
              </div>
              <div className="text-center bg-slate-900 px-6 py-4 rounded-lg shadow-xl border border-white/5">
                 <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">Gig Score Index</p>
                 <p className="text-3xl font-bold text-brand">742</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-10">
               <div className="space-y-4">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Stream Verification</h3>
                  <div className="space-y-2">
                    {formData.platforms.map((pId) => (
                      <div key={pId} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-800">
                         <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-slate-400 text-[18px]">{pId === 'uber' ? 'drive_eta' : 'work'}</span>
                            <span className="text-xs font-bold text-slate-800 dark:text-white capitalize">{pId} API</span>
                         </div>
                         <span className="text-[9px] font-bold text-success uppercase">Verified</span>
                      </div>
                    ))}
                  </div>
               </div>
               <div className="space-y-4">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Credit Capacity</h3>
                  <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-800 space-y-4">
                     <div><p className="text-[9px] font-bold text-slate-400 uppercase">Available BNPL Limit</p><p className="text-3xl font-bold text-slate-900 dark:text-white">$4,500</p></div>
                     <div className="flex justify-between border-t border-slate-200 dark:border-slate-700 pt-4 text-[10px] font-bold uppercase text-slate-500"><span>Global Status</span><span className="text-brand">Verified Node</span></div>
                  </div>
               </div>
            </div>

            <button onClick={() => onComplete({ name: formData.name, email: formData.email, isVerified: true, gigAccounts: formData.platforms, creditPassportId: 'GIG-882-X9Q' })} className="w-full bg-slate-900 text-white font-bold py-4 rounded text-[11px] uppercase tracking-[0.3em] shadow-xl hover:bg-black transition-all">Establish Identity</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Onboarding;
