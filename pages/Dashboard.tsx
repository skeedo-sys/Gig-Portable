
import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as ReTooltip, ResponsiveContainer } from 'recharts';
import { UserProfile, GigIncome, Transaction } from '../types';
import { geminiService } from '../services/gemini';

const MOCK_INCOME: GigIncome[] = [
  { id: '1', platform: 'Uber', amount: 450, date: '2024-05-01', status: 'Completed' },
  { id: '2', platform: 'Upwork', amount: 1200, date: '2024-05-05', status: 'Completed' },
  { id: '3', platform: 'Uber', amount: 380, date: '2024-05-08', status: 'Completed' },
  { id: '4', platform: 'DoorDash', amount: 150, date: '2024-05-10', status: 'Pending' },
  { id: '5', platform: 'Upwork', amount: 800, date: '2024-05-12', status: 'Completed' },
  { id: '6', platform: 'Uber', amount: 520, date: '2024-05-15', status: 'Completed' },
];

const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 'tr-1', type: 'Repayment', amount: 45.00, date: '2024-05-20', status: 'Completed', description: 'Weekly Rent BNPL Installment', platform: 'Gignite' },
  { id: 'tr-2', type: 'Disbursement', amount: 300.00, date: '2024-05-18', status: 'Completed', description: 'Everyday Micro-advance', platform: 'Gignite' },
  { id: 'tr-3', type: 'Repayment', amount: 133.30, date: '2024-05-14', status: 'Completed', description: 'Laptop Upgrade Installment', platform: 'Gignite' },
  { id: 'tr-4', type: 'Earning', amount: 800.00, date: '2024-05-12', status: 'Completed', description: 'Upwork Payout: Web Design', platform: 'Upwork' },
];

const chartData = [
  { name: 'Mon', income: 400 },
  { name: 'Tue', income: 300 },
  { name: 'Wed', income: 600 },
  { name: 'Thu', income: 800 },
  { name: 'Fri', income: 500 },
  { name: 'Sat', income: 900 },
  { name: 'Sun', income: 1100 },
];

const Dashboard: React.FC<{ user: UserProfile }> = ({ user }) => {
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showScoreTip, setShowScoreTip] = useState(false);

  useEffect(() => {
    const fetchAnalysis = async () => {
      const res = await geminiService.analyzeGigIncome(MOCK_INCOME);
      setAnalysis(res);
      setLoading(false);
    };
    fetchAnalysis();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Workspace</h1>
          <p className="text-[11px] text-slate-500 font-medium">Verified profile for {user.name}</p>
        </div>
        <div className="flex items-center gap-3 bg-white dark:bg-slate-900 p-1.5 rounded-lg border border-slate-200 dark:border-slate-800">
          <div className="flex -space-x-1">
             {user.gigAccounts.map(p => (
               <div key={p} className="size-5 rounded-full border border-white dark:border-slate-900 bg-slate-50 dark:bg-slate-800 flex items-center justify-center overflow-hidden">
                 <span className="material-symbols-outlined text-[10px] capitalize">{p === 'uber' ? 'drive_eta' : 'work'}</span>
               </div>
             ))}
          </div>
          <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Node Sync Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {/* Score Card */}
        <div className="md:col-span-1 lg:col-span-1 bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 card-shadow relative">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1">
              Gig Score
              <span 
                className="material-symbols-outlined text-[12px] cursor-help opacity-50 hover:opacity-100"
                onMouseEnter={() => setShowScoreTip(true)}
                onMouseLeave={() => setShowScoreTip(false)}
              >info</span>
            </h3>
            <span className="text-[9px] font-bold uppercase text-success px-1 py-0.5 bg-success/5 rounded border border-success/10">Stable</span>
          </div>

          <div className="flex justify-center mb-4">
            <div className="relative size-24 flex items-center justify-center">
              <svg className="size-full transform -rotate-90">
                <circle cx="48" cy="48" r="44" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-slate-50 dark:text-slate-800" />
                <circle
                  cx="48" cy="48" r="44" stroke="currentColor" strokeWidth="6" fill="transparent"
                  strokeDasharray={276.4} strokeDashoffset={276.4 - (276.4 * (analysis?.score || 600) / 850)}
                  className="text-brand transition-all duration-1000 ease-out" strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-slate-900 dark:text-white leading-none">{loading ? '--' : analysis?.score}</span>
              </div>
            </div>
          </div>

          <div className="space-y-3 border-t border-slate-50 dark:border-slate-800 pt-3">
             <div className="flex justify-between">
               <span className="text-[9px] font-bold uppercase text-slate-400">BNPL Capacity</span>
               <span className="text-[11px] font-bold text-slate-900 dark:text-white">${analysis?.suggestedCreditLimit?.toLocaleString() || '0'}</span>
             </div>
             <div className="flex justify-between">
               <span className="text-[9px] font-bold uppercase text-slate-400">Risk Profile</span>
               <span className="text-[11px] font-bold text-success uppercase tracking-tighter">{analysis?.riskLevel || '...'}</span>
             </div>
          </div>
          
          {showScoreTip && (
            <div className="absolute inset-x-2 bottom-full mb-2 z-50 bg-slate-900 text-white p-3 rounded-lg text-[10px] leading-relaxed shadow-2xl border border-white/10 animate-in fade-in slide-in-from-bottom-2">
               <p className="font-bold mb-1 uppercase tracking-widest text-brand">Calculation Methodology</p>
               <p className="text-slate-400">Your score is synthesized from 6 months of cross-platform API data, weighing income consistency (45%), platform ratings (25%), and historical repayment velocity (30%).</p>
            </div>
          )}
        </div>

        {/* Income Velocity Chart */}
        <div className="md:col-span-3 lg:col-span-4 bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 card-shadow">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Income Velocity (7D)</h3>
            <div className="text-right">
               <span className="text-lg font-bold text-slate-900 dark:text-white leading-none block mb-0.5">$3,420.00</span>
               <span className="text-[9px] text-success font-bold uppercase tracking-tighter">+12.4% vs Previous</span>
            </div>
          </div>
          <div className="h-32 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 9, fill: '#94a3b8', fontWeight: '600'}} dy={8} />
                <YAxis hide={true} />
                <ReTooltip 
                  contentStyle={{ borderRadius: '6px', border: 'none', fontSize: '10px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', padding: '4px 8px' }}
                  itemStyle={{ fontWeight: 'bold', color: '#2563eb' }}
                />
                <Area type="monotone" dataKey="income" stroke="#2563eb" strokeWidth={2} fillOpacity={1} fill="url(#colorIncome)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Transaction History */}
        <div className="lg:col-span-3 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 card-shadow overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900/20">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Activity Registry</h3>
            <button className="text-[9px] font-bold text-brand hover:underline uppercase tracking-widest">Full Export</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[9px] font-bold uppercase tracking-widest text-slate-400 bg-slate-50/50 dark:bg-slate-800/20">
                  <th className="px-4 py-2">Reference</th>
                  <th className="px-4 py-2">Platform</th>
                  <th className="px-4 py-2">Settlement</th>
                  <th className="px-4 py-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {MOCK_TRANSACTIONS.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                         <span className="material-symbols-outlined text-slate-300 text-[14px]">{tx.type === 'Earning' ? 'payments' : 'sync_alt'}</span>
                         <div>
                           <p className="text-[11px] font-semibold text-slate-800 dark:text-slate-200 leading-none mb-0.5">{tx.description}</p>
                           <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter">{tx.type}</p>
                         </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">{tx.platform}</span>
                    </td>
                    <td className="px-4 py-3 text-[10px] text-slate-400">{tx.date}</td>
                    <td className={`px-4 py-3 text-right text-[11px] font-bold ${tx.type === 'Repayment' ? 'text-warning' : tx.type === 'Disbursement' ? 'text-brand' : 'text-success'}`}>
                      {tx.type === 'Repayment' ? '-' : '+'}${tx.amount.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="bg-brand/5 dark:bg-brand/10 p-4 rounded-lg border border-brand/10 space-y-4">
          <h4 className="text-[10px] font-bold text-brand uppercase tracking-widest flex items-center gap-1.5">
             <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
             AI Intelligence
          </h4>
          <div className="space-y-2">
            {loading ? (
              <div className="py-6 text-center text-[10px] text-slate-400 animate-pulse">Analyzing income nodes...</div>
            ) : (
              analysis?.recommendations?.map((rec: string, i: number) => (
                <div key={i} className="text-[10px] font-medium text-slate-600 dark:text-slate-400 leading-snug p-2.5 bg-white dark:bg-slate-900 rounded border border-slate-100 dark:border-slate-800 shadow-sm italic">
                  "{rec}"
                </div>
              ))
            )}
          </div>
          <button className="w-full py-2 bg-brand text-white text-[9px] font-bold uppercase tracking-widest rounded hover:bg-brand-light transition-all shadow-sm">Update Forecast</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
