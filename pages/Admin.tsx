
import React, { useState, useEffect } from 'react';
import { Icons } from '../constants';
import { CareerGuardAPI } from '../api';
import { Link } from 'react-router-dom';

const Admin: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [claims, setClaims] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const loadData = async () => {
      const [s, c] = await Promise.all([CareerGuardAPI.getAdminStats(), CareerGuardAPI.getClaims()]);
      setStats(s);
      setClaims(c);
    };
    loadData();
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-400 hidden lg:flex flex-col p-6 fixed h-full animate-in slide-in-from-left duration-500 border-r border-slate-800">
        <div className="mb-6">
          <Link to="/" className="flex items-center gap-3 text-sm text-emerald-400 hover:text-emerald-300 transition-colors font-bold mb-8">
            <Icons.ArrowLeft /> Return to Site
          </Link>
          <div className="flex items-center gap-3 text-white">
            <Icons.Shield />
            <span className="font-bold text-xl">Admin Panel</span>
          </div>
        </div>
        
        <nav className="space-y-4 flex-grow">
          <button onClick={() => setActiveTab('overview')} className={`w-full text-left px-4 py-3 rounded-xl transition-all flex items-center gap-3 border ${activeTab === 'overview' ? 'bg-slate-800 border-emerald-500 text-white' : 'border-transparent hover:bg-slate-800/50 hover:text-slate-200'}`}>
            Overview
          </button>
          <button onClick={() => setActiveTab('claims')} className={`w-full text-left px-4 py-3 rounded-xl transition-all flex items-center gap-3 border ${activeTab === 'claims' ? 'bg-slate-800 border-emerald-500 text-white' : 'border-transparent hover:bg-slate-800/50 hover:text-slate-200'}`}>
            Claim Requests
            <span className="ml-auto bg-emerald-500 text-white text-[10px] px-1.5 py-0.5 rounded-md font-bold">34</span>
          </button>
          <button onClick={() => setActiveTab('users')} className={`w-full text-left px-4 py-3 rounded-xl transition-all flex items-center gap-3 border ${activeTab === 'users' ? 'bg-slate-800 border-emerald-500 text-white' : 'border-transparent hover:bg-slate-800/50 hover:text-slate-200'}`}>
            User Base
          </button>
          <button onClick={() => setActiveTab('settings')} className={`w-full text-left px-4 py-3 rounded-xl transition-all flex items-center gap-3 border ${activeTab === 'settings' ? 'bg-slate-800 border-emerald-500 text-white' : 'border-transparent hover:bg-slate-800/50 hover:text-slate-200'}`}>
            Premium Rates
          </button>
        </nav>

        <div className="pt-6 border-t border-slate-800">
          <button className="flex items-center gap-3 text-sm hover:text-rose-400 transition-colors">
            <Icons.X /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow lg:ml-64 p-8 animate-fade-in-up">
        <div className="max-w-7xl mx-auto border border-slate-200 rounded-3xl p-8 bg-white/50 backdrop-blur-sm shadow-sm min-h-[calc(100vh-4rem)]">
          <header className="flex justify-between items-center mb-10 border-b border-slate-100 pb-6">
            <h2 className="text-2xl font-bold text-slate-900 capitalize">{activeTab}</h2>
            <div className="flex gap-4">
              <div className="relative">
                <input type="text" placeholder="Search records..." className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none w-64 shadow-sm" />
                <div className="absolute left-3 top-2.5 text-slate-400"><Icons.Menu /></div>
              </div>
              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 font-bold border border-emerald-200">AD</div>
            </div>
          </header>

          {stats && activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              {[
                { label: 'Active Policies', value: stats.totalPolicies.toLocaleString(), trend: '+12%', icon: <Icons.Shield /> },
                { label: 'Pending Claims', value: stats.pendingClaims, trend: '-3%', icon: <Icons.Calculator /> },
                { label: 'Total Payouts', value: `₹${(stats.totalPayouts / 10000000).toFixed(1)} Cr`, trend: '+22%', icon: <Icons.CreditCard /> },
                { label: 'Platform Users', value: stats.activeUsers, trend: '+8%', icon: <Icons.User /> },
              ].map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm transform hover:scale-[1.02] transition-all duration-300">
                  <div className="flex justify-between mb-4">
                    <div className="text-slate-400">{stat.icon}</div>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${stat.trend.startsWith('+') ? 'bg-emerald-50 text-emerald-500' : 'bg-rose-50 text-rose-500'}`}>{stat.trend}</span>
                  </div>
                  <h4 className="text-2xl font-extrabold text-slate-900">{stat.value}</h4>
                  <p className="text-xs text-slate-500 font-medium uppercase mt-1 tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'claims' && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-400 text-[10px] font-bold uppercase tracking-widest border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4">Claim ID</th>
                    <th className="px-6 py-4">Employee</th>
                    <th className="px-6 py-4">Target Payout</th>
                    <th className="px-6 py-4">Reason</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {claims.map((claim) => (
                    <tr key={claim.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-mono text-xs">{claim.id}</td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-bold text-slate-900">{claim.user}</p>
                        <p className="text-[10px] text-slate-400">{claim.date}</p>
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-slate-900">₹{claim.amount.toLocaleString()}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{claim.reason}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-tight border ${
                          claim.status === 'Approved' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 'bg-amber-50 text-amber-600 border-amber-200'
                        }`}>
                          {claim.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-2 text-slate-400 hover:text-emerald-500 transition-colors"><Icons.Check /></button>
                        <button className="p-2 text-slate-400 hover:text-rose-500 transition-colors"><Icons.X /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="flex items-center justify-center h-64 text-slate-400 bg-white rounded-2xl border border-slate-200 shadow-inner">
              User directory and profile management coming soon.
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="max-w-xl bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="font-bold text-lg mb-6 border-b border-slate-50 pb-4">Global Premium Config</h3>
              <div className="space-y-6">
                {[
                  { label: 'Below 50k Salary Rate', value: '5%' },
                  { label: '50k - 90k Salary Rate', value: '4%' },
                  { label: 'Above 100k Salary Rate', value: '3.5%' },
                ].map((setting, idx) => (
                  <div key={idx} className="flex justify-between items-center border border-slate-50 p-4 rounded-xl hover:border-emerald-200 transition-colors">
                    <span className="text-sm text-slate-600 font-medium">{setting.label}</span>
                    <div className="flex items-center gap-3">
                      <input type="text" defaultValue={setting.value} className="w-16 text-right font-bold text-emerald-600 border-none bg-transparent focus:ring-0" />
                      <button className="text-xs font-bold text-slate-300 hover:text-slate-900 uppercase">Edit</button>
                    </div>
                  </div>
                ))}
                <button className="w-full py-4 bg-slate-900 text-white font-bold rounded-xl mt-4 hover:bg-slate-800 transition-all shadow-md active:scale-[0.98]">Save Global Changes</button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Admin;
