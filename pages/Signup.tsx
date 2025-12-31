
import React, { useState } from 'react';
import { Icons } from '../constants';
import { Link, useNavigate } from 'react-router-dom';
import { CareerGuardAPI } from '../api';
import { EmploymentType } from '../types';

const Signup: React.FC = () => {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState('+91 ');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    salary: '',
    password: '',
    employerName: '',
    noticePeriodDays: '60',
    jobRole: '',
    employmentType: 'Full-time' as EmploymentType
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSalaryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '');
    setFormData({ ...formData, salary: val });
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;
    if (!val.startsWith('+91 ')) {
      val = '+91 ' + val.replace(/^\+91\s*/, '');
    }
    const prefix = '+91 ';
    const rest = val.slice(prefix.length).replace(/\D/g, '').slice(0, 10);
    setPhoneNumber(prefix + rest);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const response = await CareerGuardAPI.signup({
        ...formData,
        phone: phoneNumber,
        salary: parseInt(formData.salary, 10)
      });

      if (response.success) {
        // Check if there was a pending quote flow
        const hasPendingQuote = sessionStorage.getItem('careerguard_pending_quote');
        if (hasPendingQuote) {
          navigate('/review-policy');
        } else {
          navigate('/dashboard');
        }
      } else {
        setError(response.message || 'Signup failed');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 animate-fade-in-up">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link to="/" className="flex justify-center items-center gap-2 mb-6">
          <div className="bg-emerald-500 p-2 rounded-lg text-white">
            <Icons.Shield />
          </div>
          <span className="text-2xl font-bold text-slate-900 tracking-tight">CareerGuard</span>
        </Link>
        <h2 className="text-center text-3xl font-extrabold text-slate-900 tracking-tight">Get protected today</h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          Already have a policy?{' '}
          <Link to="/login" className="font-medium text-emerald-600 hover:text-emerald-500">
            Sign in
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-2xl">
        <div className="bg-white py-10 px-4 shadow-xl sm:rounded-3xl border border-slate-100 sm:px-10">
          {error && (
            <div className="mb-6 p-4 bg-rose-50 border border-rose-100 text-rose-600 text-sm rounded-xl">
              {error}
            </div>
          )}
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
                <input 
                  type="text" 
                  required 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="block w-full px-4 py-3 border border-slate-200 rounded-xl shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm transition-all" 
                  placeholder="John Doe" 
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  required 
                  value={phoneNumber}
                  onChange={handlePhoneChange}
                  className="block w-full px-4 py-3 border border-slate-200 rounded-xl shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm font-medium transition-all" 
                  placeholder="+91 98765 43210" 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Work Email</label>
                <input 
                  type="email" 
                  required 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="block w-full px-4 py-3 border border-slate-200 rounded-xl shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm transition-all" 
                  placeholder="john@company.com" 
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Employer Name</label>
                <input 
                  type="text" 
                  required 
                  value={formData.employerName}
                  onChange={(e) => setFormData({...formData, employerName: e.target.value})}
                  className="block w-full px-4 py-3 border border-slate-200 rounded-xl shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm transition-all" 
                  placeholder="Current Company" 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Current Monthly Salary (₹)</label>
                <input 
                  type="text" 
                  required 
                  value={formData.salary}
                  onChange={handleSalaryChange}
                  inputMode="numeric"
                  className="block w-full px-4 py-3 border border-slate-200 rounded-xl shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm font-medium transition-all" 
                  placeholder="60000" 
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Notice Period (Days)</label>
                <input 
                  type="number" 
                  required 
                  value={formData.noticePeriodDays}
                  onChange={(e) => setFormData({...formData, noticePeriodDays: e.target.value})}
                  className="block w-full px-4 py-3 border border-slate-200 rounded-xl shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm transition-all" 
                  placeholder="90" 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Job Role</label>
                <input 
                  type="text" 
                  required 
                  value={formData.jobRole}
                  onChange={(e) => setFormData({...formData, jobRole: e.target.value})}
                  className="block w-full px-4 py-3 border border-slate-200 rounded-xl shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm transition-all" 
                  placeholder="e.g. Developer" 
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Employment Type</label>
                <select 
                  value={formData.employmentType}
                  onChange={(e) => setFormData({...formData, employmentType: e.target.value as EmploymentType})}
                  className="block w-full px-4 py-3 border border-slate-200 rounded-xl shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm transition-all"
                >
                  <option value="Full-time">Full-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Probation">Probation</option>
                </select>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-50">
              <label className="block text-sm font-semibold text-slate-700 mb-1">Create Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  required 
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="block w-full px-4 py-3 border border-slate-200 rounded-xl shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm transition-all pr-12" 
                  placeholder="••••••••" 
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <Icons.EyeOff /> : <Icons.Eye />}
                </button>
              </div>
            </div>

            <div className="flex items-center">
              <input id="terms" type="checkbox" required className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-slate-300 rounded" />
              <label htmlFor="terms" className="ml-2 block text-xs text-slate-600">
                I agree to CareerGuard's <Link to="/terms" className="text-emerald-600 font-semibold hover:underline">Terms of Service</Link> and <Link to="/privacy" className="text-emerald-600 font-semibold hover:underline">Privacy Policy</Link>.
              </label>
            </div>

            <div>
              <button 
                type="submit" 
                disabled={loading}
                className="w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-emerald-500 hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-all active:scale-95 disabled:opacity-70"
              >
                {loading ? 'Registering...' : 'Register & Apply'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
