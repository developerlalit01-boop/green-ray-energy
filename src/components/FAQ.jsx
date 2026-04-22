import React, { useState } from 'react';
import { HelpCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  { q: 'How much roof space is needed?', a: 'Typically, a 1kW solar system needs about 100 sq. ft. of shadow-free rooftop area. For a standard 3kW home system, you would need 300 sq. ft.' },
  { q: 'What is the government subsidy?', a: 'The central government offers up to ₹78,000 for residential systems through PM Surya Ghar Yojana. We help you with all the documentation.' },
  { q: 'Does solar work on cloudy days?', a: 'Yes, solar panels still generate power on cloudy days, but the efficiency is lower than on clear sunny days. Energy storage can help during low light.' },
  { q: 'How long do solar panels last?', a: 'Most modern solar panels come with a performance warranty of 25 years and can last even longer with minimal maintenance.' },
  { q: 'Is there any EMI option?', a: 'Yes, we provide easy EMI options through our banking partners with low-interest rates to make your transition affordable.' }
];

const FAQ = () => {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % faqs.length);
  const prev = () => setIndex((prev) => (prev - 1 + faqs.length) % faqs.length);

  return (
    <section className="py-24" id="faq">
      <div className="container mx-auto px-6">
        <div className="section-head text-center">
          <span>Queries</span>
          <h2>Frequently Asked Questions</h2>
        </div>

        <div className="mt-16 max-w-4xl mx-auto relative">
          <div className="bg-slate-50 p-10 lg:p-16 rounded-[40px] border border-slate-200 min-h-[350px] flex flex-col justify-center relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex gap-4 items-center mb-8">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shrink-0">
                    <HelpCircle size={28} />
                  </div>
                  <h4 className="text-2xl lg:text-3xl font-bold text-secondary leading-tight">{faqs[index].q}</h4>
                </div>
                <p className="text-slate-600 text-lg lg:text-xl leading-relaxed pl-16 border-l-4 border-primary/20">
                  {faqs[index].a}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-12">
            <div className="flex gap-3">
              {faqs.map((_, i) => (
                <button 
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${i === index ? 'w-12 bg-primary' : 'w-4 bg-slate-200 hover:bg-slate-300'}`}
                />
              ))}
            </div>
            <div className="flex gap-4">
              <button 
                onClick={prev}
                className="w-14 h-14 bg-white border border-slate-200 shadow-lg rounded-2xl flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all"
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                onClick={next}
                className="w-14 h-14 bg-white border border-slate-200 shadow-lg rounded-2xl flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
