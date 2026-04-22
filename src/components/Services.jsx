import React from 'react';
import { ChevronRight } from 'lucide-react';
import resSolar from '../assets/residential.png';
import commSolar from '../assets/commercial.png';
import batteryStorage from '../assets/battery.png';

const Services = ({ scrollTo }) => {
  return (
    <section className="py-24 bg-slate-50" id="services">
      <div className="container mx-auto px-6">
        <div className="section-head text-center">
          <span>Our Expertise</span>
          <h2>Complete Solar Solutions</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { img: resSolar, title: 'Residential Solar', desc: 'Reduce your monthly home electricity bills to near zero.' },
            { img: commSolar, title: 'Commercial Solar', desc: 'Power your business and factories with zero-cost energy.' },
            { img: batteryStorage, title: 'Solar Maintenance', desc: 'Ensuring your systems run at peak performance for 25 years.' }
          ].map((s, i) => (
            <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200 hover:-translate-y-3 hover:shadow-xl hover:border-primary-light transition-all duration-400 group">
              <div className="h-64 overflow-hidden">
                <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3">{s.title}</h3>
                <p className="text-slate-500">{s.desc}</p>
                <div 
                  onClick={() => scrollTo('contact')}
                  className="text-primary font-extrabold flex items-center gap-2 mt-6 cursor-pointer uppercase text-[0.9rem] tracking-wider"
                >
                  Inquire Now <ChevronRight size={18} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
