
import React, { useState } from 'react';
import { Icons } from '../constants';
import { User, PaymentRecord } from '../types';
import { CareerGuardAPI } from '../api';

// Added missing required properties to MOCK_USER to align with the User interface defined in types.ts
const MOCK_USER: User = {
  id: 'U-001',
  name: "Arjun Varma",
  email: "arjun.v@example.com",
  phone: "+91 9876543210",
  accountStatus: 'Active',
  createdAt: '2023-12-01T10:00:00Z',
  salary: 60000,
  salarySlab: 'Mid',
  employerName: 'TechSolutions Ltd',
  noticePeriodDays: 90,
  jobRole: 'Frontend Engineer',
  employmentType: 'Full-time',
  policyStatus: 'Active',
  renewalDate: 'Oct 12, 2025',
  monthlyPremium: 2250
};

const MOCK_PAYMENTS: PaymentRecord[] = [
  { id: '101', date: 'Jul 12, 2024', amount: 2250, status: 'Paid' },
  { id: '102', date: 'Jun 12, 2024', amount: 2250, status: 'Paid' },
  { id: '103', date: 'May 12, 2024', amount: 2250, status: 'Paid' },
];

const Dashboard: React.FC = () => {
  const [showClaimModal, setShowClaimModal] = useState(false);
  const [claimSuccess, setClaimSuccess] = useState(false);

  const handleClaimSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await CareerGuardAPI.submitClaim({ userId: 'U-001', reason: 'New Opportunity' });
    setClaimSuccess(true);
    setTimeout(() => {
      setShowClaimModal(false);
      setClaimSuccess(false);
    }, 2000);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Welcome back, {MOCK_USER.name}</h1>
            <p className="text-slate-500 mt-1">Policy: #CG-102934-AV</p>
          </div>
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-slate-400">NEXT PAYMENT</p>
            <p className="text-lg font-bold text-slate-900">Aug 12, 2024</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 relative group overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                <p className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-2 relative z-10">Policy Status</p>
                <div className="flex items-center gap-3 relative z-10">
                  <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span className="text-2xl font-bold text-slate-900">{MOCK_USER.policyStatus}</span>
                </div>
                <p className="text-xs text-slate-500 mt-4 relative z-10">Valid since Feb 2022</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <p className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-2">Monthly Premium</p>
                <span className="text-2xl font-bold text-slate-900">₹{MOCK_USER.monthlyPremium.toLocaleString()}</span>
                <p className="text-xs text-slate-500 mt-4">Auto-debit: Mastercard ending in 8801</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-6 py-5 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <Icons.CreditCard /> Transaction Records
                </h3>
                <button className="text-emerald-600 text-sm font-semibold hover:text-emerald-700">Statement History</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50/30 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                    <tr>
                      <th className="px-6 py-3">REF ID</th>
                      <th className="px-6 py-3">BILLING DATE</th>
                      <th className="px-6 py-3">AMOUNT</th>
                      <th className="px-6 py-3">STATUS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {MOCK_PAYMENTS.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4 font-mono text-xs">TXN-{p.id}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{p.date}</td>
                        <td className="px-6 py-4 text-sm font-semibold text-slate-900">₹{p.amount.toLocaleString()}</td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase tracking-wider">
                            <span className="w-1 h-1 bg-emerald-500 rounded-full"></span>
                            {p.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-slate-900 text-white p-8 rounded-3xl relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none scale-[4]">
                <Icons.Shield />
              </div>
              <h3 className="text-xl font-bold mb-4">Claim Your Payout</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-8">
                Ready to take that new role? Click below to start your notice period payout claim.
              </p>
              <button 
                onClick={() => setShowClaimModal(true)}
                className="w-full py-4 bg-emerald-500 text-white font-bold rounded-xl hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20 active:scale-95"
              >
                Initiate Claim
              </button>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-6">Quick Actions</h4>
              <ul className="space-y-4">
                <li><a href="#" className="flex items-center gap-3 text-sm text-slate-600 font-medium hover:text-emerald-600 transition-colors"><Icons.Calculator /> Adjust Coverage</a></li>
                <li><a href="#" className="flex items-center gap-3 text-sm text-slate-600 font-medium hover:text-emerald-600 transition-colors"><Icons.CreditCard /> Update Billing</a></li>
                <li><a href="#" className="flex items-center gap-3 text-sm text-slate-600 font-medium hover:text-emerald-600 transition-colors"><Icons.Mail /> Get Tax Receipt</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Claim Modal */}
      {showClaimModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 animate-in zoom-in-95 duration-200">
            {claimSuccess ? (
              <div className="text-center py-10">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Icons.Check />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Claim Initiated!</h3>
                <p className="text-slate-500">Our agent will contact you within 24 hours.</p>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-slate-900">Initiate Claim</h3>
                  <button onClick={() => setShowClaimModal(false)} className="text-slate-400 hover:text-slate-600"><Icons.X /></button>
                </div>
                <form onSubmit={handleClaimSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Reason for Exit</label>
                    <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none">
                      <option>New Job Offer</option>
                      <option>Entrepreneurship</option>
                      <option>Health Reasons</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Notice Period Ends</label>
                    <input type="date" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none" required />
                  </div>
                  <div className="p-4 bg-emerald-50 rounded-xl">
                    <p className="text-xs text-emerald-800 font-medium">Estimated Payout: <span className="text-base font-bold">₹{(MOCK_USER.monthlyPremium * 200).toLocaleString()}</span></p>
                  </div>
                  <button type="submit" className="w-full py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all">
                    Submit Request
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
