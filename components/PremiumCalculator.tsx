
import React, { useState, useEffect } from 'react';
import { Icons } from '../constants';
import { CareerGuardAPI } from '../api';
import { useNavigate } from 'react-router-dom';

const PremiumCalculator: React.FC = () => {
  const navigate = useNavigate();
  const [salary, setSalary] = useState<number>(45000);
  const [premium, setPremium] = useState<number>(0);
  const [rate, setRate] = useState<number>(5);
  const [months, setMonths] = useState<number>(6);

  useEffect(() => {
    let currentRate = 5;
    // Calculation Logic as requested:
    // 5% < 50k
    // 4% for 50k to 99,999k (prompt says 50-90k, usually slabs cover gaps)
    // 3.5% > 100k (1 Lakh)
    if (salary >= 100000) {
      currentRate = 3.5;
    } else if (salary >= 50000) {
      currentRate = 4;
    } else {
      currentRate = 5;
    }
    
    setRate(currentRate);
    setPremium((salary * currentRate) / 100);
  }, [salary]);

  const handleSalaryChange = (val: string) => {
    const numericValue = parseInt(val.replace(/\D/g, ''), 10);
    setSalary(isNaN(numericValue) ? 0 : numericValue);
  };

  const handleApply = () => {
    // Save current quote state to session storage for the flow
    const quote = { salary, premium, rate, months };
    sessionStorage.setItem('careerguard_pending_quote', JSON.stringify(quote));

    if (CareerGuardAPI.isAuthenticated()) {
      navigate('/review-policy');
    } else {
      navigate('/signup');
    }
  };

  return (
    <div id="calculator" className="py-16 bg-white animate-fade-in-up">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Premium Calculator</h2>
          <p className="mt-4 text-lg text-slate-600">Calculate your coverage limit and monthly premium based on your current salary.</p>
        </div>

        <div className="bg-slate-50 rounded-3xl p-8 shadow-xl border-none grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Monthly Base Salary (₹)</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">₹</span>
                <input 
                  type="text" 
                  value={salary === 0 ? "" : salary.toLocaleString()}
                  onChange={(e) => handleSalaryChange(e.target.value)}
                  className="w-full pl-8 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-lg font-medium"
                  placeholder="e.g. 60,000"
                />
              </div>
              <input 
                type="range" 
                min="20000" 
                max="250000" 
                step="5000"
                value={salary}
                onChange={(e) => setSalary(Number(e.target.value))}
                className="w-full mt-4 accent-emerald-500 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-2">
                <span>20k</span>
                <span>250k+</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Notice Period Coverage (Months)</label>
              <div className="flex flex-wrap gap-2">
                {[1, 2, 3, 6, 9].map((m) => (
                  <button
                    key={m}
                    onClick={() => setMonths(m)}
                    className={`flex-grow py-2 px-3 rounded-xl border text-xs font-bold transition-all ${
                      months === m 
                        ? 'bg-emerald-500 border-emerald-500 text-white shadow-md' 
                        : 'bg-white border-slate-200 text-slate-600 hover:border-emerald-300'
                    }`}
                  >
                    {m} {m === 1 ? 'Mo' : 'Mos'}
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-slate-400 mt-2 italic font-medium">*Choose a duration that matches your employment contract.</p>
            </div>
          </div>

          <div className="bg-slate-900 rounded-2xl p-8 text-white transform hover:scale-[1.02] transition-transform duration-300 shadow-2xl border-none">
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-emerald-400 font-bold text-xs uppercase tracking-widest">Live Quote</h3>
              <div className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded-md text-[10px] font-bold border border-emerald-500/20">
                {rate}% PREMIUM RATE
              </div>
            </div>
            <div className="space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-slate-800">
                <div>
                  <span className="text-slate-400 text-sm block">Monthly Premium</span>
                  <span className="text-[10px] text-emerald-500/70 font-bold uppercase tracking-tighter">({rate}% of Salary)</span>
                </div>
                <span className="text-2xl font-bold text-emerald-400">₹{premium.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-end pb-4 border-none">
                <span className="text-slate-400 text-sm">Target Coverage</span>
                <span className="text-xl font-bold">{months} Months</span>
              </div>
              <div className="flex justify-between items-end border-none">
                <div className="space-y-1">
                  <span className="text-slate-400 text-sm block">Max Buyout Benefit</span>
                  <span className="text-[10px] text-slate-500 font-medium uppercase tracking-widest">Guaranteed Payout</span>
                </div>
                <span className="text-3xl font-extrabold text-white">₹{(salary * months).toLocaleString()}</span>
              </div>
            </div>
            
            <button 
              onClick={handleApply}
              className="w-full mt-10 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold py-5 rounded-2xl transition-all shadow-xl shadow-emerald-500/10 active:scale-95 group flex items-center justify-center gap-2"
            >
              Get Full Protection Quote
              <span className="group-hover:translate-x-1 transition-transform"><Icons.ArrowRight /></span>
            </button>
            <p className="text-center text-[10px] text-slate-500 mt-4 leading-relaxed font-medium">
              *Approved in minutes. IRDAI registered protection pool.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PremiumCalculator;
