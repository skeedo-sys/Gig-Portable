
import React from 'react';
import { UserProfile } from '../types';

const CreditPassport: React.FC<{ user: UserProfile }> = ({ user }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Gig Credit Passport</h1>
          <p className="text-[11px] text-slate-500 font-medium">Portable financial verification protocol.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 rounded hover:bg-slate-50 transition-colors">
            Export PDF
          </button>
          <button className="bg-brand text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 rounded shadow-sm hover:bg-brand-light transition-colors">
            Share Access
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Passport Identity Card */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 card-shadow overflow-hidden">
            <div className="bg-slate-900 px-4 py-3 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-brand text-[18px]">verified_user</span>
                <h2 className="text-[11px] font-bold text-white uppercase tracking-widest">Gignite Verification Node</h2>
              </div>
              <p className="text-[10px] font-mono font-bold text-slate-500 uppercase">{user.creditPassportId}</p>
            </div>

            <div className="p-5 border-b border-slate-50 dark:border-slate-800 flex items-center gap-5">
              <div className="size-14 rounded-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center justify-center overflow-hidden shrink-0">
                <span className="material-symbols-outlined text-slate-300 text-2xl">person</span>
              </div>
              <div className="space-y-0.5">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{user.name}</h3>
                <p className="text-[11px] text-slate-500">{user.email}</p>
                <div className="flex gap-1.5 pt-1">
                  <span className="text-[8px] font-bold px-1.5 py-0.5 bg-success/10 text-success border border-success/10 rounded uppercase">L3-KYC Verified</span>
                  <span className="text-[8px] font-bold px-1.5 py-0.5 bg-brand/5 text-brand border border-brand/10 rounded uppercase">Multi-Stream Sync</span>
                </div>
              </div>
            </div>

            <div className="p-5 grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-50/50 dark:bg-slate-900/30">
              <div><p className="text-[8px] font-bold uppercase text-slate-400 mb-1">Total Streams</p><p className="text-xs font-bold text-slate-800 dark:text-white">{user.gigAccounts.length} Connected</p></div>
              <div><p className="text-[8px] font-bold uppercase text-slate-400 mb-1">Monthly Median</p><p className="text-xs font-bold text-slate-800 dark:text-white">$4,250</p></div>
              <div><p className="text-[8px] font-bold uppercase text-slate-400 mb-1">Reliability Rank</p><p className="text-xs font-bold text-success">98.5% (Elite)</p></div>
              <div><p className="text-[8px] font-bold uppercase text-slate-400 mb-1">Repayment Status</p><p className="text-xs font-bold text-slate-800 dark:text-white">Nominal</p></div>
            </div>

            <div className="p-5 bg-white dark:bg-slate-900 text-[11px] leading-relaxed text-slate-500">
              <p className="font-bold text-[9px] uppercase tracking-widest text-slate-400 mb-2">Protocol Insight</p>
              The Gig Credit Passport is a dynamic underwriting record verified via platform-native APIs. It provides a real-time risk assessment for third-party institutions, enabling BNPL and credit products without traditional W-2 dependency.
            </div>
          </div>
        </div>

        {/* Security / Sharing */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h4 className="text-[9px] font-bold uppercase tracking-widest text-slate-400 text-center">Secure Authentication</h4>
            <div className="flex justify-center p-3 bg-slate-50 dark:bg-slate-800 rounded">
               <img src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=GIG-ID-882" alt="QR Auth" className="size-20 opacity-70 dark:invert" />
            </div>
            <p className="text-[10px] text-slate-500 text-center leading-tight">Authorize temporary read-only access to your verified data streams for third-party merchants.</p>
            <button className="w-full py-2 bg-slate-900 text-white text-[9px] font-bold uppercase tracking-widest rounded hover:bg-black transition-all">Generate Link</button>
          </div>

          <div className="p-4 bg-brand/5 dark:bg-brand/10 rounded-lg border border-brand/10 space-y-3">
             <h4 className="text-[9px] font-bold text-brand uppercase tracking-widest">Network Audit</h4>
             <div className="space-y-2">
               <div className="flex justify-between text-[9px] border-b border-brand/5 pb-1"><span className="text-slate-500">Node Sync</span><span className="font-bold">Active (12m ago)</span></div>
               <div className="flex justify-between text-[9px] border-b border-brand/5 pb-1"><span className="text-slate-500">API Health</span><span className="font-bold text-success">100% Verified</span></div>
               <div className="flex justify-between text-[9px]"><span className="text-slate-500">Data Crypt</span><span className="font-bold">AES-256</span></div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreditPassport;
