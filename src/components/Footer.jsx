import React from 'react';
import { Phone, Mail, Globe, Share2, Users, ArrowRight, MapPin, MessageSquare, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

const Footer = ({ scrollTo }) => {
  return (
    <footer className="bg-secondary text-white relative overflow-hidden" id="contact-footer">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full" />

      <div className="container mx-auto px-6 pt-24 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.8fr_1.2fr] gap-16 lg:gap-24 pb-20 border-b border-white/10">
          
          {/* Brand Column */}
          <div className="space-y-8">
            <img src={logo} alt="Logo" className="h-16 brightness-0 invert" />
            <p className="text-slate-400 leading-relaxed text-lg max-w-sm">
              Empowering a sustainable future through innovative solar technology. We're on a mission to put a solar panel on every rooftop in India.
            </p>
            <div className="flex gap-4">
              {[
                { icon: <Globe />, label: 'Facebook' },
                { icon: <Share2 />, label: 'Twitter' },
                { icon: <Users />, label: 'LinkedIn' },
                { icon: <MessageSquare />, label: 'Instagram' }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href="#" 
                  aria-label={social.label}
                  className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center rounded-2xl text-white hover:bg-primary hover:border-primary -translate-y-0 hover:-translate-y-2 transition-all duration-300 group"
                >
                  <span className="group-hover:scale-110 transition-transform">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>
          
          {/* Services Column */}
          <div className="space-y-8">
            <h4 className="text-xl font-bold text-white relative inline-block">
              Our Services
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-primary rounded-full" />
            </h4>
            <ul className="space-y-4">
              {['Residential Solar', 'Commercial Solar', 'Solar Maintenance', 'Battery Storage'].map((s) => (
                <li 
                  key={s} 
                  onClick={() => scrollTo && scrollTo('services')} 
                  className="text-slate-400 hover:text-primary flex items-center gap-2 group cursor-pointer transition-all"
                >
                  <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-8">
            <h4 className="text-xl font-bold text-white relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-primary rounded-full" />
            </h4>
            <ul className="space-y-4">
              {[
                { name: 'About Us', id: 'about' },
                { name: 'How It Works', id: 'process' },
                { name: 'Packages', id: 'packages' },
                { name: 'Project Gallery', id: 'gallery' }
              ].map((s) => (
                <li 
                  key={s.name} 
                  onClick={() => scrollTo && scrollTo(s.id)} 
                  className="text-slate-400 hover:text-primary flex items-center gap-2 group cursor-pointer transition-all"
                >
                  <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all" />
                  {s.name}
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="space-y-8">
            <h4 className="text-xl font-bold text-white relative inline-block">
              Newsletter
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-primary rounded-full" />
            </h4>
            <p className="text-slate-400 text-sm">Subscribe to get the latest solar news and government subsidy updates.</p>
            <form className="relative group" onSubmit={e => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl outline-none focus:border-primary/50 transition-all text-white placeholder:text-slate-600" 
                required 
              />
              <button className="absolute right-2 top-2 bottom-2 bg-primary text-white px-5 rounded-xl hover:bg-primary-dark transition-colors flex items-center justify-center">
                <ArrowRight size={20} />
              </button>
            </form>
            <div className="pt-4 space-y-3">
              <p className="flex items-center gap-3 text-sm text-slate-400">
                <Phone size={16} className="text-primary" /> 1800 123 4567
              </p>
              <p className="flex items-center gap-3 text-sm text-slate-400">
                <Mail size={16} className="text-primary" /> info@greenrayenergy.in
              </p>
            </div>
          </div>
        </div>
        
        {/* Footer Bottom */}
        <div className="pt-12 flex flex-col lg:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-slate-500 text-sm text-center md:text-left">
            <p>&copy; 2026 <span className="text-white font-bold tracking-wider">GREEN RAY ENERGY</span> PVT LTD. All Rights Reserved.</p>
            <div className="flex gap-6">
              <Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="text-slate-500 text-xs font-bold tracking-widest uppercase flex items-center gap-2">
              Made with <span className="text-red-500 text-lg animate-pulse">❤</span> in India
            </div>
            <div className="h-4 w-px bg-white/10 hidden md:block" />
            <div className="text-slate-400 text-[0.8rem] font-medium">
              Powered by <a href="https://technonize.com" target="_blank" rel="noreferrer" className="text-white hover:text-primary font-bold transition-all border-b border-white/10 hover:border-primary pb-0.5">Technonize Media</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
