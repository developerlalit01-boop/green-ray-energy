import React from 'react';
import { MessageSquare, Settings, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  { 
    icon: <MessageSquare size={32} />, 
    title: 'Consultation', 
    desc: 'Expert advice to understand your energy needs and site feasibility.',
    color: 'bg-blue-500' 
  },
  { 
    icon: <Settings size={32} />, 
    title: 'Site Survey', 
    desc: 'Technical assessment of your rooftop space and shadow analysis.',
    color: 'bg-amber-500' 
  },
  { 
    icon: <ShieldCheck size={32} />, 
    title: 'Installation', 
    desc: 'Quick and professional system setup by our certified experts.',
    color: 'bg-emerald-500' 
  },
  { 
    icon: <Zap size={32} />, 
    title: 'Activation', 
    desc: 'Power up and start saving with grid synchronization.',
    color: 'bg-primary' 
  }
];

const Process = () => {
  return (
    <section className="py-32 bg-secondary relative overflow-hidden" id="process">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[120px] rounded-full -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full -ml-48 -mb-48" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="section-head text-center max-w-3xl mx-auto">
          <span className="text-primary">The Process</span>
          <h2 className="text-white">Your Seamless Journey to Solar Energy</h2>
          <p className="text-slate-400 mt-6 text-lg">We've simplified the transition to renewable energy into four easy, professional steps.</p>
        </div>

        <div className="relative mt-24">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-10 rounded-[40px] text-center relative hover:bg-white/10 transition-all duration-500 hover:-translate-y-4">
                  {/* Step Number */}
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-secondary border border-white/20 rounded-full flex items-center justify-center text-primary font-black text-xl shadow-2xl">
                    {i + 1}
                  </div>

                  {/* Icon Box */}
                  <div className={`w-24 h-24 ${step.color} text-white rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                    {step.icon}
                  </div>

                  <h4 className="text-2xl font-bold text-white mb-4 tracking-tight">{step.title}</h4>
                  <p className="text-slate-400 text-base leading-relaxed">{step.desc}</p>
                  
                  {/* Decorative Bottom Line */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-primary group-hover:w-1/2 transition-all duration-500 rounded-t-full" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-24 text-center">
          <div className="inline-flex items-center gap-4 bg-white/5 p-4 rounded-3xl border border-white/10">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(n => (
                <div key={n} className="w-10 h-10 rounded-full bg-slate-800 border-2 border-secondary flex items-center justify-center text-xs font-bold text-white">
                  {n}
                </div>
              ))}
            </div>
            <p className="text-slate-400 text-sm">Join <span className="text-white font-bold">500+ families</span> who started their journey last month.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
