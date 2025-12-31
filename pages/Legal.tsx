
import React from 'react';

const Legal: React.FC<{ title: string }> = ({ title }) => {
  return (
    <div className="bg-white py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">{title}</h1>
        <div className="prose prose-slate max-w-none text-slate-600 space-y-6">
          <p>Last updated: January 2024</p>
          <p>
            Welcome to CareerGuard. This document outlines the rules and regulations for the use of CareerGuard's 
            insurance services. By accessing this website we assume you accept these terms and conditions. 
            Do not continue to use CareerGuard if you do not agree to take all of the terms and conditions stated 
            on this page.
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-8">1. License</h2>
          <p>
            Unless otherwise stated, CareerGuard and/or its licensors own the intellectual property rights for all 
            material on CareerGuard. All intellectual property rights are reserved. You may access this from 
            CareerGuard for your own personal use subjected to restrictions set in these terms and conditions.
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-8">2. Payout Eligibility</h2>
          <p>
            Claims can only be initiated after a mandatory waiting period of 180 days (6 months) of continuous premium payment. 
            CareerGuard reserves the right to audit employment contracts prior to payout. Fraudulent claims will result in immediate 
            cancellation without refund.
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-8">3. Privacy Policy</h2>
          <p>
            Your privacy is important to us. It is CareerGuard's policy to respect your privacy regarding any 
            information we may collect from you across our website. We only ask for personal information when 
            we truly need it to provide a service to you.
          </p>
          {/* Repeat content for a substantial legal page feel */}
        </div>
      </div>
    </div>
  );
};

export default Legal;
