import React from 'react';
import { Icons } from '../constants';
import PremiumCalculator from '../components/PremiumCalculator';
import Testimonials from '../components/Testimonials';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-20 pb-24 md:pt-32 md:pb-40 bg-white overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-emerald-50 rounded-full blur-3xl opacity-50 -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
                Professional Career Insurance
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight">
                Don't let notice periods <span className="text-emerald-500">hold you back.</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-600 max-w-lg mx-auto md:mx-0 leading-relaxed">
                Unlock your dream job without the financial burden of contract buyouts. We cover your notice period costs so you can transition seamlessly.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link to="/signup" className="px-8 py-4 bg-emerald-500 text-white font-bold rounded-2xl shadow-xl shadow-emerald-500/20 hover:bg-emerald-600 transition-all flex items-center justify-center gap-2 group active:scale-95">
                  Get Covered Now
                  <span className="group-hover:translate-x-1 transition-transform"><Icons.ArrowRight /></span>
                </Link>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-8 pt-4 text-slate-400">
                <div className="flex items-center gap-2"><Icons.Check /><span className="text-sm font-semibold">Instant Payout</span></div>
                <div className="flex items-center gap-2"><Icons.Check /><span className="text-sm font-semibold">No Paperwork</span></div>
                <div className="flex items-center gap-2"><Icons.Check /><span className="text-sm font-semibold">IRDAI Registered</span></div>
              </div>
            </div>
            <div className="relative animate-fade-in-up delay-200">
              {/* Abstract Professional Graphic */}
              <div className="relative z-10 w-full aspect-[4/3] bg-slate-900 rounded-[3rem] shadow-2xl overflow-hidden p-8 border border-slate-800">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl"></div>
                <div className="relative h-full flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <div className="text-emerald-400 font-mono text-xs uppercase tracking-widest">Protection Active</div>
                      <div className="text-white text-2xl font-bold">CareerGuard Plus</div>
                    </div>
                    <div className="bg-emerald-500 p-2 rounded-xl text-white">
                      <Icons.Shield />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="h-2 w-3/4 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full w-2/3 bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
                    </div>
                    <div className="flex justify-between text-xs text-slate-400 font-medium uppercase tracking-wider">
                      <span>Waiting Period</span>
                      <span className="text-emerald-400">Claim Eligible in 45 Days</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    <div className="bg-slate-800/50 p-4 rounded-2xl border-none">
                      <div className="text-slate-500 text-[10px] uppercase font-bold mb-1">Coverage Limit</div>
                      <div className="text-white font-bold text-lg">₹4,50,000</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-3xl shadow-xl z-20 hidden lg:block border border-slate-100 max-w-xs transform hover:-translate-y-2 transition-transform duration-300">
                <div className="flex items-center gap-4 mb-3">
                  <div className="bg-emerald-100 text-emerald-600 p-2 rounded-full"><Icons.CreditCard /></div>
                  <span className="font-bold text-slate-900">Instant Buyout</span>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed">Funds are transferred directly to your employer account within 24 hours of approval.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">How It Works</h2>
            <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-lg">Three simple steps to professional mobility during your job switch.</p>
          </div>
          
          <div className="bg-white p-4 sm:p-8 rounded-[3rem] shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-50/50 to-transparent pointer-events-none"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              {[
                {
                  title: "Register Early",
                  desc: "Sign up while you're currently employed. A small monthly payment secures your future career freedom.",
                  icon: <Icons.User />,
                  delay: "delay-100"
                },
                {
                  title: "Maintain Policy",
                  desc: "Stay protected with automatic monthly payments. Coverage becomes active for claims after just 6 months.",
                  icon: <Icons.Shield />,
                  delay: "delay-200"
                },
                {
                  title: "Submit & Transition",
                  desc: "When you're ready to switch, submit your claim. We pay your notice cost so you can start immediately.",
                  icon: <Icons.ArrowRight />,
                  delay: "delay-300"
                }
              ].map((step, idx) => (
                <div key={idx} className={`p-8 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-all group animate-fade-in-up ${step.delay}`}>
                  <div className="w-16 h-16 bg-slate-900 text-white rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-500 transition-colors duration-300 transform group-hover:rotate-3 shadow-lg">
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-slate-900">{step.title}</h3>
                  <p className="text-slate-500 leading-relaxed text-sm">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PremiumCalculator />

      {/* FAQs */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-extrabold text-slate-900 text-center mb-16 animate-fade-in-up tracking-tight">Frequently Asked Questions</h2>
          <div className="space-y-6 animate-fade-in-up delay-200">
            {[
              { q: "Is this legal?", a: "Yes, CareerGuard is a registered financial product. It works like any other indemnity insurance where we cover your contractual liabilities as per Indian labor laws." },
              { q: "When can I make a claim?", a: "You can make a claim after 6 continuous months of being covered under the policy. This ensures the sustainability of our pool for all users." },
              { q: "Does my employer need to know?", a: "No, this is a private policy between you and CareerGuard. Your employer is only notified if you choose for us to pay them directly during the exit process." },
              { q: "What if my notice period is short?", a: "We cover whatever is specified in your employment contract, up to a maximum of 6 months' salary. You only pay for the coverage you need." }
            ].map((faq, idx) => (
              <details key={idx} className="group border-b border-slate-100 pb-6">
                <summary className="flex justify-between items-center font-bold text-lg cursor-pointer list-none hover:text-emerald-600 transition-colors">
                  {faq.q}
                  <span className="group-open:rotate-180 transition-transform text-slate-400 group-hover:text-emerald-500"><Icons.ArrowRight /></span>
                </summary>
                <p className="mt-4 text-slate-600 leading-relaxed text-sm md:text-base">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
    </div>
  );
};

export default Home;