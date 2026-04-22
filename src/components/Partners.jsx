import React from 'react';
import { motion } from 'framer-motion';

const brands = [
  'ADANI SOLAR', 'WAAREE', 'LUMINOUS', 'GROWATT', 'SUNGROW', 'VIKRAM SOLAR', 'LOOM SOLAR', 'TATA POWER'
];

const Partners = () => {
  return (
    <section className="py-14 bg-white border-b border-slate-100 overflow-hidden">
      <div className="container mx-auto px-6 mb-8 text-center">
        <p className="text-slate-400 font-bold uppercase text-[0.7rem] tracking-[3px]">Our Trusted Technology Partners</p>
      </div>
      
      <div className="relative flex overflow-x-hidden">
        <motion.div 
          className="flex whitespace-nowrap gap-16 items-center py-4"
          animate={{ x: [0, -1035] }} // Adjust based on content width
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "linear" 
          }}
        >
          {/* First set of brands */}
          {brands.map((p, i) => (
            <span 
              key={`b1-${i}`} 
              className="font-extrabold text-slate-200 text-3xl lg:text-5xl tracking-[4px] hover:text-primary transition-colors cursor-default"
            >
              {p}
            </span>
          ))}
          {/* Second set for seamless loop */}
          {brands.map((p, i) => (
            <span 
              key={`b2-${i}`} 
              className="font-extrabold text-slate-200 text-3xl lg:text-5xl tracking-[4px] hover:text-primary transition-colors cursor-default"
            >
              {p}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Partners;
