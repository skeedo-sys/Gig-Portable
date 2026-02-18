
import React from 'react';

const MerchantPortal: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16 space-y-16">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-brand/10 text-brand text-[9px] font-bold uppercase tracking-widest">
            <span className="material-symbols-outlined text-[14px]">corporate_fare</span>
            Enterprise Protocol
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
            Enable Credit for the <span className="text-brand">Gig Economy.</span>
          </h1>
          <p className="text-base text-slate-500 font-medium leading-relaxed max-w-md">
            Integrate Gignite's BNPL layer into your checkout. Underwrite 50M+ workers using live API earnings history, not outdated credit scores.
          </p>
          <div className="flex gap-8 pt-2">
            <div><p className="text-2xl font-bold text-slate-900 dark:text-white leading-none">2.5%</p><p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Transaction Fee</p></div>
            <div><p className="text-2xl font-bold text-slate-900 dark:text-white leading-none">88%</p><p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Avg. Approval</p></div>
          </div>
          <div className="flex gap-3">
            <button className="bg-slate-900 text-white font-bold text-[11px] px-6 py-3 rounded uppercase tracking-widest shadow-xl shadow-slate-900/10">Request Access</button>
            <button className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-bold text-[11px] px-6 py-3 rounded uppercase tracking-widest">API Documentation</button>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-8 bg-brand/5 blur-[80px] rounded-full"></div>
          <div className="relative bg-slate-900 rounded-xl p-6 border border-slate-800 shadow-2xl font-mono text-[10px] leading-relaxed">
            <div className="flex gap-1.5 mb-4">
              <div className="size-2 rounded-full bg-error"></div>
              <div className="size-2 rounded-full bg-warning"></div>
              <div className="size-2 rounded-full bg-success"></div>
            </div>
            <div className="space-y-1.5 text-slate-400">
              <p><span className="text-blue-400">const</span> gignite = <span className="text-blue-400">new</span> Gignite(<span className="text-green-400">'GIG_LIVE_88x'</span>);</p>
              <p><span className="text-slate-500">// Initialize Gig-Underwritten BNPL</span></p>
              <p><span className="text-blue-400">const</span> session = <span className="text-blue-400">await</span> gignite.checkout.create({`{`}</p>
              <p className="pl-4">amount: <span className="text-amber-400">1200.00</span>,</p>
              <p className="pl-4">type: <span className="text-green-400">'Equipment'</span>,</p>
              <p className="pl-4">passportId: <span className="text-green-400">'GIG-USER-882'</span></p>
              <p>{`}`});</p>
              <br />
              <p>console.log(session.status); <span className="text-success">// 'APPROVED'</span></p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="text-center space-y-8">
        <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.4em]">Integrated Infrastructure</h2>
        <div className="flex flex-wrap justify-center items-center gap-10 opacity-30 grayscale contrast-125 dark:invert">
          <span className="text-xl font-bold tracking-tighter">UBER</span>
          <span className="text-xl font-bold tracking-tighter">UPWORK</span>
          <span className="text-xl font-bold tracking-tighter">ETSY</span>
          <span className="text-xl font-bold tracking-tighter">DOORDASH</span>
        </div>
      </div>
    </div>
  );
};

export default MerchantPortal;
