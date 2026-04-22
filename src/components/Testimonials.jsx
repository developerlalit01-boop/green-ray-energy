import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  { name: 'Amit Sharma', role: 'Home Owner', text: 'Best decision for my home. My electricity bill is now zero! The team was very professional and supportive throughout the process.' },
  { name: 'Priya Patel', role: 'Business Owner', text: 'Professional team and seamless installation. Our industry savings are remarkable. Highly recommended for any commercial setup.' },
  { name: 'Rajesh Kumar', role: 'Industry Manager', text: 'The ROI is incredible. We saved lakhs in just the first year of installation. The quality of panels is top-notch.' },
  { name: 'Sanjay Gupta', role: 'Villa Owner', text: 'The service was exceptional. From site survey to final activation, everything was handled with extreme care and precision.' }
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="section-head text-center">
          <span>Customer Love</span>
          <h2>What Our Clients Say</h2>
        </div>

        <div className="relative mt-16 max-w-4xl mx-auto">
          <div className="relative overflow-hidden bg-white rounded-[40px] shadow-premium border border-slate-200 p-12 lg:p-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                <div className="flex justify-center gap-1.5 mb-8 text-primary">
                  {[...Array(5)].map((_, i) => <Star key={i} size={22} fill="currentColor" />)}
                </div>
                <p className="text-xl lg:text-2xl italic text-secondary mb-10 leading-relaxed">
                  "{testimonials[index].text}"
                </p>
                <div className="flex flex-col items-center">
                  <strong className="text-xl font-bold text-secondary">{testimonials[index].name}</strong>
                  <span className="text-slate-500 uppercase tracking-widest text-xs font-bold mt-1">{testimonials[index].role}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-6 lg:-left-12">
            <button 
              onClick={prev}
              className="w-12 h-12 lg:w-16 lg:h-16 bg-white shadow-xl rounded-full flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all border border-slate-100"
            >
              <ChevronLeft size={24} />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-6 lg:-right-12">
            <button 
              onClick={next}
              className="w-12 h-12 lg:w-16 lg:h-16 bg-white shadow-xl rounded-full flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all border border-slate-100"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-3 mt-12">
            {testimonials.map((_, i) => (
              <button 
                key={i}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${i === index ? 'w-10 bg-primary' : 'w-2.5 bg-slate-300 hover:bg-slate-400'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
