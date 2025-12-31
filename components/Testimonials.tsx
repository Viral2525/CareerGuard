
import React, { useState } from 'react';
import { Testimonial } from '../types';

const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Ananya Sharma',
    role: 'Senior Product Designer',
    company: 'Fintech Corp',
    content: 'CareerGuard gave me the financial courage to quit my toxic workplace immediately. They handled the 3-month payout seamlessly.',
    avatar: 'https://picsum.photos/seed/ananya/100/100'
  },
  {
    id: '2',
    name: 'Rohan Mehta',
    role: 'Full Stack Developer',
    company: 'Unicorn AI',
    content: 'The calculator was spot on. Paid a small premium for 2 years, and when a dream offer came with an immediate start, CG was there.',
    avatar: 'https://picsum.photos/seed/rohan/100/100'
  }
];

const Testimonials: React.FC = () => {
  const [testimonials, setTestimonials] = useState(INITIAL_TESTIMONIALS);
  const [showForm, setShowForm] = useState(false);
  const [newTestimonial, setNewTestimonial] = useState({ name: '', role: '', content: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const t: Testimonial = {
      id: Date.now().toString(),
      name: newTestimonial.name,
      role: newTestimonial.role,
      company: 'Verified User',
      content: newTestimonial.content,
      avatar: `https://picsum.photos/seed/${newTestimonial.name}/100/100`
    };
    setTestimonials([t, ...testimonials]);
    setShowForm(false);
    setNewTestimonial({ name: '', role: '', content: '' });
  };

  return (
    <div className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div className="text-left">
            <h2 className="text-3xl font-bold text-slate-900">Success Stories</h2>
            <p className="text-slate-600 mt-2">Real professionals who made the switch with CareerGuard.</p>
          </div>
          <button 
            onClick={() => setShowForm(!showForm)}
            className="mt-6 md:mt-0 px-6 py-3 bg-white border border-slate-200 text-slate-900 font-semibold rounded-xl hover:bg-slate-50 transition-all shadow-sm"
          >
            {showForm ? 'Cancel' : 'Share Your Story'}
          </button>
        </div>

        {showForm && (
          <div className="mb-16 bg-white p-8 rounded-3xl shadow-xl border border-emerald-100 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold mb-6">Tell us about your experience</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  required
                  value={newTestimonial.name}
                  onChange={(e) => setNewTestimonial({...newTestimonial, name: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none" 
                />
                <input 
                  type="text" 
                  placeholder="Professional Role" 
                  required
                  value={newTestimonial.role}
                  onChange={(e) => setNewTestimonial({...newTestimonial, role: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none" 
                />
              </div>
              <textarea 
                placeholder="How did CareerGuard help you?" 
                rows={4} 
                required
                value={newTestimonial.content}
                onChange={(e) => setNewTestimonial({...newTestimonial, content: e.target.value})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none resize-none"
              />
              <button type="submit" className="w-full py-4 bg-emerald-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-900/10">
                Submit Story
              </button>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
              <p className="text-slate-600 italic mb-8">"{t.content}"</p>
              <div className="mt-auto flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="font-bold text-slate-900">{t.name}</h4>
                  <p className="text-xs text-slate-500">{t.role} @ {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
