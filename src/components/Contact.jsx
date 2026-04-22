import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, Clock, Loader2, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Residential Solar',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('https://www.technonizemedia.com/mail_sender/greenenergy_contact.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', service: 'Residential Solar', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
    }
  };

  return (
    <section className="pt-32 bg-slate-50" id="contact">
      <div className="container mx-auto px-6 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-20 items-start">
          
          {/* Contact Information */}
          <div className="space-y-12">
            <div className="section-head">
              <span>Contact Us</span>
              <h2>Let's Talk About Your Energy Future</h2>
            </div>
            <p className="text-slate-500 text-lg leading-relaxed">
              Have questions about solar installation or government subsidies? Our experts are here to help you every step of the way.
            </p>

            <div className="space-y-8">
              {[
                { icon: <MapPin />, title: 'Visit Our Office', text: '123 Solar Plaza, Sector 62, New Delhi, India' },
                { icon: <Phone />, title: 'Call Support', text: '1800 123 4567 / +91 98765 43210' },
                { icon: <Mail />, title: 'Email Us', text: 'info@greenrayenergy.in / support@greenray.in' },
                { icon: <Clock />, title: 'Working Hours', text: 'Mon - Sat: 9:00 AM - 7:00 PM' }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="w-14 h-14 bg-white shadow-lg rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-secondary mb-1">{item.title}</h4>
                    <p className="text-slate-500">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="bg-white p-10 lg:p-16 rounded-[48px] shadow-premium border border-slate-200 relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-20 text-center"
                >
                  <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 size={48} />
                  </div>
                  <h3 className="text-3xl font-black text-secondary mb-4">Message Sent!</h3>
                  <p className="text-slate-500 text-lg mb-8">Thank you for reaching out. Our team will contact you within 24 hours.</p>
                  <button 
                    onClick={() => setStatus('idle')}
                    className="btn btn-secondary px-8"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6" 
                  onSubmit={handleSubmit}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-secondary ml-1">Full Name</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="John Doe" 
                        className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary-light transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-secondary ml-1">Email Address</label>
                      <input 
                        type="email" 
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="john@example.com" 
                        className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary-light transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-secondary ml-1">Phone Number</label>
                      <input 
                        type="tel" 
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        placeholder="+91 00000 00000" 
                        className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary-light transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-secondary ml-1">Service Required</label>
                      <select 
                        value={formData.service}
                        onChange={(e) => setFormData({...formData, service: e.target.value})}
                        className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary-light transition-all"
                      >
                        <option>Residential Solar</option>
                        <option>Commercial Solar</option>
                        <option>Maintenance</option>
                        <option>Battery Storage</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-secondary ml-1">Your Message</label>
                    <textarea 
                      rows="5" 
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder="How can we help you?" 
                      className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary-light transition-all resize-none"
                    />
                  </div>

                  {status === 'error' && (
                    <p className="text-red-500 text-sm font-bold bg-red-50 p-4 rounded-xl border border-red-100 text-center">
                      Something went wrong. Please try again or call us directly.
                    </p>
                  )}

                  <button 
                    disabled={status === 'loading'}
                    className="btn btn-primary w-full py-5 text-lg font-black group disabled:opacity-70"
                  >
                    {status === 'loading' ? (
                      <Loader2 className="animate-spin" />
                    ) : (
                      <>
                        Send Message 
                        <Send size={20} className="group-hover:translate-x-2 group-hover:-translate-y-1 transition-transform" />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
            
            {status !== 'success' && (
              <p className="text-center text-slate-400 text-sm mt-8">
                We'll get back to you within 24 hours. Your data is 100% secure with us.
              </p>
            )}
          </motion.div>

        </div>
      </div>

      {/* Full Width Map Section */}
      <div className="w-full h-[500px] bg-slate-200 relative overflow-hidden group">
        <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/77.1025,28.7041,12/1200x500?access_token=dummy')] bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700 opacity-60 group-hover:opacity-100" />
        
        {/* Floating Contact Card on Map */}
        <div className="absolute top-1/2 left-1/2 lg:left-32 -translate-y-1/2 bg-white p-8 rounded-3xl shadow-2xl z-10 hidden md:block border border-slate-100">
          <h4 className="font-bold text-xl mb-4">Visit Our Head Office</h4>
          <p className="text-slate-500 mb-6 max-w-[250px]">123 Solar Plaza, Sector 62, New Delhi, India - 110001</p>
          <a href="https://maps.google.com" target="_blank" className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all">
            Get Directions <Send size={16} />
          </a>
        </div>

        {/* Pulsing Pin */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-12 h-12 bg-primary rounded-full animate-ping opacity-75" />
          <div className="w-6 h-6 bg-primary rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-4 border-white shadow-xl" />
        </div>
      </div>
    </section>
  );
};

export default Contact;
