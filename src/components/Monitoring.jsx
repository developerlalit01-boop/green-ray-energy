import React from 'react';
import { Smartphone, Zap, TrendingUp, Bell } from 'lucide-react';
import { motion } from 'framer-motion';

const Monitoring = () => {
  return (
    <section className="py-32 bg-white overflow-hidden" id="monitoring">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div>
          <div className="section-head">
            <span>Smart Monitoring</span>
            <h2>Control Your Energy from Anywhere</h2>
          </div>
          <p className="text-slate-500 text-lg mb-12 leading-relaxed">
            Our intelligent monitoring system gives you complete visibility into your solar performance. Track savings, generation, and health in real-time with our mobile app.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {[
              { icon: <TrendingUp />, title: 'Live Tracking', desc: 'Real-time generation data.' },
              { icon: <Zap />, title: 'Grid Sync', desc: 'Monitor export to grid.' },
              { icon: <Bell />, title: 'Smart Alerts', desc: 'Instant service notifications.' },
              { icon: <Smartphone />, title: 'Eco Insights', desc: 'Carbon footprint analysis.' }
            ].map((f, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-12 h-12 bg-primary-light text-primary rounded-xl flex items-center justify-center shrink-0">
                  {f.icon}
                </div>
                <div>
                  <h4 className="font-bold text-secondary mb-1">{f.title}</h4>
                  <p className="text-slate-500 text-sm">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          {/* App Mockup Visual */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="relative z-10 bg-secondary w-full max-w-[340px] h-[680px] rounded-[3rem] border-[12px] border-slate-800 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] mx-auto overflow-hidden flex flex-col"
          >
            <div className="bg-primary p-8 pt-12 pb-20">
              <div className="flex justify-between items-center text-white mb-8">
                <div>
                  <p className="text-xs opacity-70">Hello, Green Owner</p>
                  <h3 className="text-lg font-bold">Current Status</h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/20" />
              </div>
              <div className="text-center text-white">
                <p className="text-sm opacity-80 mb-2">Generating Now</p>
                <h1 className="text-5xl font-black">4.82 kW</h1>
              </div>
            </div>

            <div className="bg-white flex-1 -mt-10 rounded-t-[2.5rem] p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs text-slate-400 mb-1">Today</p>
                  <p className="font-bold text-secondary text-lg">24.5 kWh</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs text-slate-400 mb-1">Monthly</p>
                  <p className="font-bold text-secondary text-lg">842 kWh</p>
                </div>
              </div>
              
              <div className="p-4 border border-slate-100 rounded-2xl">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-bold text-sm">Savings Trend</h4>
                  <TrendingUp size={16} className="text-primary" />
                </div>
                <div className="h-24 w-full bg-slate-50 rounded-lg flex items-end justify-between p-2 gap-1">
                  {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
                    <div key={i} style={{ height: `${h}%` }} className="flex-1 bg-primary/20 rounded-t-sm" />
                  ))}
                </div>
              </div>
              
              <button className="w-full py-4 bg-secondary text-white rounded-xl font-bold text-sm">
                View Detailed Report
              </button>
            </div>
          </motion.div>

          {/* Decorative Circles */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-slate-100 rounded-full z-0" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-slate-50 rounded-full z-0" />
        </div>
      </div>
    </section>
  );
};

export default Monitoring;
