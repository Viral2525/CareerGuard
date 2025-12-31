
import React, { useEffect, useState } from 'react';
import { Icons } from '../constants';
import { CareerGuardAPI } from '../api';
import { useNavigate, Link } from 'react-router-dom';

const ReviewPolicy: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(CareerGuardAPI.getCurrentUser());
  const [quote, setQuote] = useState<any>(null);

  useEffect(() => {
    if (!CareerGuardAPI.isAuthenticated()) {
      navigate('/login');
      return;
    }

    const savedQuote = sessionStorage.getItem('careerguard_pending_quote');
    if (savedQuote) {
      setQuote(JSON.parse(savedQuote));
    } else if (user) {
      // If no quote in session, use user's defaults
      setQuote({
        salary: user.salary,
        premium: user.monthlyPremium,
        months: user.noticePeriodDays / 30,
        rate: (user.monthlyPremium / user.salary) * 100
      });
    }
  }, [navigate, user]);

  if (!user || !quote) return null;

  return (
    <div className="min-h-screen bg-slate-50 py-12 animate-fade-in-up">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center gap-4">
          <Link to="/calculator" className="text-slate-400 hover:text-slate-600 transition-colors">
            <Icons.ArrowLeft />
          </Link>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Review Your Policy</h1>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          {/* Header */}
          <div className="bg-slate-900 p-8 text-white">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-emerald-400 font-mono text-xs uppercase tracking-widest mb-1">Policy Summary</p>
                <h2 className="text-2xl font-bold">CareerGuard Individual</h2>
              </div>
              <div className="bg-emerald-500 p-2 rounded-xl">
                <Icons.Shield />
              </div>
            </div>
          </div>

          <div className="p-8 space-y-8">
            {/* Identity Info */}
            <div className="grid grid-cols-2 gap-6 pb-6 border-b border-slate-50">
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Policy Holder</p>
                <p className="text-slate-900 font-semibold">{user.name}</p>
                <p className="text-xs text-slate-500">{user.email}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Employer</p>
                <p className="text-slate-900 font-semibold">{user.employerName}</p>
                <p className="text-xs text-slate-500">{user.jobRole}</p>
              </div>
            </div>

            {/* Financial Details */}
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <span className="text-slate-600 font-medium">Monthly Salary Base</span>
                <span className="text-slate-900 font-bold">₹{quote.salary.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <span className="text-slate-600 font-medium">Notice Period Coverage</span>
                <span className="text-slate-900 font-bold">{quote.months} Months</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                <span className="text-emerald-800 font-medium">Monthly Premium</span>
                <span className="text-emerald-600 font-extrabold text-xl">₹{quote.premium.toLocaleString()}</span>
              </div>
            </div>

            {/* Coverage Highlight */}
            <div className="bg-slate-900 rounded-2xl p-6 text-white relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2 text-emerald-400">
                  <Icons.Check />
                  <span className="text-xs font-bold uppercase tracking-widest">Maximum Payout Benefit</span>
                </div>
                <p className="text-3xl font-extrabold">₹{(quote.salary * quote.months).toLocaleString()}</p>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  This policy covers up to {quote.months} months of your salary payout for contractual notice period buyouts.
                </p>
              </div>
              <div className="absolute top-0 right-0 p-4 opacity-5 scale-[2] pointer-events-none">
                <Icons.CreditCard />
              </div>
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start gap-3">
              <input type="checkbox" id="confirm" className="mt-1 h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-slate-300 rounded" />
              <label htmlFor="confirm" className="text-xs text-slate-500 leading-relaxed">
                I verify that the information above is accurate. I understand that a mandatory 180-day waiting period applies before claim eligibility.
              </label>
            </div>

            <button 
              onClick={() => navigate('/payment')}
              className="w-full py-5 bg-emerald-500 text-white font-bold rounded-2xl hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-500/20 active:scale-95"
            >
              Confirm & Proceed to Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewPolicy;
