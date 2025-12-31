
import React, { useState, useEffect } from 'react';
import { Icons } from '../constants';
import { CareerGuardAPI } from '../api';
import { useNavigate } from 'react-router-dom';

const Payment: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [quote, setQuote] = useState<any>(null);

  useEffect(() => {
    const savedQuote = sessionStorage.getItem('careerguard_pending_quote');
    if (savedQuote) {
      setQuote(JSON.parse(savedQuote));
    } else {
      navigate('/calculator');
    }
  }, [navigate]);

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate payment processing delay
    setTimeout(async () => {
      await CareerGuardAPI.activatePolicy();
      sessionStorage.removeItem('careerguard_pending_quote');
      setLoading(false);
      navigate('/dashboard');
    }, 2000);
  };

  if (!quote) return null;

  return (
    <div className="min-h-screen bg-slate-50 py-12 flex items-center justify-center animate-fade-in-up">
      <div className="max-w-md w-full px-4">
        <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden">
          <div className="bg-emerald-500 p-8 text-center">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Icons.CreditCard />
            </div>
            <h2 className="text-2xl font-bold text-white">Complete Payment</h2>
            <p className="text-emerald-50 text-sm mt-1">Safe & Secure 256-bit SSL encrypted</p>
          </div>

          <form onSubmit={handlePayment} className="p-8 space-y-6">
            <div className="flex justify-between items-center pb-6 border-b border-slate-50 mb-4">
              <span className="text-slate-500 font-medium">Amount to Pay</span>
              <span className="text-2xl font-extrabold text-slate-900">₹{quote.premium.toLocaleString()}</span>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Card Holder Name</label>
                <input type="text" required className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-medium" placeholder="JOHN DOE" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Card Number</label>
                <div className="relative">
                  <input type="text" required className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-medium pr-12" placeholder="•••• •••• •••• ••••" />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-20"><Icons.CreditCard /></div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Expiry (MM/YY)</label>
                  <input type="text" required className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-medium" placeholder="MM / YY" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">CVV</label>
                  <input type="password" required maxLength={3} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-medium" placeholder="•••" />
                </div>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-5 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-all shadow-xl active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  Processing...
                </>
              ) : (
                <>Pay Now ₹{quote.premium.toLocaleString()}</>
              )}
            </button>

            <div className="flex items-center justify-center gap-4 pt-4 grayscale opacity-40">
              <div className="h-4 bg-slate-200 w-10 rounded"></div>
              <div className="h-4 bg-slate-200 w-10 rounded"></div>
              <div className="h-4 bg-slate-200 w-10 rounded"></div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Payment;
