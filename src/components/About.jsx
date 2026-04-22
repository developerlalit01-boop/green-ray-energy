import React from 'react';
import { ShieldCheck, Zap } from 'lucide-react';
import resSolar from '../assets/residential.png';

const About = () => {
  return (
    <section className="py-24" id="about">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div className="relative">
          <img 
            src={resSolar} 
            alt="Solar Expert" 
            className="w-full rounded-[32px] shadow-2xl" 
          />
        </div>
        <div>
          <div className="section-head">
            <span>Why Green Ray Energy</span>
            <h2>Pioneering Solar Excellence in India</h2>
          </div>
          <p className="text-slate-500 mb-10 leading-relaxed text-lg">
            With a legacy of 15 years, we are dedicated to bringing clean, renewable energy to every Indian household and business. Our end-to-end solutions ensure a hassle-free transition to solar.
          </p>
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="text-primary mt-1"><ShieldCheck size={28} /></div>
              <div>
                <h4 className="text-xl font-bold mb-2">Certified Components</h4>
                <p className="text-slate-500">Only Tier-1 Bloomberg rated panels used for maximum efficiency.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="text-primary mt-1"><Zap size={28} /></div>
              <div>
                <h4 className="text-xl font-bold mb-2">Instant Subsidy</h4>
                <p className="text-slate-500">Direct government subsidy support up to ₹78,000 for your home.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
