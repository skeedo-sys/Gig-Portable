
export interface GigIncome {
  id: string;
  platform: 'Uber' | 'Upwork' | 'DoorDash' | 'Fiverr' | 'Etsy';
  amount: number;
  date: string;
  status: 'Completed' | 'Pending';
}

export interface Transaction {
  id: string;
  type: 'Disbursement' | 'Repayment' | 'Earning';
  amount: number;
  date: string;
  status: 'Completed' | 'Processing' | 'Failed';
  description: string;
  platform?: string;
}

export interface CreditScoreData {
  score: number;
  reliability: number;
  growth: number;
  volatility: number;
  history: { month: string; score: number }[];
}

export interface FinancingOffer {
  id: string;
  type: 'Rent' | 'Equipment' | 'Healthcare' | 'Everyday';
  amount: number;
  interestRate: number;
  repaymentPeriod: string;
  monthlyPayment: number;
  description: string;
}

export interface UserProfile {
  name: string;
  email: string;
  isVerified: boolean;
  gigAccounts: string[];
  creditPassportId: string;
}

export enum AppRoute {
  ONBOARDING = 'onboarding',
  DASHBOARD = 'dashboard',
  FINANCING = 'financing',
  PASSPORT = 'passport',
  MERCHANT = 'merchant'
}
