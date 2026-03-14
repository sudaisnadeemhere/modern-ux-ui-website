import React from 'react';
import { Check } from 'lucide-react';

const plans = [
  { name: 'Starter', price: '29.99', features: ['Up to 5 team members', '10GB storage', 'Basic analytics', 'Email support', 'API access', 'Mobile app'] },
  { name: 'Professional', price: '79.99', popular: true, features: ['Up to 25 team members', '100GB storage', 'Advanced analytics', 'Priority support', 'API access', 'Mobile app', 'Custom integrations', 'Advanced security'] },
  { name: 'Enterprise', price: '199.99', features: ['Unlimited team members', 'Unlimited storage', 'Enterprise analytics', '24/7 phone support', 'API access', 'Mobile app', 'Custom integrations', 'Advanced security', 'Dedicated account manager', 'Custom SLA'] }
];

export default function Pricing() {
  return (
    <section className="py-24 px-6 bg-slate-950/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 italic">Simple, Transparent</h2>
          <h2 className="text-4xl md:text-5xl font-bold text-blue-500">Pricing Plans</h2>
          <p className="text-slate-400 mt-4">Choose the perfect plan for your needs. All plans include a 14-day free trial.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div key={idx} className={`relative p-8 rounded-2xl border ${plan.popular ? 'border-blue-500 bg-blue-500/5 shadow-[0_0_40px_-15px_rgba(59,130,246,0.5)]' : 'border-slate-800 bg-[#0f172a]'} transition-transform hover:-translate-y-2`}>
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest">
                  ★ Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold text-center mb-2">{plan.name}</h3>
              <div className="text-center mb-8">
                <span className="text-4xl font-bold text-blue-400">${plan.price}</span>
                <span className="text-slate-500 text-sm">/month</span>
              </div>
              <ul className="space-y-4 mb-10">
                {plan.features.map(feat => (
                  <li key={feat} className="flex items-center gap-3 text-slate-300 text-sm">
                    <Check size={16} className="text-blue-500" /> {feat}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 rounded-xl font-bold transition-all ${plan.popular ? 'bg-blue-600 hover:bg-blue-500' : 'bg-slate-800 hover:bg-slate-700'}`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}