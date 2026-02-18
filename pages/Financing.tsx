
import React, { useState, useEffect } from 'react';
import { UserProfile, FinancingOffer } from '../types';
import { geminiService } from '../services/gemini';

const OFFERS: FinancingOffer[] = [
  { id: '1', type: 'Rent', amount: 1500, interestRate: 2, repaymentPeriod: '4 months', monthlyPayment: 382.5, description: 'Split your monthly rent into weekly bite-sized installments.' },
  { id: '2', type: 'Equipment', amount: 800, interestRate: 0, repaymentPeriod: '6 weeks', monthlyPayment: 133.3, description: 'Upgrade your core workspace. Laptop, Bike, or Repairs.' },
  { id: '3', type: 'Everyday', amount: 300, interestRate: 0, repaymentPeriod: '2 weeks', monthlyPayment: 150, description: 'Micro-advance for fuels, tolls, and daily operation costs.' },
  { id: '4', type: 'Healthcare', amount: 2500, interestRate: 3.5, repaymentPeriod: '12 months', monthlyPayment: 216.4, description: 'Unexpected healthcare or insurance costs covered instantly.' },
];

const Financing: React.FC<{ user: UserProfile }> = ({ user }) => {
  const [selectedOffer, setSelectedOffer] = useState<FinancingOffer | null>(null);
  const [aiAdvice, setAiAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'processing' | 'success'>('idle');
  
  const [calcAmount, setCalcAmount] = useState(1500);
  const [calcMonths, setCalcMonths] = useState(6);
  const [calcResult, setCalcResult] = useState({ monthly: 0, total: 0, interest: 0 });

  useEffect(() => {
    const rate = Math.max(0.5, 4.5 - (user.gigAccounts.length * 0.5));
    const total = calcAmount * (1 + (rate / 100));
    setCalcResult({ monthly: total / calcMonths, total, interest: rate });
  }, [calcAmount, calcMonths, user.gigAccounts]);

  const handleSelectOffer = async (offer: FinancingOffer) => {
    setSelectedOffer(offer);
    setLoading(true);
    const advice = await geminiService.getDynamicRepaymentPlan(offer.amount, []);
    setAiAdvice(advice);
    setLoading(false);
  };

  if (status === 'success') {
    return (
      <div className="max-w-xs mx-auto py-16 text-center space-y-6">
        <div className="size-12 bg-success/10 text-success rounded-full flex items-center justify-center mx-auto">
          <span className="material-symbols-outlined text-2xl font-bold">check_circle</span>
        </div>
        <div className="space-y-1">
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Funding Approved</h1>
          <p className="text-[11px] text-slate-500">Funds have been settled via your primary gig-node.</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 text-left space-y-3">
           <div className="flex justify-between border-b border-slate-50 dark:border-slate-800 pb-2">
              <span className="text-[9px] font-bold text-slate-400 uppercase">Principal</span>
              <span className="text-[11px] font-bold">${selectedOffer?.amount}</span>
           </div>
           <div className="flex justify-between">
              <span className="text-[9px] font-bold text-slate-400 uppercase">First Payment</span>
              <span className="text-[11px] font-bold text-brand">${(selectedOffer?.monthlyPayment || 0).toFixed(2)}</span>
           </div>
        </div>
        <button onClick={() => setStatus('idle')} className="w-full bg-slate-900 text-white text-[10px] font-bold py-3 rounded uppercase tracking-widest shadow-lg">Close Dashboard</button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 space-y-6">
          <header>
            <h1 className="text-lg font-bold text-slate-900 dark:text-white">Liquidity Marketplace</h1>
            <p className="text-[11px] text-slate-500 font-medium">Underwritten by your real-time earnings velocity.</p>
          </header>

          {/* Calculator Section */}
          <section className="bg-slate-900 p-5 rounded-lg border border-slate-800 shadow-xl grid md:grid-cols-2 gap-8 items-center">
             <div className="space-y-5">
                <h3 className="text-[10px] font-bold text-brand uppercase tracking-[0.2em] flex items-center gap-2">
                   <span className="material-symbols-outlined text-sm">tune</span>
                   Custom Parameters
                </h3>
                <div className="space-y-4">
                   <div className="space-y-1.5">
                      <div className="flex justify-between text-[9px] font-bold text-slate-500 uppercase">
                         <span>Principal: ${calcAmount.toLocaleString()}</span>
                         <span>Cap: $10,000</span>
                      </div>
                      <input type="range" min="500" max="10000" step="500" value={calcAmount} onChange={(e) => setCalcAmount(Number(e.target.value))} className="w-full h-1 bg-slate-800 rounded-full appearance-none cursor-pointer accent-brand" />
                   </div>
                   <div className="space-y-1.5">
                      <div className="flex justify-between text-[9px] font-bold text-slate-500 uppercase">
                         <span>Horizon: {calcMonths} Months</span>
                      </div>
                      <input type="range" min="1" max="24" step="1" value={calcMonths} onChange={(e) => setCalcMonths(Number(e.target.value))} className="w-full h-1 bg-slate-800 rounded-full appearance-none cursor-pointer accent-brand" />
                   </div>
                </div>
             </div>
             <div className="bg-white/5 p-4 rounded-lg border border-white/5 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                   <div><p className="text-[9px] font-bold text-slate-500 uppercase tracking-tighter">Est. Monthly</p><p className="text-xl font-bold text-white">${calcResult.monthly.toFixed(2)}</p></div>
                   <div><p className="text-[9px] font-bold text-slate-500 uppercase tracking-tighter">Dynamic APR</p><p className="text-xl font-bold text-success">{calcResult.interest.toFixed(1)}%</p></div>
                </div>
                <button onClick={() => setSelectedOffer({ id: 'custom', type: 'Everyday', amount: calcAmount, interestRate: calcResult.interest, repaymentPeriod: `${calcMonths} mo`, monthlyPayment: calcResult.monthly, description: 'Custom liquidity request settled via platform nodes.' })} className="w-full bg-brand text-white text-[9px] font-bold uppercase tracking-widest py-2.5 rounded shadow hover:bg-brand-light transition-all">Submit for Review</button>
             </div>
          </section>

          {/* Offer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {OFFERS.map(offer => (
              <button key={offer.id} onClick={() => handleSelectOffer(offer)} className={`text-left p-4 rounded-lg border transition-all ${selectedOffer?.id === offer.id ? 'border-brand bg-brand/5 ring-1 ring-brand/10' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300'}`}>
                <div className="flex justify-between items-center mb-3">
                  <div className={`p-1.5 rounded bg-slate-50 dark:bg-slate-800 ${selectedOffer?.id === offer.id ? 'text-brand' : 'text-slate-400'}`}>
                    <span className="material-symbols-outlined text-sm">{offer.type === 'Rent' ? 'house' : offer.type === 'Equipment' ? 'computer' : 'shopping_basket'}</span>
                  </div>
                  <span className="text-[13px] font-bold text-slate-900 dark:text-white">${offer.amount.toLocaleString()}</span>
                </div>
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-800 dark:text-slate-200">{offer.type} Module</h3>
                <p className="text-[10px] text-slate-500 leading-tight mt-1 line-clamp-2">{offer.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Summary Sidebar */}
        <div className="w-full lg:w-72">
          {selectedOffer ? (
            <div className="sticky top-20 bg-white dark:bg-slate-900 p-5 rounded-lg border border-slate-200 dark:border-slate-800 card-shadow space-y-6">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Request Summary</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-[11px]"><span className="text-slate-500">Requested Value</span><span className="font-bold">${selectedOffer.amount}</span></div>
                <div className="flex justify-between text-[11px]"><span className="text-slate-500">Service Fee</span><span className="font-bold text-success">Verified ($0)</span></div>
                <div className="flex justify-between text-[13px] font-bold text-brand border-t border-slate-50 dark:border-slate-800 pt-2"><span>Total Settlement</span><span>${(selectedOffer.amount * (1 + selectedOffer.interestRate / 100)).toFixed(2)}</span></div>
              </div>

              <div className="p-3 bg-brand/5 dark:bg-brand/10 rounded border border-brand/5 space-y-1.5">
                <p className="text-[9px] font-bold text-brand uppercase tracking-widest">Platform Sync Forecast</p>
                {loading ? <div className="h-1 bg-brand/10 rounded overflow-hidden mt-2"><div className="h-full bg-brand w-1/3 animate-pulse"></div></div> : <p className="text-[10px] text-slate-600 dark:text-slate-400 leading-relaxed italic line-clamp-3">"{aiAdvice}"</p>}
              </div>

              <button onClick={() => { setStatus('processing'); setTimeout(() => setStatus('success'), 1500); }} disabled={status === 'processing'} className="w-full bg-slate-900 text-white text-[10px] font-bold py-3.5 rounded shadow hover:bg-black uppercase tracking-[0.2em]">{status === 'processing' ? 'Processing...' : 'Authorize Disbursement'}</button>
            </div>
          ) : (
            <div className="h-48 flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-dashed border-slate-200 dark:border-slate-800 opacity-50">
              <span className="material-symbols-outlined text-3xl text-slate-300 mb-2">account_balance_wallet</span>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Select an Offer Module</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Financing;
