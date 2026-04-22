import React, { useState } from 'react';
import { ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Hero = ({ scrollTo }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    type: ''
  });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('https://www.technonizemedia.com/mail_sender/greenenergy_survey.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', phone: '', type: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Error submitting survey:', error);
      setStatus('error');
    }
  };

  return (
    <section className="bg-gradient-to-br from-slate-50 to-slate-200 py-20 pt-32 overflow-hidden relative" id="hero">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-20 items-center relative z-10">
        <div className="max-lg:text-center">
          <div className="inline-flex items-center gap-2 px-4.5 py-2 bg-primary-light text-primary-dark rounded-full text-[0.8rem] font-extrabold uppercase tracking-wider mb-6">
            Verified Solar Partner
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold mb-6 tracking-tight text-secondary">
            Powering Your Future with <span className="text-primary">Clean Energy</span>
          </h1>
          <p className="text-lg lg:text-xl text-slate-500 mb-12 max-w-[580px] max-lg:mx-auto">
            Save up to 90% on electricity bills with India's most trusted solar installation company. Get your government subsidy today.
          </p>
          <div className="flex gap-5 max-lg:justify-center">
            <button className="btn btn-primary" onClick={() => scrollTo('contact')}>
              Get Started <ArrowRight size={18} />
            </button>
            <button className="btn btn-outline" onClick={() => scrollTo('calc')}>
              Savings Calculator
            </button>
          </div>
        </div>

        <div className="bg-white p-12 rounded-3xl shadow-premium border border-slate-200 relative">
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div 
                key="success"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-12"
              >
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-2xl font-bold text-secondary mb-2">Request Sent!</h3>
                <p className="text-slate-500 mb-8 text-sm">We've received your request for a site survey. We'll call you shortly.</p>
                <button onClick={() => setStatus('idle')} className="text-primary font-bold hover:underline">Send another request</button>
              </motion.div>
            ) : (
              <motion.div 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <h3 className="text-2xl font-bold mb-3 text-secondary">Request Free Site Survey</h3>
                <p className="text-slate-500 text-[0.95rem] mb-8">Fill the form to get a customized solar report.</p>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Full Name" 
                      className="w-full p-4 rounded-xl border border-slate-200 outline-none bg-slate-50 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary-light transition-all" 
                    />
                  </div>
                  <div>
                    <input 
                      type="tel" 
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="Phone Number" 
                      className="w-full p-4 rounded-xl border border-slate-200 outline-none bg-slate-50 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary-light transition-all" 
                    />
                  </div>
                  <div>
                    <select 
                      required
                      value={formData.type}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                      className="w-full p-4 rounded-xl border border-slate-200 outline-none bg-slate-50 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary-light transition-all" 
                    >
                      <option value="">System Interest</option>
                      <option value="Residential">Residential</option>
                      <option value="Commercial">Commercial</option>
                    </select>
                  </div>
                  
                  {status === 'error' && (
                    <p className="text-red-500 text-xs font-bold text-center">Connection error. Please try again.</p>
                  )}

                  <button 
                    disabled={status === 'loading'}
                    className="btn btn-primary w-full py-4 disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {status === 'loading' ? <Loader2 size={20} className="animate-spin" /> : 'Send Request'}
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Hero;
