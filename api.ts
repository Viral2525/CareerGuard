
import { User, AuthResponse, AccountStatus, EmploymentType } from './types';

// Persistence Logic: Using localStorage to simulate a real database
const STORAGE_KEY = 'careerguard_db';
const SESSION_KEY = 'careerguard_session';

const getInitialDB = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) return JSON.parse(saved);
  
  return {
    users: [
      { 
        id: 'U-001', 
        name: 'Arjun Varma', 
        email: 'arjun@careerguard.com', 
        password: 'password123',
        phone: '+91 9876543210',
        accountStatus: 'Active' as AccountStatus,
        createdAt: '2023-12-01T10:00:00Z',
        salary: 60000,
        salarySlab: 'Mid',
        employerName: 'TechSolutions Ltd',
        noticePeriodDays: 90,
        jobRole: 'Frontend Engineer',
        employmentType: 'Full-time' as EmploymentType,
        policyStatus: 'Active',
        monthlyPremium: 2400,
        renewalDate: '2025-10-12'
      }
    ],
    claims: [
      { id: 'CLM-001', user: 'Arjun Varma', amount: 675000, reason: 'New Role at Google', status: 'Pending', date: '2024-03-15' }
    ]
  };
};

let db = getInitialDB();

const saveDB = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
};

const calculateSlab = (salary: number): 'Low' | 'Mid' | 'High' => {
  if (salary >= 100000) return 'High';
  if (salary >= 50000) return 'Mid';
  return 'Low';
};

const calculatePremium = (salary: number): number => {
  // Logic: 5% < 50k, 4% for 50-100k, 3.5% >= 100k (1 Lakh)
  if (salary >= 100000) return (salary * 3.5) / 100;
  if (salary >= 50000) return (salary * 4) / 100;
  return (salary * 5) / 100;
};

export const CareerGuardAPI = {
  // Session Management
  isAuthenticated: (): boolean => {
    return !!sessionStorage.getItem(SESSION_KEY);
  },
  
  getCurrentUser: (): User | null => {
    const userId = sessionStorage.getItem(SESSION_KEY);
    if (!userId) return null;
    return db.users.find((u: User) => u.id === userId) || null;
  },

  logout: () => {
    sessionStorage.removeItem(SESSION_KEY);
  },

  getAdminStats: async () => {
    return {
      totalPolicies: db.users.length,
      pendingClaims: db.claims.filter((c: any) => c.status === 'Pending').length,
      totalPayouts: 14200000,
      activeUsers: db.users.length
    };
  },

  getClaims: async () => {
    return db.claims;
  },

  getUsers: async () => {
    return db.users;
  },

  signup: async (userData: any): Promise<AuthResponse> => {
    const existing = db.users.find((u: User) => u.email === userData.email);
    if (existing) {
      return { success: false, message: 'User already exists with this email.' };
    }
    
    const salaryNum = parseInt(userData.salary, 10);
    const newUser: User = {
      id: `U-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      name: userData.name,
      email: userData.email,
      password: userData.password,
      phone: userData.phone,
      accountStatus: 'Active',
      createdAt: new Date().toISOString(),
      
      salary: salaryNum,
      salarySlab: calculateSlab(salaryNum),
      employerName: userData.employerName || 'Pending Verification',
      noticePeriodDays: parseInt(userData.noticePeriodDays, 10) || 60,
      jobRole: userData.jobRole || 'Professional',
      employmentType: userData.employmentType || 'Full-time',
      
      policyStatus: 'Pending',
      monthlyPremium: calculatePremium(salaryNum),
      renewalDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString()
    };
    
    db.users.push(newUser);
    saveDB();
    sessionStorage.setItem(SESSION_KEY, newUser.id);
    return { success: true, user: newUser };
  },
  
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const user = db.users.find((u: User) => u.email === email && u.password === password);
    if (!user) {
      return { success: false, message: 'Invalid email or password.' };
    }
    sessionStorage.setItem(SESSION_KEY, user.id);
    return { success: true, user };
  },

  activatePolicy: async () => {
    const user = CareerGuardAPI.getCurrentUser();
    if (!user) return { success: false };
    
    const userIdx = db.users.findIndex((u: User) => u.id === user.id);
    if (userIdx !== -1) {
      db.users[userIdx].policyStatus = 'Active';
      saveDB();
      return { success: true };
    }
    return { success: false };
  },

  submitClaim: async (claimData: any) => {
    const newClaim = {
      id: `CLM-${Math.floor(Math.random() * 1000)}`,
      user: claimData.userName || 'Unknown User',
      amount: claimData.amount || 0,
      reason: claimData.reason || 'General',
      status: 'Pending',
      date: new Date().toISOString().split('T')[0]
    };
    db.claims.push(newClaim);
    saveDB();
    return { success: true, claimId: newClaim.id };
  }
};
