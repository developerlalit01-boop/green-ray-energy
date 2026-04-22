import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = () => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div 
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[10000] bg-secondary flex flex-col items-center justify-center"
        >
          <div className="relative w-32 h-32 flex items-center justify-center">
            {/* Spinning Sun Rings */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-t-4 border-r-4 border-primary rounded-full"
            />
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="absolute inset-4 border-b-4 border-l-4 border-white/20 rounded-full"
            />
            
            {/* Core Icon */}
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-white text-3xl font-black"
            >
              GR
            </motion.div>
          </div>
          
          <div className="mt-12 overflow-hidden w-64 h-1 bg-white/10 rounded-full relative">
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="absolute inset-0 bg-primary"
            />
          </div>
          <p className="mt-6 text-white/40 text-[0.7rem] uppercase tracking-[4px] font-bold">Powering Your Future</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
