
import React from 'react';
import { Icons } from '../constants';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-white">
              <Icons.Shield />
              <span className="text-xl font-bold tracking-tight">CareerGuard</span>
            </div>
            <p className="text-sm leading-relaxed">
              Empowering employees to pursue better opportunities without the stress of notice period payouts. 
              Modern insurance for the modern career.
            </p>
            <div className="flex gap-4">
              <a href="mailto:support@careerguard.com" className="hover:text-emerald-400 transition-colors"><Icons.Mail /></a>
              <a href="https://wa.me/919876543210" target="_blank" className="hover:text-emerald-500 transition-colors"><Icons.WhatsApp /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/" className="hover:text-emerald-400">About Us</Link></li>
              <li><Link to="/" className="hover:text-emerald-400">How It Works</Link></li>
              <li><Link to="/calculator" className="hover:text-emerald-400">Premium Calculator</Link></li>
              <li><Link to="/contact" className="hover:text-emerald-400">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Legal</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/terms" className="hover:text-emerald-400">Terms & Conditions</Link></li>
              <li><Link to="/privacy" className="hover:text-emerald-400">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-emerald-400">Claim Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Contact Office</h4>
            <p className="text-sm leading-relaxed">
              BKC, Level 4, Mumbai, India<br/>
              Phone: +91 9876543210<br/>
              Email: support@careerguard.com
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} CareerGuard Insurance Services Ltd. IRDAI Registered. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
