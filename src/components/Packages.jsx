import React from 'react';
import { Check, ArrowRight } from 'lucide-react';

const packages = [
  {
    name: 'Essential Home',
    power: '3kW System',
    price: '₹1,65,000*',
    subsidy: 'Up to ₹78,000',
    features: ['300-400 Units/Month', 'Tier-1 Mono PERC Panels', '10 Year Warranty', 'Free Maintenance (1yr)', 'Standard Mounting Structure'],
    popular: false
  },
  {
    name: 'Smart Premium',
    power: '5kW System',
    price: '₹2,50,000*',
    subsidy: 'Up to ₹78,000',
    features: ['500-650 Units/Month', 'Top-con Bi-facial Panels', '25 Year Warranty', 'Free Maintenance (3yrs)', 'Smart Mobile App Sync', 'Premium Aluminum Racking'],
    popular: true
  },
  {
    name: 'Industrial Pro',
    power: '10kW+ System',
    price: 'Custom Pricing',
    subsidy: 'N/A (Business Benefits)',
    features: ['1200+ Units/Month', 'High Density Modules', '30 Year Performance Warranty', 'Dedicated Service Manager', 'Real-time Grid Analysis', 'Custom Structural Design'],
    popular: false
  }
];

const Packages = ({ scrollTo }) => {
  return (
    <section className="py-32 bg-slate-50" id="packages">
      <div className="container mx-auto px-6">
        <div className="section-head text-center max-w-3xl mx-auto">
          <span>Investment Plans</span>
          <h2>Solar Packages Tailored for You</h2>
          <p className="text-slate-500 mt-4">Transparent pricing with no hidden costs. Choose the plan that fits your energy needs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">
          {packages.map((pkg, i) => (
            <div 
              key={i} 
              className={`relative bg-white rounded-[40px] p-10 border transition-all duration-500 hover:-translate-y-4 shadow-sm hover:shadow-2xl ${
                pkg.popular ? 'border-primary ring-4 ring-primary-light' : 'border-slate-200'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-primary text-white px-6 py-2 rounded-full text-sm font-black uppercase tracking-widest shadow-xl">
                  Most Popular
                </div>
              )}
              
              <div className="mb-10">
                <h4 className="text-2xl font-bold text-secondary mb-2">{pkg.name}</h4>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-secondary">{pkg.price}</span>
                </div>
                <p className="text-primary font-bold mt-2 text-sm">{pkg.subsidy} Subsidy Available</p>
                <div className="mt-4 inline-block bg-slate-100 px-4 py-1.5 rounded-xl text-sm font-bold text-slate-600">
                  {pkg.power} Output
                </div>
              </div>

              <ul className="space-y-4 mb-12">
                {pkg.features.map((feat, index) => (
                  <li key={index} className="flex gap-3 text-slate-500 text-[0.95rem]">
                    <Check size={20} className="text-primary shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => scrollTo('contact')}
                className={`w-full py-4 rounded-2xl font-black transition-all flex items-center justify-center gap-2 ${
                  pkg.popular ? 'bg-primary text-white hover:bg-primary-dark shadow-xl shadow-primary/20' : 'bg-secondary text-white hover:bg-slate-800'
                }`}
              >
                Choose This Plan <ArrowRight size={18} />
              </button>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-slate-400 text-sm">*Prices are indicative and vary based on site location and component selection.</p>
        </div>
      </div>
    </section>
  );
};

export default Packages;
