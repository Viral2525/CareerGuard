
import React, { useState, useEffect, useRef } from 'react';
import { Icons } from '../constants';

const Contact: React.FC = () => {
  const [sent, setSent] = useState(false);
  const [showLiveChat, setShowLiveChat] = useState(false);
  const [chatMessages, setChatMessages] = useState<{sender: 'model' | 'user', text: string}[]>([
    { sender: 'model', text: 'Hi! Welcome to CareerGuard. How can I assist you with your career insurance today?' }
  ]);
  const [currentInput, setCurrentInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/919876543210', '_blank');
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentInput.trim()) return;
    
    const newMessages = [...chatMessages, { sender: 'user' as const, text: currentInput }];
    setChatMessages(newMessages);
    setCurrentInput('');

    // Simulate model response
    setTimeout(() => {
      setChatMessages(prev => [...prev, { 
        sender: 'model', 
        text: "Thanks for your message! Our human agents are currently busy, but I can tell you that CareerGuard premiums start as low as 3.5%. Would you like a quote?" 
      }]);
    }, 1000);
  };

  return (
    <div className="bg-white min-h-screen relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="animate-fade-in-up">
            <h1 className="text-5xl font-extrabold text-slate-900 mb-6">How can we <span className="text-emerald-500">help you?</span></h1>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              Our support team is available to help you with policy queries, claim status, or partnership inquiries.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="bg-slate-100 p-4 rounded-2xl text-slate-900"><Icons.Mail /></div>
                <div>
                  <h4 className="font-bold text-lg">Email Us</h4>
                  <p className="text-slate-500 hover:text-emerald-600 transition-colors">support@careerguard.com</p>
                  <p className="text-slate-500 hover:text-emerald-600 transition-colors">claims@careerguard.com</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="bg-slate-100 p-4 rounded-2xl text-slate-900"><Icons.Phone /></div>
                <div>
                  <h4 className="font-bold text-lg">Call Us</h4>
                  <p className="text-slate-500 hover:text-emerald-600 transition-colors">+91 9876543210</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="bg-slate-100 p-4 rounded-2xl text-slate-900"><Icons.MapPin /></div>
                <div>
                  <h4 className="font-bold text-lg">Visit Us</h4>
                  <p className="text-slate-500">Fintech Hub, Level 4, Bandra Kurla Complex</p>
                  <p className="text-slate-500">Mumbai, India - 400051</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 shadow-xl relative overflow-hidden animate-fade-in-up delay-200">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-100/30 rounded-full -mr-16 -mt-16 blur-2xl"></div>
            
            {sent ? (
              <div className="text-center py-20 animate-in zoom-in duration-300">
                <div className="w-20 h-20 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-6">
                  <Icons.Check />
                </div>
                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                <p className="text-slate-500">We'll get back to you within 2 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                    <input type="text" required className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all shadow-sm" placeholder="Jane Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                    <input type="email" required className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all shadow-sm" placeholder="jane@example.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Subject</label>
                  <select className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all shadow-sm">
                    <option>General Inquiry</option>
                    <option>Policy Question</option>
                    <option>Claim Update</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
                  <textarea required rows={5} className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all resize-none shadow-sm" placeholder="How can we help you?"></textarea>
                </div>
                <button type="submit" className="w-full py-5 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2">
                  Send Message <Icons.ArrowRight />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Floating Chat Buttons */}
      <div className="fixed bottom-8 right-8 z-[70] flex flex-col gap-4">
        {showLiveChat && (
          <div className="bg-white w-80 h-96 rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300">
            <div className="bg-slate-900 p-4 flex justify-between items-center text-white">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="font-bold text-sm">Live Support</span>
              </div>
              <button onClick={() => setShowLiveChat(false)} className="hover:text-emerald-400 transition-colors"><Icons.X /></button>
            </div>
            <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-slate-50">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${
                    msg.sender === 'user' 
                      ? 'bg-emerald-500 text-white rounded-tr-none shadow-md' 
                      : 'bg-white text-slate-800 rounded-tl-none border border-slate-100 shadow-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={chatEndRef}></div>
            </div>
            <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-100 flex gap-2 bg-white">
              <input 
                type="text" 
                value={currentInput}
                onChange={(e) => setCurrentInput(e.target.value)}
                placeholder="Type your message..." 
                className="flex-grow bg-slate-50 border border-slate-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500" 
              />
              <button type="submit" className="bg-emerald-500 text-white p-2 rounded-full hover:bg-emerald-600 transition-all">
                <Icons.Send />
              </button>
            </form>
          </div>
        )}
        <button 
          onClick={openWhatsApp}
          className="w-16 h-16 bg-white text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-slate-50 transition-all hover:scale-110 active:scale-95 group relative border border-slate-100"
          title="WhatsApp Us"
        >
          <Icons.WhatsApp />
          <span className="absolute right-full mr-4 bg-slate-900 text-white px-3 py-1 rounded-lg text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Chat on WhatsApp</span>
        </button>
        <button 
          onClick={() => setShowLiveChat(!showLiveChat)}
          className="w-16 h-16 bg-slate-900 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-slate-800 transition-all hover:scale-110 active:scale-95 group relative"
        >
          <Icons.Mail />
          <span className="absolute right-full mr-4 bg-slate-900 text-white px-3 py-1 rounded-lg text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Live Support</span>
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold">1</span>
        </button>
      </div>
    </div>
  );
};

export default Contact;
