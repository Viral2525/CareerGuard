
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}

export type AccountStatus = 'Active' | 'Suspended' | 'Pending_Verification';
export type EmploymentType = 'Full-time' | 'Contract' | 'Probation';

export interface User {
  // Account & Identity
  id: string;
  name: string;
  email: string;
  password?: string; // Stored as "simulated hash"
  phone: string;
  accountStatus: AccountStatus;
  createdAt: string;

  // Employment & Salary Details
  salary: number;
  salarySlab: 'Low' | 'Mid' | 'High';
  employerName: string;
  noticePeriodDays: number;
  jobRole: string;
  employmentType: EmploymentType;

  // Policy Info
  policyStatus: 'Active' | 'Pending' | 'Expired';
  renewalDate?: string;
  monthlyPremium: number;
}

export interface PaymentRecord {
  id: string;
  date: string;
  amount: number;
  status: 'Paid' | 'Processing';
}

export interface AuthResponse {
  success: boolean;
  user?: User;
  message?: string;
}
