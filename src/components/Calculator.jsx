import React from 'react';
import { Calculator as CalcIcon } from 'lucide-react';

const Calculator = ({ bill, setBill, savings }) => {
  return (
    <section className="py-24" id="calc">
      <div className="container mx-auto px-6">
        <div className="bg-white border border-slate-200 rounded-[32px] grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] overflow-hidden shadow-2xl">
          <div className="p-12 lg:p-20">
            <div className="section-head">
              <span>Savings</span>
              <h2>Solar ROI Calculator</h2>
            </div>
            <p className="text-slate-500 mb-10 text-lg">Enter your monthly bill to see how much you can save by switching to solar today.</p>
            <div className="space-y-3">
              <label className="block font-bold text-secondary">Monthly Electricity Bill (₹)</label>
              <input 
                type="number" 
                placeholder="5000" 
                value={bill} 
                onChange={e => setBill(e.target.value)} 
                className="w-full p-5 rounded-2xl border border-slate-200 text-xl outline-none bg-slate-50 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary-light transition-all"
              />
            </div>
          </div>
          <div className="bg-slate-50 p-12 lg:p-20 flex flex-col items-center justify-center border-l border-slate-200">
            {savings ? (
              <div className="w-full space-y-10 text-center">
                <div className="space-y-2">
                  <p className="font-bold uppercase text-[0.85rem] tracking-wider text-slate-500">Yearly Savings</p>
                  <h2 className="text-4xl lg:text-5xl font-extrabold text-secondary">₹{savings.yearly.toLocaleString()}</h2>
                </div>
                <div className="space-y-2">
                  <p className="font-bold uppercase text-[0.85rem] tracking-wider text-slate-500">25-Year Lifetime Savings</p>
                  <h1 className="text-5xl lg:text-7xl font-extrabold text-primary">₹{savings.lifetime.toLocaleString()}</h1>
                </div>
              </div>
            ) : (
              <div className="text-center text-slate-400">
                <CalcIcon size={80} strokeWidth={1} className="mx-auto mb-4" />
                <p className="text-lg">Input your bill to calculate results</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Calculator;
